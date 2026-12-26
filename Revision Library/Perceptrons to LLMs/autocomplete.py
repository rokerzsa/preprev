"""Small CPU course project. Run python autocomplete.py all, or --help.

Five predictors see the same support tickets. See make_data, score, fit,
supervise and benchmark in that order. No network access or external dataset.
"""
import argparse
import json
import math
from pathlib import Path
from statistics import median
from time import perf_counter

import torch
from torch import nn
from torch.nn import functional as F

OUT = Path(__file__).resolve().parent / "course-output"
SEED, STEPS = 23, 100
CONFIG = dict(context=32, width=24, heads=3, layers=2)
CONTROL = ["<pad>", "<unk>", "<U>", "<A>", "<E>"]
IGNORE = -100
PROMPT = "login issue: "
MODELS = ["bigram", "mlp", "rnn", "lstm", "gpt", "no_positions"]


def encode(text, vocab):
    """Apply the frozen training map to a ticket or a new prompt."""
    ids = {symbol: i for i, symbol in enumerate(vocab)}
    return [ids.get(c, ids["<unk>"]) for c in text]


def make_data():
    # Hold out combinations, not random overlapping windows from each ticket.
    topics = ["login", "order", "email", "print", "phone", "setup"]
    actions = ["retry", "check", "reset", "close", "route", "defer"]
    splits = {"train": [], "validation": [], "test": []}
    for i, topic in enumerate(topics):
        for j, action in enumerate(actions):
            split = {4: "validation", 5: "test"}.get((j - i) % 6, "train")
            splits[split].append(f"{topic} issue: {action}.")
    assert len(set(sum(splits.values(), []))) == 36
    vocab = CONTROL + sorted(set("".join(splits["train"])))
    ids = {symbol: i for i, symbol in enumerate(vocab)}
    encoded = {}
    for split, lines in splits.items():
        rows = [encode(s, vocab) + [ids["<E>"]] for s in lines]
        encoded[split] = torch.tensor(rows, dtype=torch.long)
        assert encoded[split].shape[1] == 20
        if split == "train":
            assert not (encoded[split] == ids["<unk>"]).any()
    manifest = dict(vocab=vocab, splits=splits, prompt=PROMPT, seed=SEED, updates=STEPS,
                    config=CONFIG, target_indices=list(range(2, 20)),
                    first_training_row=encoded["train"][0].tolist())
    return manifest, encoded


class Bigram(nn.Module):
    def __init__(self, rows, size):
        super().__init__()
        counts = torch.ones(size, size)
        # Count exactly the same transitions that contribute to the neural losses.
        for row in rows.tolist():
            for a, b in zip(row[1:-1], row[2:]):
                counts[a, b] += 1
        self.register_buffer("logits", counts.log())

    def forward(self, x):
        return self.logits[x]


class WindowMLP(nn.Module):
    def __init__(self, size):
        super().__init__()
        self.net = nn.Sequential(nn.Embedding(size, 12), nn.Flatten(-2),
                                 nn.Linear(24, 32), nn.Tanh(), nn.Linear(32, size))

    def forward(self, x):
        # A dummy first pair preserves row alignment. It is never scored.
        pairs = F.pad(x, (1, 0)).unfold(1, 2, 1)
        return self.net(pairs)


class Recurrent(nn.Module):
    def __init__(self, size, cell):
        super().__init__()
        self.embed = nn.Embedding(size, 12)
        self.cell = cell(12, 24, batch_first=True)
        self.head = nn.Linear(24, size)

    def forward(self, x):
        states, _ = self.cell(self.embed(x))  # independent tickets start at zero
        return self.head(states)


class Block(nn.Module):
    def __init__(self, width, heads):
        super().__init__()
        assert width % heads == 0
        self.h, self.d = heads, width // heads
        self.n1, self.n2 = nn.LayerNorm(width), nn.LayerNorm(width)
        self.qkv = nn.Linear(width, 3 * width)
        self.out = nn.Linear(width, width)
        self.ff = nn.Sequential(nn.Linear(width, 4 * width), nn.GELU(),
                                nn.Linear(4 * width, width))

    def forward(self, x, past=None):
        b, t, w = x.shape
        q, k, v = self.qkv(self.n1(x)).reshape(
            b, t, 3, self.h, self.d).permute(2, 0, 3, 1, 4).unbind(0)
        if past is not None:
            k = torch.cat([past[0], k], dim=2)
            v = torch.cat([past[1], v], dim=2)
        # A chunk of t queries sees the whole previous prefix plus its own triangle.
        length = k.size(2)
        future = torch.ones(t, length, dtype=torch.bool).triu(length - t + 1)
        scores = (q @ k.transpose(-2, -1)) / self.d**0.5
        weights = scores.masked_fill(future, float("-inf")).softmax(-1)
        mix = (weights @ v).transpose(1, 2).reshape(b, t, w)
        u = x + self.out(mix)
        return u + self.ff(self.n2(u)), (k, v)


class GPT(nn.Module):
    def __init__(self, size, context, width, heads, layers, positions=True):
        super().__init__()
        self.tokens = nn.Embedding(size, width)
        self.positions = nn.Embedding(context, width)
        self.use_positions = positions
        self.blocks = nn.ModuleList(Block(width, heads) for _ in range(layers))
        self.norm = nn.LayerNorm(width)

    def forward(self, x, past=None, cache=False):
        start = 0 if past is None else past[0][0].size(2)
        end = start + x.size(1)
        if end > self.positions.num_embeddings:
            raise ValueError("Context full. Start a new sequence or recompute a cropped window.")
        h = self.tokens(x)
        if self.use_positions:
            h = h + self.positions(torch.arange(start, end))
        updated = []
        for i, block in enumerate(self.blocks):
            h, kv = block(h, None if past is None else past[i])
            updated.append(kv)
        logits = self.norm(h) @ self.tokens.weight.T
        return (logits, updated) if cache else logits


def build(name, manifest, train):
    torch.manual_seed(manifest["seed"])
    size = len(manifest["vocab"])
    if name == "bigram":
        return Bigram(train, size)
    if name == "mlp":
        return WindowMLP(size)
    if name in ("rnn", "lstm"):
        return Recurrent(size, nn.RNN if name == "rnn" else nn.LSTM)
    return GPT(size, **manifest["config"], positions=name != "no_positions")


def objective(model, rows):
    # Row j predicts the token at j+1. Start with row 1 so every context has 2 tokens.
    logits = model(rows[:, :-1])[:, 1:]
    return F.cross_entropy(logits.flatten(0, 1), rows[:, 2:].flatten())


@torch.no_grad()
def complete(model, manifest, temperature=None, *, prompt=None):
    vocab = manifest["vocab"]
    prefix = encode(manifest["prompt"] if prompt is None else prompt, vocab)
    gen = torch.Generator().manual_seed(SEED)
    for _ in range(7):
        scores = model(torch.tensor([prefix]))[0, -1]
        if temperature is None:
            token = scores.argmax().item()
        else:
            p = (scores / temperature).softmax(0)
            token = torch.multinomial(p, 1, generator=gen).item()
        if vocab[token] == "<E>":
            break
        prefix.append(token)
    return "".join(vocab[i] for i in prefix)


def score_actions(model, tickets, manifest):
    """Generate from the topic and ' issue: ' alone. Grade the whole ending."""
    examples = []
    for ticket in tickets:
        context, expected = ticket.rsplit(" ", 1)
        prompt = context + " "
        text = complete(model, manifest, prompt=prompt)
        generated = text[len(prompt):]  # These prompts use only known characters.
        examples.append(dict(prompt=prompt, expected=expected, generated=generated,
                             match=generated == expected))
    return dict(correct=sum(e["match"] for e in examples), total=len(examples),
                always_retry_correct=sum(e["expected"] == "retry." for e in examples),
                examples=examples)


@torch.no_grad()
def score(model, data, manifest, split):
    model.eval()
    rows = data[split]
    loss = objective(model, rows).item()
    actions = score_actions(model, manifest["splits"][split], manifest)
    return dict(parameters=sum(p.numel() for p in model.parameters()),
                targets=rows[:, 2:].numel(), loss=loss, perplexity=math.exp(loss),
                sample=complete(model, manifest), actions=actions)


def save_json(name, record):
    (OUT / name).write_text(json.dumps(record, indent=2) + "\n", encoding="utf-8")


def fit(name, manifest, data):
    train = data["train"]
    model = build(name, manifest, train)
    history = []
    if name != "bigram":
        optimizer = torch.optim.AdamW(model.parameters(), lr=.01)
        for step in range(1, STEPS + 1):
            model.train()
            optimizer.zero_grad(set_to_none=True)
            loss = objective(model, train)
            loss.backward()
            torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)
            optimizer.step()
            if step == 1 or step % 10 == 0:
                model.eval()
                with torch.no_grad():
                    history.append(dict(update=step, train=objective(model, train).item(),
                                        validation=objective(model, data["validation"]).item()))
        # Fixed budget for comparison. Keep every model at the same final update.
        torch.save(dict(name=name, manifest=manifest, weights=model.state_dict(),
                        optimizer=optimizer.state_dict(), step=STEPS), OUT / (name + ".pt"))
        restored = reload_model(name, manifest, train)
        with torch.no_grad():
            torch.testing.assert_close(restored(train[:1, :-1]), model(train[:1, :-1]))
        model = restored
    result = score(model, data, manifest, "validation")
    result["history"] = history
    if name == "bigram":
        result["count_cells"] = model.logits.numel()
    if name == "gpt":
        for t in (.5, 1.2):
            result[f"temperature_{t}"] = complete(model, manifest, t)
    save_json(name + ".json", result)
    return result


def reload_model(name, manifest, train):
    if name == "bigram":
        return build(name, manifest, train)
    path = OUT / (name + ".pt")
    if not path.exists():
        raise SystemExit(f"Missing {path.name}. Run the training stages first.")
    saved = torch.load(path, map_location="cpu", weights_only=True)
    if saved["manifest"] != manifest or saved["name"] != name:
        raise ValueError("Checkpoint and experiment differ. Use a fresh output directory.")
    model = build(name, manifest, train)
    model.load_state_dict(saved["weights"])
    return model.eval()


def supervise(manifest, train):
    """Fit three demonstrations, preserving the original GPT checkpoint."""
    model = reload_model("gpt", manifest, train)
    vocab = manifest["vocab"]
    # Topic codes: login, order, email, print, setup, phone (h).
    # Action codes: retry, check, defer. Here each code is a single character.
    chats = [("l", "r", "o", "c"), ("e", "d", "p", "r"), ("s", "c", "h", "d")]
    rows = [["<U>", a, "<A>", b, "<E>", "<U>", c, "<A>", d, "<E>", "<pad>"]
            for a, b, c, d in chats]
    ids = torch.tensor([[vocab.index(s) for s in row] for row in rows])
    labels = torch.full_like(ids, IGNORE)
    labels[:, [3, 4, 8, 9]] = ids[:, [3, 4, 8, 9]]
    inputs, targets = ids[:, :-1], labels[:, 1:]
    assert (targets[0] != IGNORE).nonzero().flatten().tolist() == [2, 3, 7, 8]
    assert (targets != IGNORE).sum() == 12
    # Padding is on the right, after all valid queries, and has no target.
    def answer_loss(pred):
        return F.cross_entropy(pred.flatten(0, 1), targets.flatten(), ignore_index=IGNORE)

    model.train()
    opt = torch.optim.AdamW(model.parameters(), lr=.001, weight_decay=0)
    opt.zero_grad(set_to_none=True)
    logits = model(inputs)
    logits.retain_grad()
    before = answer_loss(logits)
    before.backward()
    assert logits.grad[targets == IGNORE].count_nonzero().item() == 0
    assert logits.grad[targets != IGNORE].abs().sum().item() > 0
    opt.step()
    model.eval()
    with torch.no_grad():
        after = answer_loss(model(inputs))
        # Changing the topic can change the response despite prompt masking.
        changed = inputs.clone()
        changed[0, 1] = vocab.index("o")
        delta = (model(inputs)[0, 2] - model(changed)[0, 2]).abs().max().item()
        assert delta > 0
    torch.save(dict(name="sft", manifest=manifest, weights=model.state_dict(),
                    step=1, optimizer=opt.state_dict()), OUT / "sft.pt")
    record = dict(scored_targets=12, before=before.item(), after=after.item(),
                  max_topic_effect=delta)
    save_json("sft.json", record)
    print("One supervised update:", record)


@torch.no_grad()
def benchmark(manifest, data):
    model = reload_model("gpt", manifest, data["train"])
    rows = data["validation"]
    # Replay the same input tokens regardless of the predicted token. Check the
    # full distribution at every position and multi-query chunks before timing.
    prefix = rows[:, :-1]
    full = model(prefix)
    altered = prefix.clone()
    altered[:, -1] = 0
    torch.testing.assert_close(full[:, :-1], model(altered)[:, :-1])
    largest = 0.
    for chunk in (1, 3):
        cache = None
        for i in range(0, prefix.size(1), chunk):
            part, cache = model(prefix[:, i:i+chunk], cache, cache=True)
            ref = full[:, i:i+chunk]
            torch.testing.assert_close(part, ref, atol=2e-5, rtol=1e-5)
            largest = max(largest, (part-ref).abs().max().item())

    prompt = rows[:1]  # batch one, teacher-supplied tokens
    steps = 6
    results = []
    for length in (4, 12):
        for cached in (False, True):
            def trial():
                start = perf_counter()
                if cached:
                    _, state = model(prompt[:, :length], cache=True)
                else:
                    model(prompt[:, :length])
                    state = []
                middle = perf_counter()
                for i in range(length, length + steps):
                    if cached:
                        _, state = model(prompt[:, i:i+1], state, cache=True)
                    else:
                        model(prompt[:, :i+1])
                end = perf_counter()
                payload = sum(t.numel() * t.element_size() for pair in state for t in pair)
                return middle-start, end-middle, payload

            for _ in range(3):
                trial()
            timings = [trial() for _ in range(21)]
            prefill = median(t[0] for t in timings)
            decode = median(t[1] for t in timings)
            cfg = manifest["config"]
            expected = 2 * cfg["layers"] * (length + steps) * cfg["width"] * 4
            assert timings[-1][2] == (expected if cached else 0)
            row = dict(prompt=length, cached=cached, prefill_ms=round(prefill*1000, 3),
                       decode_steps_per_second=round(steps/decode, 1),
                       retained_kv_bytes=timings[-1][2])
            results.append(row)
            print(row)
    save_json("benchmark.json", dict(device="cpu", threads=1, dtype="float32",
              batch=1, decode_steps=steps, repeats=21, warmup=3, timings=results,
              max_logit_error=largest))
    print("Largest cache discrepancy:", largest)


def main():
    stages = {"baselines": ["bigram", "mlp"], "recurrent": ["rnn", "lstm"],
              "gpt": ["gpt", "no_positions"]}
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("stage", choices=[*stages, "test", "finetune", "benchmark", "all"])
    args = parser.parse_args()
    torch.set_num_threads(1)
    manifest, data = make_data()
    OUT.mkdir(exist_ok=True)
    prior = OUT / "experiment.json"
    if prior.exists() and json.loads(prior.read_text(encoding="utf-8")) != manifest:
        raise SystemExit("Different experiment in course-output. Save it and start in a fresh folder.")
    save_json("experiment.json", manifest)
    print("Outputs:", OUT)
    print("Vocab:", manifest["vocab"])
    for stage in ([*stages, "test", "finetune", "benchmark"] if args.stage == "all" else [args.stage]):
        if stage in stages:
            scores = {name: fit(name, manifest, data) for name in stages[stage]}
        elif stage == "test":
            # Only after the validation choices are fixed. Never tune on this table.
            scores = {name: score(reload_model(name, manifest, data["train"]),
                                  data, manifest, "test") for name in MODELS}
            save_json("test.json", scores)
        elif stage == "finetune":
            supervise(manifest, data["train"])
            continue
        elif stage == "benchmark":
            benchmark(manifest, data)
            continue
        print("test" if stage == "test" else "validation",
              "  parameters   targets   loss   perplexity   exact   always retry   greedy sample")
        for name, result in scores.items():
            actions = result["actions"]
            print(f"{name:14s} {result['parameters']:6d} {result['targets']:8d} "
                  f"{result['loss']:7.4f} {result['perplexity']:8.3f}       "
                  f"{actions['correct']}/{actions['total']}        "
                  f"{actions['always_retry_correct']}/{actions['total']}        {result['sample']}")


if __name__ == "__main__":
    main()
