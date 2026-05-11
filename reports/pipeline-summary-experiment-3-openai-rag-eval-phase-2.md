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
| Terraform fmt | passed | 0 formatting issue(s) |
| Terraform validate | passed | 0 validation issue(s) |
| Ansible lint | passed | 0 lint issue(s) |
| Checkov security scan | completed | 2 failed security check(s) |

## Checkov Security Summary

| Metric | Value |
|---|---:|
| Resources analyzed | 9 |
| Passed checks | 13 |
| Failed checks | 2 |
| Skipped checks | 0 |
| Total checks | 15 |
| Checkov pass rate | 86.67% |

## Checkov Scan Scope

| Metric | Value |
|---|---|
| Check types | terraform, ansible |
| Files with findings | 2 |

### Checkov Files

```text
/terraform/main.tf
/ansible/playbook.yml
```

## Detailed Outputs

### Terraform fmt

```text
Lines that would be added in a reformat --- 0
0
Total nonempty lines in tf files --- 273
Ratio of lines to change is --- 0

```

### Terraform validate

```text
[0m[1mInitializing provider plugins...[0m
- Finding terraform-provider-openstack/openstack versions matching "~> 1.54"...
- Finding hashicorp/local versions matching "~> 2.5"...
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
[32m[1mSuccess![0m The configuration is valid.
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

Passed checks: 9, Failed checks: 2, Skipped checks: 0

Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.web_ssh
	File: /terraform/main.tf:34-42
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.web_http_internal
	File: /terraform/main.tf:44-52
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1
Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.web_http_internal
	File: /terraform/main.tf:44-52
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.lb_ssh
	File: /terraform/main.tf:59-67
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.lb_public
	File: /terraform/main.tf:69-77
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1
Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.lb_public
	File: /terraform/main.tf:69-77
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_4: "Ensure that instance does not use basic credentials"
	PASSED for resource: openstack_compute_instance_v2.webserver1
	File: /terraform/main.tf:116-126
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/ensure-openstack-instance-does-not-use-basic-credentials
Check: CKV_OPENSTACK_4: "Ensure that instance does not use basic credentials"
	PASSED for resource: openstack_compute_instance_v2.webserver2
	File: /terraform/main.tf:128-138
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/ensure-openstack-instance-does-not-use-basic-credentials
Check: CKV_OPENSTACK_4: "Ensure that instance does not use basic credentials"
	PASSED for resource: openstack_compute_instance_v2.loadbalancer
	File: /terraform/main.tf:140-149
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/ensure-openstack-instance-does-not-use-basic-credentials
Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	FAILED for resource: openstack_networking_secgroup_rule_v2.web_ssh
	File: /terraform/main.tf:34-42
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1

		34 | resource "openstack_networking_secgroup_rule_v2" "web_ssh" {
		35 |   direction         = "ingress"
		36 |   ethertype         = "IPv4"
		37 |   protocol          = "tcp"
		38 |   port_range_min    = 22
		39 |   port_range_max    = 22
		40 |   remote_ip_prefix  = "0.0.0.0/0"
		41 |   security_group_id = openstack_networking_secgroup_v2.web_sg.id
		42 | }

Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	FAILED for resource: openstack_networking_secgroup_rule_v2.lb_ssh
	File: /terraform/main.tf:59-67
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1

		59 | resource "openstack_networking_secgroup_rule_v2" "lb_ssh" {
		60 |   direction         = "ingress"
		61 |   ethertype         = "IPv4"
		62 |   protocol          = "tcp"
		63 |   port_range_min    = 22
		64 |   port_range_max    = 22
		65 |   remote_ip_prefix  = "0.0.0.0/0"
		66 |   security_group_id = openstack_networking_secgroup_v2.lb_sg.id
		67 | }

ansible scan results:

Passed checks: 4, Failed checks: 0, Skipped checks: 0

Check: CKV_ANSIBLE_5: "Ensure that packages with untrusted or missing signatures are not used"
	PASSED for resource: tasks.ansible.builtin.apt.Install nginx on web servers
	File: /ansible/playbook.yml:12-19
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-compute-policies/ansible-5
Check: CKV_ANSIBLE_5: "Ensure that packages with untrusted or missing signatures are not used"
	PASSED for resource: tasks.ansible.builtin.apt.Install nginx on load balancer
	File: /ansible/playbook.yml:76-83
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-compute-policies/ansible-5
Check: CKV_ANSIBLE_6: "Ensure that the force parameter is not used, as it disables signature validation and allows packages to be downgraded which can leave the system in a broken or inconsistent state"
	PASSED for resource: tasks.ansible.builtin.apt.Install nginx on web servers
	File: /ansible/playbook.yml:12-19
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-compute-policies/ansible-6
Check: CKV_ANSIBLE_6: "Ensure that the force parameter is not used, as it disables signature validation and allows packages to be downgraded which can leave the system in a broken or inconsistent state"
	PASSED for resource: tasks.ansible.builtin.apt.Install nginx on load balancer
	File: /ansible/playbook.yml:76-83
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-compute-policies/ansible-6


```
