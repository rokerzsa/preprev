# AWS and Cloud Fundamentals · Networking and delivery

[AWS and Cloud Fundamentals interview index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

[Rank 1 · AWS-001](#aws-001) · [Rank 3 · AWS-002](#aws-002) · [Rank 7 · AWS-003](#aws-003) · [Rank 11 · AWS-004](#aws-004) · [Rank 21 · AWS-005](#aws-005) · [Rank 27 · AWS-006](#aws-006) · [Rank 35 · AWS-007](#aws-007) · [Rank 44 · AWS-008](#aws-008)

## AWS-001

Walk me through a browser request to a Java API running in private AWS subnets. Where does TLS terminate?

*Rank 1 · Networking and delivery · Trace · Medium*

> [!success]- Interview answer
>
> I’d use Route 53 for DNS and optionally CloudFront for edge delivery. In this design the browser negotiates TLS with CloudFront. On a cache miss CloudFront makes its own HTTPS request to an internet-facing Application Load Balancer. The ALB selects a healthy private target. The Java API authorizes the operation, queries private RDS and returns the response through the same application hops.

> [!example]- Reasoning and worked example
>
> ~~~text
> Browser → DNS lookup → Route 53 answer
> Browser → CloudFront → public ALB across two zones
>                           ├→ private Java task A ┐
>                           └→ private Java task B ┴→ private RDS
> ~~~
>
> For GET /orders/7 I’d disable shared caching, forward the identity the API needs and restrict origin access. For a versioned JavaScript bundle the edge can answer directly. Correlate edge cache status, ALB access logs, application request IDs and database timings. A cache hit should have no corresponding origin request.

> [!question]- Interviewer follow-ups
>
> **Where else is there TLS?** HTTPS to the ALB is a separate connection. An HTTPS target group encrypts the ALB-to-target hop. The ALB accepts target certificates without validating their identity, so choose a separate identity control if the design needs authenticated workloads.
>
> **Does a private target need a public address?** No. The ALB reaches its private address and the target security group allows the listener path from the ALB group.
>
> **When would you omit CloudFront?** A regional dynamic API with no edge requirements may be adequately served by the ALB alone.

> [!hint]- Quick revision
>
> Separate name resolution, each TLS connection, cache eligibility and private target reachability.
>
> **Search terms** · Route 53 CloudFront ALB private subnet TLS RDS
>
> [Reference](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-002](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-002>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-002

A private service reaches S3 but times out calling a payment provider. How do you trace the network path?

*Rank 3 · Networking and delivery · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d compare destination resolution and route selection from the affected task. S3 may use a gateway endpoint while the public payment API needs a separate outbound path. In an IPv4 design with a zonal public NAT gateway, check the private subnet’s default route to NAT and the NAT subnet’s route to the internet gateway. Then check security group egress, both directions of subnet ACLs and provider allowlists.

> [!example]- Reasoning and worked example
>
> ~~~text
> Private task → S3 prefix route → gateway endpoint → S3
> Private task → IPv4 default → public NAT → internet gateway → provider
> ~~~
>
> The S3 prefix-list route works in both zones. Only zone B payment requests time out after subnet replacement. Its route table contains the S3 route but lacks the default NAT route. Compare the actual associations and flow evidence before correcting the route. Test a safe provider connectivity check from both zones.

> [!question]- Interviewer follow-ups
>
> **Does a NAT gateway accept unsolicited connections to the task?** It supports responses to outbound flows without opening a general inbound path.
>
> **What if TCP connects but TLS fails?** Investigate hostname, certificate trust, proxy and clock instead of changing the route.
>
> **What if failures occur only at peak?** Inspect NAT port allocation errors, connection reuse and destination concentration.

> [!hint]- Quick revision
>
> Trace the exact destination from the affected subnet. Successful S3 access proves only that path.
>
> **Search terms** · VPC NAT gateway S3 endpoint DNS routing egress
>
> [Reference](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-example-private-subnets-nat.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-001](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-001>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-003

What makes a subnet public or private, and why might a public subnet instance still be unreachable?

*Rank 7 · Networking and delivery · Explain · Easy*

> [!success]- Interview answer
>
> In an IPv4 VPC a public subnet has a route to an attached internet gateway. For an EC2 instance to communicate directly over the public IPv4 internet, it also needs public addressing and permitted traffic. A private subnet lacks a direct internet gateway route and may use NAT for outbound access. Route tables describe paths. They do not grant access by themselves.

> [!example]- Reasoning and worked example
>
> An EC2 instance in a public subnet has only a private IPv4 address. Adding an inbound security-group rule cannot make that address publicly routable. For an application, I’d normally keep targets private behind an internet-facing load balancer and expose only the intended listener.

> [!question]- Interviewer follow-ups
>
> **What if it has a public IP but still fails?** Check the actual route-table association, gateway attachment, filters, host firewall and listener binding.
>
> **Does a private subnet imply no internet access?** A routed NAT path can allow outbound connections.
>
> **Does IPv6 work identically?** IPv6 uses its own routes and addressing. An egress-only internet gateway can allow outbound-only IPv6 connectivity.

> [!hint]- Quick revision
>
> Check route, address, network permissions and listener independently.
>
> **Search terms** · public private subnet internet gateway IPv4 IPv6 route table
>
> [Reference](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Internet_Gateway.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-002](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-002>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-004

How are security groups different from network ACLs? Trace a database connection.

*Rank 11 · Networking and delivery · Compare · Easy*

> [!success]- Interview answer
>
> A security group is a stateful allow list associated with network interfaces. Return traffic for an allowed connection is tracked. A network ACL is a stateless subnet filter with ordered allow and deny rules. It checks each direction separately. I’d trace the real source, destination and ports before deciding which control explains the failure.

> [!example]- Reasoning and worked example
>
> A task connects from source port 51000 to PostgreSQL port 5432 in another subnet. Allow the task’s outbound connection and database inbound from the task security group. The database subnet ACL must admit 5432 inbound and permit the reply to 51000 outbound. The application subnet ACL needs the corresponding outbound request and inbound reply. Use the client’s actual ephemeral range for general rules.

> [!question]- Interviewer follow-ups
>
> **Does a security group have an explicit deny rule?** No. Applicable group allows combine and unmatched traffic is blocked.
>
> **Which matching ACL rule applies?** Rules are evaluated from the lowest numbered rule until a match.
>
> **Why do connections fail intermittently?** A partial ephemeral-port range or differently configured subnet can produce inconsistent return paths.

> [!hint]- Quick revision
>
> Draw both packet directions. Track security-group state and evaluate ACLs separately.
>
> **Search terms** · security group NACL ephemeral ports stateful stateless
>
> [Reference](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-002](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-002>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-005

How would you use Route 53 and CloudFront to serve a web application and keep personalized responses private?

*Rank 21 · Networking and delivery · Design · Medium*

> [!success]- Interview answer
>
> I’d point the public name to CloudFront using a Route 53 alias. Split cache behaviors by path. Versioned assets can use long lifetimes from a restricted S3 origin. Personalized API paths should bypass shared caching and forward the identity and other request values the origin requires. For any cached variant, include the inputs that actually select its representation.

> [!example]- Reasoning and worked example
>
> Two users request /account. Forwarding an authorization value to the origin while sharing a cached response keyed only by path could expose the first user’s data. Use a caching-disabled behavior for that path, verify forwarding separately and test with two accounts in both request orders. Confirm asset hits still work on /assets/app.v7.js.

> [!question]- Interviewer follow-ups
>
> **What if the origin sets private or no-store?** A positive minimum TTL can override origin caching intentions. Verify the configured cache policy.
>
> **How do you restrict direct S3 access?** For a supported bucket origin, use CloudFront origin access control and an appropriately scoped bucket policy.
>
> **Does changing DNS purge edge objects?** No. Use versioned names, expiry or explicit invalidation as appropriate.

> [!hint]- Quick revision
>
> Route by path, separate cache keys from origin forwarding and test private responses with two identities.
>
> **Search terms** · Route 53 alias CloudFront cache policy OAC private content
>
> [Reference](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/understanding-the-cache-key.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-001](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-001>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-006

How do gateway endpoints and interface endpoints differ? When can they reduce NAT usage?

*Rank 27 · Networking and delivery · Choose · Medium*

> [!success]- Interview answer
>
> A gateway endpoint routes supported S3 or DynamoDB traffic through entries in selected VPC route tables. An interface endpoint uses AWS PrivateLink and network interfaces with private addresses in selected subnets. For supported services private DNS can direct normal service names to those addresses. I’d compare service support, connectivity, endpoint policies and the hourly and data charges of the alternatives.

> [!example]- Reasoning and worked example
>
> An application downloads same-Region S3 objects and calls Secrets Manager and a public partner. A gateway endpoint can remove eligible S3 traffic from NAT. A Secrets Manager interface endpoint can handle the secret calls with the right DNS and security group configuration. The public partner still needs a separate egress path.

> [!question]- Interviewer follow-ups
>
> **Does an endpoint grant permission?** The request still needs service authorization and must satisfy any applicable endpoint policy.
>
> **Why does only one subnet still use NAT?** Check which route tables were associated with the gateway endpoint.
>
> **When might NAT be simpler?** Low-volume services may share existing egress at less operational cost than many interface endpoints, if the security requirements allow it.

> [!hint]- Quick revision
>
> Gateway endpoints change routes. Interface endpoints introduce private service interfaces. Check both cost and access.
>
> **Search terms** · VPC gateway endpoint interface PrivateLink S3 NAT
>
> [Reference](https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-002](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-002>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-007

When would you use VPC peering, Transit Gateway or PrivateLink to connect services?

*Rank 35 · Networking and delivery · Compare · Medium*

> [!success]- Interview answer
>
> I’d ask whether the consumer needs routed network access or just one service. VPC peering directly connects two compatible networks and does not provide transitive routing. Transit Gateway acts as a routing hub for many attachments with explicit segmentation. PrivateLink exposes a supported service through private endpoints without requiring broad connectivity between the two networks.

> [!example]- Reasoning and worked example
>
> Six VPCs with every pair directly peered need 15 peering connections. A hub could connect them with six VPC attachments and controlled route tables. If five consumers only need a billing API, publishing that service through PrivateLink may reduce the routes and trust relationships each team manages.

> [!question]- Interviewer follow-ups
>
> **Can I route A to C through ordinary A-B and B-C peering?** No. Peering is non-transitive.
>
> **What if the consumer and provider address ranges overlap?** A service-specific PrivateLink design may fit when direct routed connectivity cannot.
>
> **Which is cheaper?** Price attachment hours, endpoint hours, processing and transfer for the real traffic shape. Simplicity can favor direct peering for two VPCs.

> [!hint]- Quick revision
>
> Determine the required reachability first. Count connections and price the data path.
>
> **Search terms** · VPC peering Transit Gateway PrivateLink routing segmentation
>
> [Reference](https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/welcome.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-006](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-006>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-008

DNS resolves and targets are healthy, yet clients see intermittent 502 and 504 responses. What would you inspect?

*Rank 44 · Networking and delivery · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d find the first layer returning the error. Compare CloudFront and ALB logs if both are present, then distinguish ALB-generated errors from target responses. For an ALB-generated 502 inspect resets, invalid HTTP replies and backend TLS negotiation. For 504 examine connection establishment, response delays, idle timeouts and the target return path. A fast health endpoint does not exercise the full request.

> [!example]- Reasoning and worked example
>
> GET /health responds in 5 ms while POST /reports sometimes waits 70 seconds for a database query. With a configured 60-second idle timeout and no response bytes, a 504 is plausible. Correlate request timing and query waits. For long exports, consider durable asynchronous acceptance instead of extending every timeout.

> [!question]- Interviewer follow-ups
>
> **What distinguishes target errors?** Check target status, load balancer status, error metrics and whether the application logged the same request.
>
> **Why might a 502 appear only on reused connections?** The target may close an idle connection before the load balancer expects it. Compare keep-alive settings and reset evidence.
>
> **What if only one zone fails?** Segment by target, subnet and zone, then compare routes and ACL return paths.

> [!hint]- Quick revision
>
> Identify who generated the error and which phase failed before changing timeouts.
>
> **Search terms** · ALB 502 504 target status idle timeout troubleshooting
>
> [Reference](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-001](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-001>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)
