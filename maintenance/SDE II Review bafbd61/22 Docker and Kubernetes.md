# 22 Docker and Kubernetes · review of bafbd61

The first ten move from image identity and probes to traffic, resources and restarts. Later cases distinguish rollout success from actual customer outcomes. The graceful termination exercise accounts for preStop inside the grace period.

## Findings

No actionable issue identified in the reviewed scope.

## Verification and limits

check-sde-k8s.cjs passed 12 comparisons, Dockerfile structure and local Deployment/Service assembly. Sampled probe configuration, image assumptions, update overlap, HPA rounding (6.4 to 7), drain and disruption budgets. No container image build or cluster rollout.
