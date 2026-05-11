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
| Terraform fmt | passed | 65 formatting issue(s) |
| Terraform validate | passed | 0 validation issue(s) |
| Ansible lint | passed | 0 lint issue(s) |
| Checkov security scan | completed | 2 failed security check(s) |

## Checkov Security Summary

| Metric | Value |
|---|---:|
| Resources analyzed | 10 |
| Passed checks | 16 |
| Failed checks | 2 |
| Skipped checks | 0 |
| Total checks | 18 |
| Checkov pass rate | 88.89% |

## Checkov Scan Scope

| Metric | Value |
|---|---|
| Check types | terraform, ansible |
| Files with findings | 3 |

### Checkov Files

```text
/terraform/main.tf
/terraform/network.tf
/ansible/playbook.yml
```

## Detailed Outputs

### Terraform fmt

```text
Lines that would be added in a reformat --- 65
Total nonempty lines in tf files --- 515
Ratio of lines to change is --- 0.126214

```

### Terraform validate

```text
[0m[1mInitializing provider plugins...[0m
- Finding terraform-provider-openstack/openstack versions matching "~> 1.54"...
- Finding latest version of hashicorp/local...
- Installing terraform-provider-openstack/openstack v1.54.1...
- Installed terraform-provider-openstack/openstack v1.54.1 (self-signed, key ID [0m[1m4F80527A391BEFD2[0m[0m)
- Installing hashicorp/local v2.8.0...
- Installed hashicorp/local v2.8.0 (signed by HashiCorp)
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
[33m│[0m [0m  on main.tf line 76, in provider "openstack":
[33m│[0m [0m  76: provider "openstack" [4m{[0m[0m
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

Passed checks: 8, Failed checks: 2, Skipped checks: 0

Check: CKV_OPENSTACK_1: "Ensure no hard coded OpenStack password, token, or application_credential_secret exists in provider"
	PASSED for resource: openstack.default
	File: /terraform/main.tf:76-78
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-secrets-policies/bc-openstack-1
Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.ingress_ssh
	File: /terraform/main.tf:139-147
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.ingress_http
	File: /terraform/main.tf:152-160
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1
Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.ingress_http
	File: /terraform/main.tf:152-160
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_4: "Ensure that instance does not use basic credentials"
	PASSED for resource: openstack_compute_instance_v2.web_server
	File: /terraform/main.tf:191-219
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/ensure-openstack-instance-does-not-use-basic-credentials
Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.ssh_rules
	File: /terraform/network.tf:43-51
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.web_rules
	File: /terraform/network.tf:58-66
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1
Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.web_rules
	File: /terraform/network.tf:58-66
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	FAILED for resource: openstack_networking_secgroup_rule_v2.ingress_ssh
	File: /terraform/main.tf:139-147
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1

		139 | resource "openstack_networking_secgroup_rule_v2" "ingress_ssh" {
		140 |   direction         = "ingress"
		141 |   ethertype         = "IPv4"
		142 |   protocol          = "tcp"
		143 |   port_range_min    = 22
		144 |   port_range_max    = 22
		145 |   remote_ip_prefix  = var.allowed_ssh_cidr # <-- RESTRICTED, not 0.0.0.0/0
		146 |   security_group_id = openstack_networking_secgroup_v2.web_sg.id
		147 | }

Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	FAILED for resource: openstack_networking_secgroup_rule_v2.ssh_rules
	File: /terraform/network.tf:43-51
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1

		43 | resource "openstack_networking_secgroup_rule_v2" "ssh_rules" { 
		44 |   direction         = "ingress" 
		45 |   ethertype         = "IPv4" 
		46 |   protocol          = "tcp" 
		47 |   port_range_min    = 22 
		48 |   port_range_max    = 22 
		49 |   remote_ip_prefix  = "0.0.0.0/0" 
		50 |   security_group_id = "${openstack_networking_secgroup_v2.ssh.id}" 
		51 | } 

ansible scan results:

Passed checks: 8, Failed checks: 0, Skipped checks: 0

Check: CKV_ANSIBLE_3: "Ensure that certificate validation isn't disabled with yum"
	PASSED for resource: tasks.ansible.builtin.yum.Install EPEL repository (RedHat/CentOS)
	File: /ansible/playbook.yml:77-84
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-networking-policies/ansible-3
Check: CKV_ANSIBLE_3: "Ensure that certificate validation isn't disabled with yum"
	PASSED for resource: tasks.ansible.builtin.yum.Install nginx (RedHat/CentOS)
	File: /ansible/playbook.yml:83-98
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-networking-policies/ansible-3
Check: CKV_ANSIBLE_4: "Ensure that SSL validation isn't disabled with yum"
	PASSED for resource: tasks.ansible.builtin.yum.Install EPEL repository (RedHat/CentOS)
	File: /ansible/playbook.yml:77-84
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-networking-policies/ansible-4
Check: CKV_ANSIBLE_4: "Ensure that SSL validation isn't disabled with yum"
	PASSED for resource: tasks.ansible.builtin.yum.Install nginx (RedHat/CentOS)
	File: /ansible/playbook.yml:83-98
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-networking-policies/ansible-4
Check: CKV_ANSIBLE_5: "Ensure that packages with untrusted or missing signatures are not used"
	PASSED for resource: tasks.ansible.builtin.apt.Update apt cache (Debian/Ubuntu)
	File: /ansible/playbook.yml:63-70
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-compute-policies/ansible-5
Check: CKV_ANSIBLE_5: "Ensure that packages with untrusted or missing signatures are not used"
	PASSED for resource: tasks.ansible.builtin.apt.Install nginx (Debian/Ubuntu)
	File: /ansible/playbook.yml:69-78
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-compute-policies/ansible-5
Check: CKV_ANSIBLE_6: "Ensure that the force parameter is not used, as it disables signature validation and allows packages to be downgraded which can leave the system in a broken or inconsistent state"
	PASSED for resource: tasks.ansible.builtin.apt.Update apt cache (Debian/Ubuntu)
	File: /ansible/playbook.yml:63-70
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-compute-policies/ansible-6
Check: CKV_ANSIBLE_6: "Ensure that the force parameter is not used, as it disables signature validation and allows packages to be downgraded which can leave the system in a broken or inconsistent state"
	PASSED for resource: tasks.ansible.builtin.apt.Install nginx (Debian/Ubuntu)
	File: /ansible/playbook.yml:69-78
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-compute-policies/ansible-6


```
