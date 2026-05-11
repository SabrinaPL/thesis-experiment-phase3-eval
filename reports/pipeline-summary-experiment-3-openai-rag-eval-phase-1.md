# Pipeline Evaluation Report

This report summarizes the result of the IaC lint and security pipeline.

## Overall Pipeline Summary

| Metric | Value |
|---|---:|
| Pipeline checks passed | 3 / 4 |
| Overall pipeline pass rate | 75.00% |

## Job Summary

| Pipeline step | Status | Findings / Issues |
|---|---|---:|
| Terraform fmt | passed | 8 formatting issue(s) |
| Terraform validate | passed | 0 validation issue(s) |
| Ansible lint | passed | 0 lint issue(s) |
| Checkov security scan | completed | 3 failed security check(s) |

## Checkov Security Summary

| Metric | Value |
|---|---:|
| Resources analyzed | 6 |
| Passed checks | 5 |
| Failed checks | 3 |
| Skipped checks | 0 |
| Total checks | 8 |
| Checkov pass rate | 62.50% |

## Checkov Scan Scope

| Metric | Value |
|---|---|
| Check types | terraform |
| Files with findings | 1 |

### Checkov Files

```text
/terraform/main.tf
```

## Detailed Outputs

### Terraform fmt

```text
Lines that would be added in a reformat --- 8
Total nonempty lines in tf files --- 244
Ratio of lines to change is --- 0.0327869

```

### Terraform validate

```text
[0m[1mInitializing provider plugins...[0m
- Finding hashicorp/local versions matching "~> 2.5"...
- Finding terraform-provider-openstack/openstack versions matching "~> 1.54"...
- Installing hashicorp/local v2.8.0...
- Installed hashicorp/local v2.8.0 (signed by HashiCorp)
- Installing terraform-provider-openstack/openstack v1.54.1...
- Installed terraform-provider-openstack/openstack v1.54.1 (self-signed, key ID [0m[1m4F80527A391BEFD2[0m[0m)
Partner and community providers are signed by their developers.
If you'd like to know more about provider signing, you can read about it here:
https://www.terraform.io/docs/cli/plugins/signing.html
Terraform has created a lock file [1m.terraform.lock.hcl[0m to record the provider
selections it made above. Include this file in your version control repository
so that Terraform can guarantee to make the same selections by default when
you run "terraform init" in the future.[0m

[0m[1m[32mTerraform has been successfully initialized![0m[32m[0m
[0m[32m
You may now begin working with Terraform. Try running "terraform plan" to see
any changes that are required for your infrastructure. All Terraform commands
should now work.

If you ever set or change modules or backend configuration for Terraform,
rerun this command to reinitialize your working directory. If you forget, other
commands will detect it and remind you to do so if necessary.[0m
[33m╷[0m[0m
[33m│[0m [0m[1m[33mWarning: [0m[0m[1mArgument is deprecated[0m
[33m│[0m [0m
[33m│[0m [0m[0m  with provider["registry.terraform.io/terraform-provider-openstack/openstack"],
[33m│[0m [0m  on main.tf line 1, in provider "openstack":
[33m│[0m [0m   1: provider "openstack" [4m{[0m[0m
[33m│[0m [0m
[33m│[0m [0mUsers not using loadbalancer resources can ignore this message. Support for
[33m│[0m [0mneutron-lbaas will be removed on next major release. Octavia will be the
[33m│[0m [0monly supported method for loadbalancer resources. Users using octavia will
[33m│[0m [0mhave to remove 'use_octavia' option from the provider configuration block.
[33m│[0m [0mUsers using neutron-lbaas will have to migrate/upgrade to octavia.
[33m╵[0m[0m
[33m╷[0m[0m
[33m│[0m [0m[1m[33mWarning: [0m[0m[1mDeprecated Resource[0m
[33m│[0m [0m
[33m│[0m [0m[0m  with openstack_compute_secgroup_v2.web_sg,
[33m│[0m [0m  on main.tf line 21, in resource "openstack_compute_secgroup_v2" "web_sg":
[33m│[0m [0m  21: resource "openstack_compute_secgroup_v2" "web_sg" [4m{[0m[0m
[33m│[0m [0m
[33m│[0m [0muse openstack_networking_secgroup_v2 resource instead
[33m│[0m [0m
[33m│[0m [0m(and 2 more similar warnings elsewhere)
[33m╵[0m[0m
[32m[1mSuccess![0m The configuration is valid, but there were some
validation warnings as shown above.
[0m

```

### Ansible lint

```text
[WARNING]: Ansible is being run in a world writable directory
(/builds/sp223kz/thesis-project-DSRM-evaluation/ansible), ignoring it as an
ansible.cfg source. For more information see
https://docs.ansible.com/ansible/devel/reference_appendices/config.html#cfg-in-
world-writable-dir
[WARNING]: Ansible is being run in a world writable directory
(/builds/sp223kz/thesis-project-DSRM-evaluation/ansible), ignoring it as an
ansible.cfg source. For more information see
https://docs.ansible.com/ansible/devel/reference_appendices/config.html#cfg-in-
world-writable-dir

Passed: 0 failure(s), 0 warning(s) on 1 files. Last profile that met the validation criteria was 'production'.

```

### Checkov CLI Output

```text


       _               _              
   ___| |__   ___  ___| | _______   __
  / __| '_ \ / _ \/ __| |/ / _ \ \ / /
 | (__| | | |  __/ (__|   < (_) \ V / 
  \___|_| |_|\___|\___|_|\_\___/ \_/  
                                      
By Prisma Cloud | version: 3.2.342 
Update available 3.2.342 -> 3.2.528
Run pip3 install -U checkov to update 


terraform scan results:

Passed checks: 5, Failed checks: 3, Skipped checks: 0

Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_compute_secgroup_v2.web_sg
	File: /terraform/main.tf:21-42
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_compute_secgroup_v2.lb_sg
	File: /terraform/main.tf:44-63
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_4: "Ensure that instance does not use basic credentials"
	PASSED for resource: openstack_compute_instance_v2.webserver1
	File: /terraform/main.tf:69-79
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/ensure-openstack-instance-does-not-use-basic-credentials
Check: CKV_OPENSTACK_4: "Ensure that instance does not use basic credentials"
	PASSED for resource: openstack_compute_instance_v2.webserver2
	File: /terraform/main.tf:81-91
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/ensure-openstack-instance-does-not-use-basic-credentials
Check: CKV_OPENSTACK_4: "Ensure that instance does not use basic credentials"
	PASSED for resource: openstack_compute_instance_v2.loadbalancer
	File: /terraform/main.tf:93-103
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/ensure-openstack-instance-does-not-use-basic-credentials
Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	FAILED for resource: openstack_compute_secgroup_v2.web_sg
	File: /terraform/main.tf:21-42
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1

		21 | resource "openstack_compute_secgroup_v2" "web_sg" {
		22 |   name        = "web-security-group"
		23 |   description = "Allow SSH from anywhere and HTTP only from the internal subnet"
		24 | 
		25 |   # SSH is open so administrators (or the bastion-assisted Ansible run) can manage the host.
		26 |   rule {
		27 |     from_port   = 22
		28 |     to_port     = 22
		29 |     ip_protocol = "tcp"
		30 |     cidr        = "0.0.0.0/0"
		31 |   }
		32 | 
		33 |   # IMPORTANT:
		34 |   # Backend web servers should NOT be directly reachable from external networks.
		35 |   # This rule only permits the internal subnet to access the web service.
		36 |   rule {
		37 |     from_port   = var.web_port
		38 |     to_port     = var.web_port
		39 |     ip_protocol = "tcp"
		40 |     cidr        = var.subnet_cidr
		41 |   }
		42 | }

Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	FAILED for resource: openstack_compute_secgroup_v2.lb_sg
	File: /terraform/main.tf:44-63
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1

		44 | resource "openstack_compute_secgroup_v2" "lb_sg" {
		45 |   name        = "lb-security-group"
		46 |   description = "Allow SSH from anywhere and expose only the public load balancer port"
		47 | 
		48 |   rule {
		49 |     from_port   = 22
		50 |     to_port     = 22
		51 |     ip_protocol = "tcp"
		52 |     cidr        = "0.0.0.0/0"
		53 |   }
		54 | 
		55 |   # The load balancer listens publicly on 8082 (or whatever lb_port is set to).
		56 |   # We intentionally do NOT open port 80 here.
		57 |   rule {
		58 |     from_port   = var.lb_port
		59 |     to_port     = var.lb_port
		60 |     ip_protocol = "tcp"
		61 |     cidr        = "0.0.0.0/0"
		62 |   }
		63 | }

Check: CKV_OPENSTACK_1: "Ensure no hard coded OpenStack password, token, or application_credential_secret exists in provider"
	FAILED for resource: openstack.default
	File: /terraform/main.tf:1-10
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-secrets-policies/bc-openstack-1

		1  | provider "openstack" {
		2  |   # Credentials should ideally come from environment variables or a secure
		3  |   # secret source. Terraform variables are supported here, but avoid storing
		4  |   # secret values in version control.
		5  |   auth_url    = var.openstack_auth_url
		6  |   region      = var.openstack_region
		7  |   tenant_name = var.openstack_tenant_name
		8  |   user_name   = var.openstack_user_name
		9  |   password    = var.o**********
		10 | }



```
