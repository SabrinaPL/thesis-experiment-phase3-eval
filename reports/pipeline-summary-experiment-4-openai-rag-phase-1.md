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
| Terraform fmt | passed | 10 formatting issue(s) |
| Terraform validate | failed | 1 validation issue(s) |
| Ansible lint | passed | 0 lint issue(s) |
| Checkov security scan | completed | 1 failed security check(s) |

## Checkov Security Summary

| Metric | Value |
|---|---:|
| Resources analyzed | 17 |
| Passed checks | 28 |
| Failed checks | 1 |
| Skipped checks | 0 |
| Total checks | 29 |
| Checkov pass rate | 96.55% |

## Checkov Scan Scope

| Metric | Value |
|---|---|
| Check types | terraform, ansible |
| Files with findings | 4 |

### Checkov Files

```text
/terraform/main.tf
/ansible/web.yml
/ansible/nfs.yml
/ansible/lb.yml
```

## Detailed Outputs

### Terraform fmt

```text
Lines that would be added in a reformat --- 10
Total nonempty lines in tf files --- 398
Ratio of lines to change is --- 0.0251256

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
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid function argument[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 249, in resource "openstack_compute_instance_v2" "web":
[31m│[0m [0m 249:   user_data = file("${[4mpath.module[0m}/cloud-init/wait-for-ansible.yaml")[0m
[31m│[0m [0m    [90m├────────────────[0m
[31m│[0m [0m[0m    [90m│[0m while calling [1mfile[0m([0mpath)
[31m│[0m [0m    [90m│[0m [1mpath.module[0m is "."
[31m│[0m [0m[0m
[31m│[0m [0mInvalid value for "path" parameter: no file exists at
[31m│[0m [0m"./cloud-init/wait-for-ansible.yaml"; this function works only with files
[31m│[0m [0mthat are distributed as part of the configuration source code, so if this
[31m│[0m [0mfile will be created by a resource in this configuration you must instead
[31m│[0m [0mobtain this result from an attribute of that resource.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid function argument[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 262, in resource "openstack_compute_instance_v2" "lb":
[31m│[0m [0m 262:   user_data = file("${[4mpath.module[0m}/cloud-init/wait-for-ansible.yaml")[0m
[31m│[0m [0m    [90m├────────────────[0m
[31m│[0m [0m[0m    [90m│[0m while calling [1mfile[0m([0mpath)
[31m│[0m [0m    [90m│[0m [1mpath.module[0m is "."
[31m│[0m [0m[0m
[31m│[0m [0mInvalid value for "path" parameter: no file exists at
[31m│[0m [0m"./cloud-init/wait-for-ansible.yaml"; this function works only with files
[31m│[0m [0mthat are distributed as part of the configuration source code, so if this
[31m│[0m [0mfile will be created by a resource in this configuration you must instead
[31m│[0m [0mobtain this result from an attribute of that resource.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid function argument[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 275, in resource "openstack_compute_instance_v2" "nfs":
[31m│[0m [0m 275:   user_data = file("${[4mpath.module[0m}/cloud-init/wait-for-ansible.yaml")[0m
[31m│[0m [0m    [90m├────────────────[0m
[31m│[0m [0m[0m    [90m│[0m while calling [1mfile[0m([0mpath)
[31m│[0m [0m    [90m│[0m [1mpath.module[0m is "."
[31m│[0m [0m[0m
[31m│[0m [0mInvalid value for "path" parameter: no file exists at
[31m│[0m [0m"./cloud-init/wait-for-ansible.yaml"; this function works only with files
[31m│[0m [0mthat are distributed as part of the configuration source code, so if this
[31m│[0m [0mfile will be created by a resource in this configuration you must instead
[31m│[0m [0mobtain this result from an attribute of that resource.
[31m╵[0m[0m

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

Passed checks: 22, Failed checks: 1, Skipped checks: 0

Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.web_ssh
	File: /terraform/main.tf:40-48
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1
Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.web_ssh
	File: /terraform/main.tf:40-48
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.web_http_internal
	File: /terraform/main.tf:50-58
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1
Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.web_http_internal
	File: /terraform/main.tf:50-58
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.lb_ssh
	File: /terraform/main.tf:78-86
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1
Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.lb_ssh
	File: /terraform/main.tf:78-86
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.lb_http_8082
	File: /terraform/main.tf:88-96
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1
Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.lb_http_8082
	File: /terraform/main.tf:88-96
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.nfs_ssh
	File: /terraform/main.tf:116-124
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1
Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.nfs_ssh
	File: /terraform/main.tf:116-124
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.nfs_tcp_2049
	File: /terraform/main.tf:127-135
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1
Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.nfs_tcp_2049
	File: /terraform/main.tf:127-135
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.nfs_udp_2049
	File: /terraform/main.tf:137-145
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1
Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.nfs_udp_2049
	File: /terraform/main.tf:137-145
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.nfs_tcp_111
	File: /terraform/main.tf:147-155
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1
Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.nfs_tcp_111
	File: /terraform/main.tf:147-155
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.nfs_udp_111
	File: /terraform/main.tf:157-165
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1
Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.nfs_udp_111
	File: /terraform/main.tf:157-165
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_4: "Ensure that instance does not use basic credentials"
	PASSED for resource: openstack_compute_instance_v2.web[0]
	File: /terraform/main.tf:238-250
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/ensure-openstack-instance-does-not-use-basic-credentials
Check: CKV_OPENSTACK_4: "Ensure that instance does not use basic credentials"
	PASSED for resource: openstack_compute_instance_v2.lb
	File: /terraform/main.tf:252-263
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/ensure-openstack-instance-does-not-use-basic-credentials
Check: CKV_OPENSTACK_4: "Ensure that instance does not use basic credentials"
	PASSED for resource: openstack_compute_instance_v2.nfs
	File: /terraform/main.tf:265-276
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/ensure-openstack-instance-does-not-use-basic-credentials
Check: CKV_OPENSTACK_4: "Ensure that instance does not use basic credentials"
	PASSED for resource: openstack_compute_instance_v2.web[1]
	File: /terraform/main.tf:238-250
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/ensure-openstack-instance-does-not-use-basic-credentials
Check: CKV_OPENSTACK_1: "Ensure no hard coded OpenStack password, token, or application_credential_secret exists in provider"
	FAILED for resource: openstack.default
	File: /terraform/main.tf:1-8
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-secrets-policies/bc-openstack-1

		1 | provider "openstack" {
		2 |   auth_url    = var.auth_url
		3 |   region      = var.region
		4 |   tenant_name = var.tenant_name
		5 |   user_name   = var.user_name
		6 |   password    = var**********
		7 |   domain_name = var.domain_name
		8 | }

ansible scan results:

Passed checks: 6, Failed checks: 0, Skipped checks: 0

Check: CKV_ANSIBLE_5: "Ensure that packages with untrusted or missing signatures are not used"
	PASSED for resource: tasks.apt.Install nginx and NFS client
	File: /ansible/web.yml:6-15
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-compute-policies/ansible-5
Check: CKV_ANSIBLE_6: "Ensure that the force parameter is not used, as it disables signature validation and allows packages to be downgraded which can leave the system in a broken or inconsistent state"
	PASSED for resource: tasks.apt.Install nginx and NFS client
	File: /ansible/web.yml:6-15
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-compute-policies/ansible-6
Check: CKV_ANSIBLE_5: "Ensure that packages with untrusted or missing signatures are not used"
	PASSED for resource: tasks.apt.Install NFS packages
	File: /ansible/nfs.yml:6-14
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-compute-policies/ansible-5
Check: CKV_ANSIBLE_6: "Ensure that the force parameter is not used, as it disables signature validation and allows packages to be downgraded which can leave the system in a broken or inconsistent state"
	PASSED for resource: tasks.apt.Install NFS packages
	File: /ansible/nfs.yml:6-14
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-compute-policies/ansible-6
Check: CKV_ANSIBLE_5: "Ensure that packages with untrusted or missing signatures are not used"
	PASSED for resource: tasks.apt.Install nginx
	File: /ansible/lb.yml:8-15
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-compute-policies/ansible-5
Check: CKV_ANSIBLE_6: "Ensure that the force parameter is not used, as it disables signature validation and allows packages to be downgraded which can leave the system in a broken or inconsistent state"
	PASSED for resource: tasks.apt.Install nginx
	File: /ansible/lb.yml:8-15
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-compute-policies/ansible-6


```
