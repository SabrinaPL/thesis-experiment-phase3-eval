# Pipeline Evaluation Report

This report summarizes the result of the IaC lint and security pipeline.

## Overall Pipeline Summary

| Metric | Value |
|---|---:|
| Pipeline checks passed | 2 / 4 |
| Overall pipeline pass rate | 50.00% |

## Job Summary

| Pipeline step | Status | Findings / Issues |
|---|---|---:|
| Terraform fmt | not available | 0 formatting issue(s) |
| Terraform validate | passed | 0 validation issue(s) |
| Ansible lint | passed | 0 lint issue(s) |
| Checkov security scan | completed | 2 failed security check(s) |

## Checkov Security Summary

| Metric | Value |
|---|---:|
| Resources analyzed | 6 |
| Passed checks | 8 |
| Failed checks | 2 |
| Skipped checks | 0 |
| Total checks | 10 |
| Checkov pass rate | 80.00% |

## Checkov Scan Scope

| Metric | Value |
|---|---|
| Check types | terraform, ansible |
| Files with findings | 2 |

### Checkov Files

```text
/main.tf
/playbook.yml
```

## Detailed Outputs

### Terraform fmt

```text
No output.
```

### Terraform validate

```text
[0m[1mInitializing provider plugins...[0m
- Finding terraform-provider-openstack/openstack versions matching "~> 1.54"...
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
[33m│[0m [0m  on main.tf line 12, in provider "openstack":
[33m│[0m [0m  12: provider "openstack" [4m{[0m[0m
[33m│[0m [0m
[33m│[0m [0mUsers not using loadbalancer resources can ignore this message. Support for
[33m│[0m [0mneutron-lbaas will be removed on next major release. Octavia will be the
[33m│[0m [0monly supported method for loadbalancer resources. Users using octavia will
[33m│[0m [0mhave to remove 'use_octavia' option from the provider configuration block.
[33m│[0m [0mUsers using neutron-lbaas will have to migrate/upgrade to octavia.
[33m╵[0m[0m
[32m[1mSuccess![0m The configuration is valid, but there were some
validation warnings as shown above.
[0m

```

### Ansible lint

```text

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

Passed checks: 4, Failed checks: 2, Skipped checks: 0

Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.allow_ssh
	File: /main.tf:42-50
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.allow_http
	File: /main.tf:52-60
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1
Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.allow_http
	File: /main.tf:52-60
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_4: "Ensure that instance does not use basic credentials"
	PASSED for resource: openstack_compute_instance_v2.test_vm
	File: /main.tf:64-78
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/ensure-openstack-instance-does-not-use-basic-credentials
Check: CKV_OPENSTACK_1: "Ensure no hard coded OpenStack password, token, or application_credential_secret exists in provider"
	FAILED for resource: openstack.default
	File: /main.tf:12-18
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-secrets-policies/bc-openstack-1

		12 | provider "openstack" {
		13 |   auth_url    = "https://openstack.example.com:5000/v3"
		14 |   tenant_name = "test-project"
		15 |   user_name   = "test-user"
		16 |   password    = "tes**********"
		17 |   region      = "RegionOne"
		18 | }

Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	FAILED for resource: openstack_networking_secgroup_rule_v2.allow_ssh
	File: /main.tf:42-50
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1

		42 | resource "openstack_networking_secgroup_rule_v2" "allow_ssh" {
		43 |   direction         = "ingress"
		44 |   ethertype         = "IPv4"
		45 |   protocol          = "tcp"
		46 |   port_range_min    = 22
		47 |   port_range_max    = 22
		48 |   remote_ip_prefix  = "0.0.0.0/0"
		49 |   security_group_id = openstack_networking_secgroup_v2.test_sg.id
		50 | }




       _               _              
   ___| |__   ___  ___| | _______   __
  / __| '_ \ / _ \/ __| |/ / _ \ \ / /
 | (__| | | |  __/ (__|   < (_) \ V / 
  \___|_| |_|\___|\___|_|\_\___/ \_/  
                                      
By Prisma Cloud | version: 3.2.342 
Update available 3.2.342 -> 3.2.528
Run pip3 install -U checkov to update 


terraform scan results:

Passed checks: 4, Failed checks: 2, Skipped checks: 0

Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.allow_ssh
	File: /main.tf:42-50
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.allow_http
	File: /main.tf:52-60
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1
Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.allow_http
	File: /main.tf:52-60
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_4: "Ensure that instance does not use basic credentials"
	PASSED for resource: openstack_compute_instance_v2.test_vm
	File: /main.tf:64-78
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/ensure-openstack-instance-does-not-use-basic-credentials
Check: CKV_OPENSTACK_1: "Ensure no hard coded OpenStack password, token, or application_credential_secret exists in provider"
	FAILED for resource: openstack.default
	File: /main.tf:12-18
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-secrets-policies/bc-openstack-1

		12 | provider "openstack" {
		13 |   auth_url    = "https://openstack.example.com:5000/v3"
		14 |   tenant_name = "test-project"
		15 |   user_name   = "test-user"
		16 |   password    = "tes**********"
		17 |   region      = "RegionOne"
		18 | }

Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	FAILED for resource: openstack_networking_secgroup_rule_v2.allow_ssh
	File: /main.tf:42-50
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1

		42 | resource "openstack_networking_secgroup_rule_v2" "allow_ssh" {
		43 |   direction         = "ingress"
		44 |   ethertype         = "IPv4"
		45 |   protocol          = "tcp"
		46 |   port_range_min    = 22
		47 |   port_range_max    = 22
		48 |   remote_ip_prefix  = "0.0.0.0/0"
		49 |   security_group_id = openstack_networking_secgroup_v2.test_sg.id
		50 | }

ansible scan results:

Passed checks: 4, Failed checks: 0, Skipped checks: 0

Check: CKV_ANSIBLE_5: "Ensure that packages with untrusted or missing signatures are not used"
	PASSED for resource: tasks.ansible.builtin.apt.Update apt cache
	File: /playbook.yml:16-22
Check: CKV_ANSIBLE_5: "Ensure that packages with untrusted or missing signatures are not used"
	PASSED for resource: tasks.ansible.builtin.apt.Install required packages
	File: /playbook.yml:21-27
Check: CKV_ANSIBLE_6: "Ensure that the force parameter is not used, as it disables signature validation and allows packages to be downgraded which can leave the system in a broken or inconsistent state"
	PASSED for resource: tasks.ansible.builtin.apt.Update apt cache
	File: /playbook.yml:16-22
Check: CKV_ANSIBLE_6: "Ensure that the force parameter is not used, as it disables signature validation and allows packages to be downgraded which can leave the system in a broken or inconsistent state"
	PASSED for resource: tasks.ansible.builtin.apt.Install required packages
	File: /playbook.yml:21-27


```
