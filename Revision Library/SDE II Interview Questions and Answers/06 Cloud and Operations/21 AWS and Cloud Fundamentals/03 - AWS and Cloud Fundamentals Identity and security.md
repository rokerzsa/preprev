# AWS and Cloud Fundamentals · Identity and security

[AWS and Cloud Fundamentals interview index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

[Rank 4 · AWS-017](#aws-017) · [Rank 9 · AWS-018](#aws-018) · [Rank 17 · AWS-019](#aws-019) · [Rank 23 · AWS-020](#aws-020) · [Rank 29 · AWS-021](#aws-021) · [Rank 36 · AWS-022](#aws-022) · [Rank 42 · AWS-023](#aws-023)

## AWS-017

How should an application read objects from one S3 bucket without embedded access keys?

*Rank 4 · Identity and security · Design · Medium*

> [!success]- Interview answer
>
> I’d assign the application a workload role. For ECS that is the task role. The AWS SDK uses short-lived role credentials and refreshes them through the normal credential provider chain. Grant only the application operations on the required resource paths and verify any bucket or key policies involved. Keep deployment and image-pull permissions separate.

> [!example]- Reasoning and worked example
>
> An invoice reader needs s3:GetObject on arn:aws:s3:::example-invoices/approved/* and already knows the key. It needs no general listing permission. If it must enumerate approved files, add s3:ListBucket on the bucket ARN with an appropriate prefix condition. Test an approved object and a denied sibling prefix using the intended role.

> [!question]- Interviewer follow-ups
>
> **Why not put an access key in the container?** A copied long-lived secret can outlive the task and requires manual distribution and rotation.
>
> **Does the ECS execution role give application code bucket access?** Application calls normally use the task role. The execution role supports launch operations.
>
> **What changes for a customer managed encryption key?** Verify the caller also has the required KMS authorization for that key.

> [!hint]- Quick revision
>
> Identify the runtime role, operation and exact resource. Test both allowed and denied access.
>
> **Search terms** · IAM task role S3 GetObject temporary credentials least privilege
>
> [Reference](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-iam-roles.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-002](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-002>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-018

A deployment starts getting AccessDenied on S3. What evidence would you collect first?

*Rank 9 · Identity and security · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d capture the failed operation, object key, request ID, account, Region and actual caller identity from the failing workload. Compare the last good and first bad task definitions. Check the identity policy, resource policy, permissions boundary, session restrictions, organization controls and endpoint policy as applicable. An applicable explicit deny wins. For encrypted objects also inspect KMS authorization.

> [!example]- Reasoning and worked example
>
> A release changed the task role while the execution role stayed the same. Image pulls succeed but GetObject returns 403. Compare the runtime role ARN with the expected one, the exact prefix and available S3 data events in CloudTrail if configured. Restore the intended narrow permission or roll back the role assignment and retest the operation.

> [!question]- Interviewer follow-ups
>
> **Why could a missing key produce 403?** Without bucket listing permission S3 can hide whether the object exists.
>
> **What if local credentials work?** They may represent a different principal or network path. Reproduce with the workload identity.
>
> **Would adding a broad allow fix an explicit deny?** No. Identify the denying condition and correct the misconfiguration at its owner.

> [!hint]- Quick revision
>
> Capture identity and exact request first. Evaluate policy layers and encryption context.
>
> **Search terms** · S3 AccessDenied IAM explicit deny CloudTrail data event
>
> [Reference](https://docs.aws.amazon.com/AmazonS3/latest/userguide/troubleshoot-403-errors.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-017](<03 - AWS and Cloud Fundamentals Identity and security.md#aws-017>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-019

How do IAM users, roles, policies and temporary sessions fit together?

*Rank 17 · Identity and security · Explain · Easy*

> [!success]- Interview answer
>
> An IAM user is an account identity that can have long-lived credentials. A role defines an assumable identity, with a trust policy controlling who may assume it. The resulting session uses temporary credentials. Permissions policies describe permitted actions on resources, subject to other applicable policy controls. I’d favor federated workforce access and workload roles over distributing access keys.

> [!example]- Reasoning and worked example
>
> A deployment pipeline assumes a deployment role to update an ECS service. A running task receives a separate task-role session that reads only its data prefix. Giving the deployment role S3 access does not automatically authorize that running task. Audit the principal and session of the actual request.

> [!question]- Interviewer follow-ups
>
> **Does trust grant object access?** The ability to assume a role and the resulting session’s ability to read an object are separate decisions.
>
> **What if a session expires?** A supported SDK credential provider can refresh role credentials. Avoid storing a one-time credential snapshot indefinitely.
>
> **What does least privilege look like?** Limit actions, resource scope and relevant conditions and exercise both permitted and forbidden requests.

> [!hint]- Quick revision
>
> Separate who may assume a role from what that session may do.
>
> **Search terms** · IAM user role STS session trust policy federation
>
> [Reference](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-017](<03 - AWS and Cloud Fundamentals Identity and security.md#aws-017>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-020

How would you rotate a database credential without taking down the application?

*Rank 23 · Identity and security · Design · Medium*

> [!success]- Interview answer
>
> I’d use Secrets Manager with a rotation workflow supported by the database and a workload role that can retrieve the intended secret. Test the candidate credential before relying on it. Make clients refresh cached secrets and replace stale pool connections deliberately. Choose single-user or alternating-user rotation according to whether credential overlap is needed and supported.

> [!example]- Reasoning and worked example
>
> A Java service caches a password for an hour. Rotation changes the database credential while existing pooled sessions continue to work. New connections begin failing. On a confirmed authentication failure, refresh the secret once, create a new connection and retire stale sessions gradually. Validate fresh connections from each deployment before declaring success.

> [!question]- Interviewer follow-ups
>
> **Why not restart every task at once?** Simultaneous reconnects can saturate both the database and secret retrieval path.
>
> **What would you log?** Version identifiers, time, principal and failure class without secret values.
>
> **What if rotation fails halfway?** Check which version authenticates and reconcile the database and secret stages through the recovery procedure before further rollout.

> [!hint]- Quick revision
>
> Rotate the credential, refresh clients and prove a newly opened connection works.
>
> **Search terms** · Secrets Manager rotation database pool credential refresh
>
> [Reference](https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-019](<03 - AWS and Cloud Fundamentals Identity and security.md#aws-019>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-021

A role can read an unencrypted object but fails on one encrypted with a customer managed KMS key. Why?

*Rank 29 · Identity and security · Trace · Medium*

> [!success]- Interview answer
>
> An S3 object encrypted with a customer managed KMS key adds a separate authorization decision. For a normal download I’d check s3:GetObject on the object and kms:Decrypt for the applicable key. Inspect how the key policy authorizes the principal or delegates to IAM, along with grants, conditions and explicit restrictions. Also verify the actual key ID and key state.

> [!example]- Reasoning and worked example
>
> A role retrieves older objects but fails on a new prefix after the bucket’s default encryption key changed. Compare object encryption metadata and relevant S3 and KMS events. The old key policy allows the role, the new one does not. Correct access only for the intended key and purpose and retest the specific object.

> [!question]- Interviewer follow-ups
>
> **Does a bucket policy alone authorize every key operation?** No. KMS authorization is evaluated separately.
>
> **What if uploads succeed but downloads fail?** Encryption and decryption can require different KMS permissions. Check the exact operation.
>
> **Why verify the object’s key instead of only the bucket default?** Changing the default does not retroactively re-encrypt all existing objects.

> [!hint]- Quick revision
>
> Follow the object to its actual key and evaluate both authorization decisions.
>
> **Search terms** · SSE-KMS key policy S3 GetObject kms Decrypt
>
> [Reference](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-018](<03 - AWS and Cloud Fundamentals Identity and security.md#aws-018>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-022

How should a workload in one AWS account access a bucket in another account?

*Rank 36 · Identity and security · Design · Hard*

> [!success]- Interview answer
>
> One option is a role in the bucket owner’s account. The role trust policy permits a specific workload role from the source account to assume it. The source role needs permission to call sts:AssumeRole on that destination. The destination role grants the necessary S3 actions on the exact objects. The application then uses the temporary destination session for those requests.

> [!example]- Reasoning and worked example
>
> ~~~text
> Account A task role → STS AssumeRole → account B reader session
> Reader session → S3 GetObject → KMS authorization when required
> ~~~
>
> A reporting task in account A assumes ReportsReader in B and reads B’s reports/daily prefix. If assumption fails, inspect the source permissions and destination trust. If it succeeds but GetObject fails, inspect the assumed identity, bucket controls and any key authorization in B. Verify that reports/private remains unavailable.

> [!question]- Interviewer follow-ups
>
> **Must we always assume a destination role?** Direct cross-account access can use the caller’s identity permissions and an appropriate bucket policy when that is easier to govern.
>
> **Can an organization policy still restrict access?** Yes. Check the applicable guardrails on the acting principal and resources.
>
> **Why prefer an exact role principal?** It limits which workloads can obtain the access and simplifies attribution.

> [!hint]- Quick revision
>
> Troubleshoot role assumption and subsequent resource access as distinct requests.
>
> **Search terms** · cross account IAM STS trust bucket policy temporary session
>
> [Reference](https://docs.aws.amazon.com/IAM/latest/UserGuide/tutorial_cross-account-with-roles.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-019](<03 - AWS and Cloud Fundamentals Identity and security.md#aws-019>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-023

What does the shared responsibility model mean for EC2, RDS and Lambda owners?

*Rank 42 · Identity and security · Explain · Easy*

> [!success]- Interview answer
>
> AWS operates the underlying facilities and infrastructure. Customer responsibilities depend on the service boundary. On EC2 the customer manages the guest operating system, application and access configuration. RDS takes on database infrastructure and managed maintenance while the customer still owns data access, schema and recovery choices. Lambda manages execution infrastructure while application code, libraries, permissions and runtime choices remain customer concerns.

> [!example]- Reasoning and worked example
>
> A dependency vulnerability affects an application packaged on EC2 and Lambda. Both application artifacts need an updated dependency and deployment. An EC2 guest OS update is also the instance owner’s task. For a managed database, check maintenance settings and test client compatibility before the scheduled engine change.

> [!question]- Interviewer follow-ups
>
> **Does managed storage decide who can read my data?** The customer configures identities, policies, exposure and appropriate encryption controls.
>
> **Who verifies recovery?** The application owner must prove that backups can restore a usable workload within its objectives.
>
> **What changes with a Lambda container image?** The customer must rebuild and redeploy updated image contents, including applicable base image updates.

> [!hint]- Quick revision
>
> Draw the managed boundary and name who patches, configures and tests each layer.
>
> **Search terms** · AWS shared responsibility EC2 RDS Lambda patching ownership
>
> [Reference](https://aws.amazon.com/compliance/shared-responsibility-model/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-019](<03 - AWS and Cloud Fundamentals Identity and security.md#aws-019>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)
