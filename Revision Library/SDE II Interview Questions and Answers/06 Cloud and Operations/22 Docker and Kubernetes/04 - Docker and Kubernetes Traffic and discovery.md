# Docker and Kubernetes · Traffic and discovery

[Docker and Kubernetes interview index](<00 - Docker and Kubernetes Interview Index.md>)

[Rank 4 · K8S-021](#k8s-021) · [Rank 8 · K8S-022](#k8s-022) · [Rank 18 · K8S-023](#k8s-023) · [Rank 27 · K8S-024](#k8s-024) · [Rank 33 · K8S-025](#k8s-025) · [Rank 41 · K8S-026](#k8s-026) · [Rank 46 · K8S-027](#k8s-027)

## K8S-021

A Pod is Running and localhost works, but the API is unreachable. How do you find the broken hop?

*Rank 4 · Traffic and discovery · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d test from the caller’s network and work inward. Running is a lifecycle phase. It does not prove a ready endpoint or reachable listener. Check whether the app binds to the Pod interface, whether the Service selector matches labels, whether EndpointSlices contain ready addresses and whether the target port resolves to the real listener. Then check policy and ingress separately.

> [!example]- Reasoning and worked example
>
> ~~~yaml
> apiVersion: v1
> kind: Service
> metadata:
>   name: orders
>   namespace: shop
> spec:
>   selector:
>     app: orders
>   ports:
>     - name: web
>       port: 80
>       targetPort: http
> ~~~
>
> The matching Deployment is in namespace shop, labels Pods app=orders and names port 8080 http. This Service accepts port 80 and resolves targetPort http to 8080. A JVM bound only to 127.0.0.1 can pass a local curl while failing a Pod-IP request. If the Pod IP works from a permitted peer but the Service fails, inspect endpoint readiness and port mapping first.

> [!question]- Interviewer follow-ups
>
> **What would you inspect without changing anything?** Compare kubectl get pods -o wide --show-labels, kubectl describe service orders and kubectl get endpointslices -l kubernetes.io/service-name=orders in the correct namespace.
>
> **What if the Service works but the public URL fails?** Inspect route rules, controller events and external target health.
>
> **What proves recovery?** A request from the original caller reaches the intended revision with the expected response and normal latency.

> [!hint]- Quick revision
>
> Verify bind address, selector, ready endpoint, target port and external route in order.
>
> **Search terms** · Running Pod Service EndpointSlice targetPort localhost
>
> [Reference](https://kubernetes.io/docs/tasks/debug/debug-application/debug-service/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-028](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-028>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-022

When would you use ClusterIP, NodePort, LoadBalancer, Ingress or Gateway API?

*Rank 8 · Traffic and discovery · Compare · Easy*

> [!success]- Interview answer
>
> A ClusterIP Service gives callers inside the cluster a stable virtual endpoint. NodePort also exposes a port on eligible nodes. LoadBalancer asks a supported implementation for a load balancer, which can be internal or public. Ingress defines HTTP routing through a controller. Gateway API separates gateway infrastructure and route configuration and requires a compatible implementation.

> [!example]- Reasoning and worked example
>
> For orders and catalogue, use separate ClusterIP Services. Route /orders and /catalog through a shared HTTP entry point. On EKS, an appropriately configured AWS Load Balancer Controller can implement an Ingress with an ALB. For a dedicated TCP listener a LoadBalancer Service may be simpler. Verify the implementation before assuming a cloud resource exists.

> [!question]- Interviewer follow-ups
>
> **Must every LoadBalancer route through NodePort?** No. Some implementations route directly to Pod IPs and can avoid node port allocation.
>
> **Does creating an Ingress alone forward traffic?** It needs a controller that accepts its class and reconciles the rules.
>
> **When choose Gateway API?** When supported features and separate infrastructure and application ownership justify it. Check controller conformance for the routes needed.

> [!hint]- Quick revision
>
> Pick the transport endpoint first, then the HTTP routing and controller model.
>
> **Search terms** · ClusterIP NodePort LoadBalancer Ingress Gateway API
>
> [Reference](https://kubernetes.io/docs/concepts/services-networking/service/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-021](<04 - Docker and Kubernetes Traffic and discovery.md#k8s-021>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-023

How does one Pod find another service by name, and what happens when the backing Pods change?

*Rank 18 · Traffic and discovery · Trace · Easy*

> [!success]- Interview answer
>
> A client normally resolves a Service name through cluster DNS. A regular ClusterIP Service resolves to a stable virtual address for that Service’s lifetime. The cluster networking implementation routes connections to eligible endpoints from EndpointSlices. As Pods change, the endpoint set changes while callers can keep using the same Service name.

> [!example]- Reasoning and worked example
>
> A client in namespace shop calls orders on port 80. A client in reports uses orders.shop or a fully qualified name such as orders.shop.svc.cluster.local when that is the configured cluster domain. During a rollout the Service IP stays the same while old Pod addresses leave the backend set and new ones enter.

> [!question]- Interviewer follow-ups
>
> **Does DNS choose a new Pod on every request?** For a normal Service it usually returns the virtual address. The data plane and connection reuse affect backend selection.
>
> **What if the name resolves but calls fail?** Check endpoint readiness, target ports and policy. DNS success proves only name resolution.
>
> **What changes with a headless Service?** Clients can receive endpoint addresses directly and must handle address selection and changes.

> [!hint]- Quick revision
>
> DNS resolves identity. EndpointSlices describe eligible destinations. Connections determine observed distribution.
>
> **Search terms** · CoreDNS Service DNS ClusterIP EndpointSlice discovery
>
> [Reference](https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-021](<04 - Docker and Kubernetes Traffic and discovery.md#k8s-021>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-024

An Ingress returns 503 although the Service works inside the cluster. How do you investigate?

*Rank 27 · Traffic and discovery · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d identify which proxy generated the 503 and replay the intended host, path and protocol. Check whether the intended controller accepted the Ingress class, resolved the backend Service and found eligible endpoints. Compare the controller’s network path with the internal client that succeeded. Some controllers send traffic directly to endpoints instead of through the Service IP.

> [!example]- Reasoning and worked example
>
> The Service exposes port 80 named web and maps to the Pod’s http port 8080. An Ingress referencing Service port 8080 has selected the wrong layer. Correct the backend to reference web or 80. Then inspect reconciliation events and verify the public route with its real Host header and a representative authenticated request.

> [!question]- Interviewer follow-ups
>
> **What if the host rule never matches?** Requests may reach a default backend. Check listener, hostname and path matching before changing Pods.
>
> **Why might the internal curl succeed while the controller fails?** Network policy, source address, TLS expectations or target registration can differ.
>
> **Does a 503 always mean no healthy Pods?** No. It can originate from different components, including the application. Trace response ownership.

> [!hint]- Quick revision
>
> Check route ownership, Service port and actual controller-to-backend path.
>
> **Search terms** · Ingress 503 backend Service port controller endpoint health
>
> [Reference](https://kubernetes.io/docs/concepts/services-networking/ingress/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-021](<04 - Docker and Kubernetes Traffic and discovery.md#k8s-021>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-025

How would you restrict traffic so only an API can reach the database and still allow DNS?

*Rank 33 · Traffic and discovery · Design · Hard*

> [!success]- Interview answer
>
> I’d first confirm the cluster network implementation actually enforces NetworkPolicy. For a database Pod, select its labels and allow ingress only from the intended API Pods on the database port. If the API is egress-isolated, also allow the corresponding outbound path and required DNS traffic. Evaluate all matching policies because allowed traffic is additive.

> [!example]- Reasoning and worked example
>
> Suppose API Pods in namespace shop connect to a database Pod in data on TCP 5432. Put namespaceSelector and podSelector in the same peer entry to require both. Two separate entries would allow either condition independently. Test an authorized API, a different Pod in shop and a lookalike Pod in another namespace. Confirm name resolution still works through the actual DNS path.

> [!question]- Interviewer follow-ups
>
> **Does a default-deny policy override a separate broad allow?** Matching allows combine. Remove or narrow any unintended broad grant.
>
> **Why test DNS explicitly?** Egress isolation can block UDP or TCP resolution. Node-local DNS can require a different rule from ordinary cluster DNS.
>
> **Does NetworkPolicy replace database authentication?** No. It controls network reachability. Database identities and privileges still enforce data access.

> [!hint]- Quick revision
>
> Check enforcement, both traffic directions, selector grouping and the union of policies.
>
> **Search terms** · NetworkPolicy ingress egress DNS namespaceSelector podSelector
>
> [Reference](https://kubernetes.io/docs/concepts/services-networking/network-policies/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-023](<04 - Docker and Kubernetes Traffic and discovery.md#k8s-023>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-026

What changes when a Service is headless, and when would you want direct Pod discovery?

*Rank 41 · Traffic and discovery · Compare · Medium*

> [!success]- Interview answer
>
> A headless Service uses clusterIP None. For a selector-based headless Service, DNS can return eligible Pod addresses directly instead of a shared virtual IP. That’s useful when a client needs peer identity, membership discovery or its own balancing policy. It also moves responsibility for address refresh, retries and connection distribution into the client.

> [!example]- Reasoning and worked example
>
> A three-member StatefulSet uses a governing headless Service named ledger. A peer can resolve a member such as ledger-1.ledger.shop.svc.cluster.local under the default cluster domain. When the Pod is replaced its IP may change while the member name persists. The client must handle the stale connection and re-resolve.

> [!question]- Interviewer follow-ups
>
> **Does discovering three members tell me which can accept writes?** No. Use the application’s leadership or routing protocol.
>
> **What if peers need DNS before becoming ready?** Consider publishNotReadyAddresses for a dedicated discovery path and keep user traffic gated separately.
>
> **When is a normal Service preferable?** Interchangeable HTTP replicas usually benefit from a single stable destination.

> [!hint]- Quick revision
>
> Direct discovery gives clients control and responsibility for membership and stale addresses.
>
> **Search terms** · headless Service clusterIP None StatefulSet DNS discovery
>
> [Reference](https://kubernetes.io/docs/concepts/services-networking/service/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-023](<04 - Docker and Kubernetes Traffic and discovery.md#k8s-023>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-027

On EKS, how can an AWS load balancer route to a Pod, and why do target health and Pod readiness disagree?

*Rank 46 · Traffic and discovery · Trace · Hard*

> [!success]- Interview answer
>
> With an AWS Load Balancer Controller-managed ALB, instance targets receive requests on a node’s NodePort and the cluster data plane forwards them to Pod endpoints. With IP targets the ALB registers eligible Pod IPs directly when networking supports it. Kubernetes readiness and ALB target health are separate observations with different source paths, ports, probe settings and propagation delays.

> [!example]- Reasoning and worked example
>
> ~~~text
> Instance mode → node address and NodePort → eligible Pod
> IP mode → registered Pod address and application port
> ~~~
>
> The kubelet checks /ready on port 8080 and sees 200. The ALB checks / on the same target and gets 404. The Pod can report ready while the target remains unhealthy. Compare target type, registered address, health reason, path and allowed network flow. After aligning probes, wait for healthy registration and verify the intended route.

> [!question]- Interviewer follow-ups
>
> **Does a ClusterIP Service alone provide a NodePort?** No. Instance target mode needs the appropriate node-facing Service configuration.
>
> **Why use a Pod readiness gate?** Where supported and configured, it can delay readiness until external target registration succeeds and reduce rollout gaps.
>
> **What if only one zone has unhealthy targets?** Compare registered IPs, subnet reachability, security rules and load balancer zone configuration.

> [!hint]- Quick revision
>
> Trace the configured target type and check the health observer on each side.
>
> **Search terms** · EKS ALB target type IP instance NodePort readiness gate
>
> [Reference](https://docs.aws.amazon.com/eks/latest/userguide/alb-ingress.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-024](<04 - Docker and Kubernetes Traffic and discovery.md#k8s-024>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)
