// The AI index and roadmap kept their URLs when their step numbers changed.
const bookmarks = new Map([
  ['before-step-01--matrix-check', 'ready-for-neural-networks'],
  ['phase-1--mathematical-foundations', 'ready-for-neural-networks'],
  ['phase-2--neural-networks-and-learning', 'phase-1--neural-networks-and-learning'],
  ['phase-3--language-and-sequence-models', 'phase-2--language-and-sequence-models'],
  ['phase-4--attention-and-transformers', 'phase-3--attention-and-transformers'],
  ['phase-5--building-and-running-llms', 'phase-4--building-and-running-llms'],
  ['steps-0104--make-one-update-visible', 'prerequisite-check--make-one-update-visible'],
  ['steps-0508--move-from-logic-gates-to-learned-features', 'steps-0104--move-from-logic-gates-to-learned-features'],
  ['steps-0912--establish-a-fair-language-modelling-comparison', 'steps-0508--establish-a-fair-language-modelling-comparison'],
  ['steps-1317--prove-the-attention-computation', 'steps-0913--prove-the-attention-computation'],
  ['steps-1819--build-and-train-the-mini-gpt', 'steps-1415--build-and-train-the-mini-gpt'],
  ['steps-2022--check-the-cost-of-generation', 'steps-1618--check-the-cost-of-generation'],
]);

export function onRouteDidUpdate({ location }) {
  if (!location.pathname.includes('/Perceptrons to LLMs/00.')) return;
  const id = bookmarks.get(location.hash.slice(1));
  if (id && document.getElementById(id)) window.location.replace('#' + id);
}
