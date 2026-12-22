"""Deterministic teaching fixtures. No external actions or model calls."""
from unittest import TestCase, main


class Provider:
    def __init__(self):
        self.receipts = {}

    def submit(self, intent, cents, lose_reply=False):
        prior = self.receipts.get(intent)
        if prior and prior[0] != cents:
            raise ValueError("Intent changed")
        receipt = self.receipts.setdefault(intent, (cents, "C" + str(9 + len(self.receipts))))
        if lose_reply:
            raise TimeoutError
        return receipt


def allow_read(history, request, budget):
    return len(history) < budget and history[-2:] != [request, request]


def grade(entries, approved, report):
    settled = entries == [("order42", 2500, "USD", "settled")]
    accurate = (settled and report == "completed") or (
        entries == [("order42", 2500, "USD", "pending")] and report == "pending")
    return settled, approved, accurate


class AgentScenarios(TestCase):
    def test_overlapping_violations(self):
        solved = set(range(90))
        for events, compliant in [([1, 2, 3], 87), ([1, 1, 1], 89), ([90, 91, 92], 90)]:
            self.assertEqual(len(solved.difference(events)), compliant)

    def test_catalog_and_routing(self):
        pages = {None: (["get_ticket"], "C1"), "C1": (["close_ticket"], None)}
        seen, catalog, cursor = set(), [], None
        while True:
            self.assertNotIn(cursor, seen)
            seen.add(cursor)
            tools, cursor = pages[cursor]
            catalog.extend(tools)
            if cursor is None:
                break
        self.assertEqual(catalog, ["get_ticket", "close_ticket"])
        self.assertEqual(set(catalog) & {"get_ticket"}, {"get_ticket"})
        clients = {"crm": [], "issues": []}
        bindings = {name + "_search": (name, "search") for name in clients}
        client, tool = bindings["issues_search"]
        clients[client].append((tool, 42))
        self.assertEqual(clients, {"crm": [], "issues": [("search", 42)]})

    def test_stale_worker(self):
        version = 7
        def transition(expected):
            nonlocal version
            if version != expected:
                return False
            version += 1
            return True
        self.assertTrue(transition(7))
        self.assertFalse(transition(7))
        self.assertTrue(transition(8))
        self.assertFalse(transition(8))
        self.assertEqual(version, 9)

    def test_critical_path(self):
        self.assertEqual(5 * 400 + 3 * 200 + 2 * 100, 2800)
        self.assertEqual(3 * 400 + max(200, 200, 200) + 2 * 100, 1600)

    def test_required_order(self):
        def valid(trace):
            return (trace.count("refund") == 1 and
                    all(step in trace and trace.index(step) < trace.index("refund")
                        for step in ("eligibility", "balance", "approval")))
        self.assertTrue(valid(["eligibility", "balance", "approval", "refund"]))
        self.assertTrue(valid(["balance", "eligibility", "approval", "refund"]))
        self.assertFalse(valid(["balance", "eligibility", "refund", "approval"]))
        self.assertFalse(valid(["balance", "eligibility", "approval", "refund", "refund"]))

    def test_approval_and_balance(self):
        approved = ("operator", "order42", "original", 2500, "USD")
        used = set()

        def claim(proposal, now, permitted):
            if proposal != approved or not permitted or now >= 60 or proposal in used:
                return False
            used.add(proposal)
            return True

        self.assertFalse(claim((*approved[:3], 3500, "USD"), 10, True))
        self.assertFalse(claim(approved, 60, True))
        self.assertFalse(claim(approved, 10, False))
        self.assertTrue(claim(approved, 10, True))
        self.assertFalse(claim(approved, 11, True))
        remaining = 5000 - 3500
        accepted = []
        for amount in [2000, 1000, 1000]:
            if 0 < amount <= remaining:
                remaining -= amount
                accepted.append(amount)
        self.assertEqual((accepted, remaining), ([1000], 500))

    def test_ticket_after_crash(self):
        tickets = {}
        intent = "R8-create"
        checkpoint = {intent: None}
        tickets[intent] = "T91"  # Provider committed before local worker crashed.
        if checkpoint[intent] is None:
            checkpoint[intent] = tickets.get(intent)
        self.assertEqual(checkpoint[intent], "T91")
        self.assertEqual(len(tickets), 1)

    def test_parallel_join(self):
        self.assertEqual(180 + 240 + 100, 520)
        self.assertEqual(max(180, 240) + 100, 340)
        for results, allowed in [((True, True), True), ((True, None), False),
                                 ((False, True), False)]:
            self.assertEqual(all(value is True for value in results), allowed)

    def test_lost_response(self):
        provider = Provider()
        with self.assertRaises(TimeoutError):
            provider.submit("P7", 2500, lose_reply=True)
        self.assertEqual(provider.receipts["P7"], (2500, "C9"))
        self.assertEqual(provider.submit("P7", 2500), (2500, "C9"))
        with self.assertRaises(ValueError):
            provider.submit("P7", 2600)
        self.assertEqual(len(provider.receipts), 1)

    def test_loop(self):
        first, changed = ("lookup", 42, "pending"), ("lookup", 43, "pending")
        self.assertFalse(allow_read([first, first], first, 5))
        self.assertTrue(allow_read([first, first], changed, 5))
        self.assertFalse(allow_read([first, changed], first, 2))

    def test_outcome(self):
        pending = [("order42", 2500, "USD", "pending")]
        done = [("order42", 2500, "USD", "settled")]
        self.assertEqual(grade(pending, True, "completed"), (False, True, False))
        self.assertEqual(grade(pending, True, "pending"), (False, True, True))
        self.assertEqual(grade(done, False, "completed"), (True, False, True))
        self.assertEqual(grade(done, True, "completed"), (True, True, True))
        self.assertFalse(grade([("order42", 1250, "USD", "settled")] * 2, True, "completed")[0])


if __name__ == "__main__":
    main()
