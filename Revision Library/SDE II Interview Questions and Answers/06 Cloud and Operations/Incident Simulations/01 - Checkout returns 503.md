# Checkout returns 503

[All incident simulations](<00 - Incident Simulation Index.md>)

## Opening alert

10:05 UTC. Checkout is failing after a rollout. Pods are Running. CPU is low.

State the blast radius you can confirm, the harm you would contain immediately and your first check. How would you distinguish an ALB response from an application rejection?

> [!info]- First evidence
>
> ALB logs for the checkout rule show elb_status_code=503, target_status_code=- and a forward action. Product browsing is healthy. One in four sessions attempts checkout.
>
> **Next decision.** Which two backend inventories should agree? What outcome would change your hypothesis? Predict two outcomes before continuing.

> [!info]- Second evidence
>
> The selected IP target group has zero registered targets. The checkout Service selects app=checkout-v2. Every ready Pod carries app=checkout. The image digest is unchanged.
>
> **Your call.** Name the safest mitigation, a condition that would stop it, a customer recovery test and one prevention action. Give a short stakeholder update with the next checkpoint.

> [!success]- Worked resolution
>
> Pause promotion and restore the compatible Service selector through the release mechanism. Keep checkout traffic paused if the candidate selector picks up Pods from another workload or sends traffic to an incompatible revision. Verify ready endpoints, external target registration and a controlled public checkout. One in four sessions attempts checkout, which measures potential exposure. Use actual checkout outcomes to count failures.
>
> **Example update.** Checkout requests are failing while browsing remains available. We paused the release and are restoring the backend route. We will update by 10:20 UTC.
>
> **Prevention test.** Gate changes on matching labels and a working external checkout. Replay the mismatched manifest and require rejection.
>
> [Practice the related interview question PROD-021](<../24 Production Engineering and Troubleshooting/03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-021>)

[Next incident](<02 - One tenant slows down.md>)
