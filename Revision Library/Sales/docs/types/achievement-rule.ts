/**
 * Composes criterion values with AND (`all`) and OR (`any`).
 * Criterion kinds are supplied by the caller and will be defined separately.
 */
export type AchievementRule<Criterion> =
  | { kind: 'criterion'; criterion: Criterion }
  | { kind: 'all'; rules: AchievementRule<Criterion>[] }
  | { kind: 'any'; rules: AchievementRule<Criterion>[] };
