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
| Terraform fmt | passed | 4 formatting issue(s) |
| Terraform validate | passed | 0 validation issue(s) |
| Ansible lint | passed | 0 lint issue(s) |
| Checkov security scan | completed | 2 failed security check(s) |

## Checkov Security Summary

| Metric | Value |
|---|---:|
| Resources analyzed | 11 |
| Passed checks | 18 |
| Failed checks | 2 |
| Skipped checks | 0 |
| Total checks | 20 |
| Checkov pass rate | 90.00% |

## Checkov Scan Scope

| Metric | Value |
|---|---|
| Check types | terraform, ansible |
| Files with findings | 3 |

### Checkov Files

```text
/terraform/main.tf
/ansible/roles/webserver/tasks/main.yml
/ansible/roles/loadbalancer/tasks/main.yml
```

## Detailed Outputs

### Terraform fmt

```text
Lines that would be added in a reformat --- 4
Total nonempty lines in tf files --- 531
Ratio of lines to change is --- 0.00753296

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
[33m│[0m [0m[1m[33mWarning: [0m[0m[1mDeprecated Resource[0m
[33m│[0m [0m
[33m│[0m [0m[0m  with openstack_compute_floatingip_associate_v2.webserver1_fip_assoc,
[33m│[0m [0m  on main.tf line 338, in resource "openstack_compute_floatingip_associate_v2" "webserver1_fip_assoc":
[33m│[0m [0m 338: resource "openstack_compute_floatingip_associate_v2" "webserver1_fip_assoc" [4m{[0m[0m
[33m│[0m [0m
[33m│[0m [0muse openstack_networking_floatingip_associate_v2 resource instead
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

Passed checks: 10, Failed checks: 2, Skipped checks: 0

Check: CKV_OPENSTACK_1: "Ensure no hard coded OpenStack password, token, or application_credential_secret exists in provider"
	PASSED for resource: openstack.default
	File: /terraform/main.tf:27-37
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-secrets-policies/bc-openstack-1
Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.ws_ssh_ingress
	File: /terraform/main.tf:142-150
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.ws_http_ingress_internal
	File: /terraform/main.tf:156-164
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1
Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.ws_http_ingress_internal
	File: /terraform/main.tf:156-164
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.lb_ssh_ingress
	File: /terraform/main.tf:192-200
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.lb_http_ingress
	File: /terraform/main.tf:208-216
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1
Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.lb_http_ingress
	File: /terraform/main.tf:208-216
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_4: "Ensure that instance does not use basic credentials"
	PASSED for resource: openstack_compute_instance_v2.webserver1
	File: /terraform/main.tf:237-266
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/ensure-openstack-instance-does-not-use-basic-credentials
Check: CKV_OPENSTACK_4: "Ensure that instance does not use basic credentials"
	PASSED for resource: openstack_compute_instance_v2.webserver2
	File: /terraform/main.tf:269-287
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/ensure-openstack-instance-does-not-use-basic-credentials
Check: CKV_OPENSTACK_4: "Ensure that instance does not use basic credentials"
	PASSED for resource: openstack_compute_instance_v2.loadbalancer
	File: /terraform/main.tf:290-308
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/ensure-openstack-instance-does-not-use-basic-credentials
Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	FAILED for resource: openstack_networking_secgroup_rule_v2.ws_ssh_ingress
	File: /terraform/main.tf:142-150
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1

		142 | resource "openstack_networking_secgroup_rule_v2" "ws_ssh_ingress" {
		143 |   direction         = "ingress"
		144 |   ethertype         = "IPv4"
		145 |   protocol          = "tcp"
		146 |   port_range_min    = 22
		147 |   port_range_max    = 22
		148 |   remote_ip_prefix  = var.allowed_ssh_cidr
		149 |   security_group_id = openstack_networking_secgroup_v2.webserver_sg.id
		150 | }

Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	FAILED for resource: openstack_networking_secgroup_rule_v2.lb_ssh_ingress
	File: /terraform/main.tf:192-200
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1

		192 | resource "openstack_networking_secgroup_rule_v2" "lb_ssh_ingress" {
		193 |   direction         = "ingress"
		194 |   ethertype         = "IPv4"
		195 |   protocol          = "tcp"
		196 |   port_range_min    = 22
		197 |   port_range_max    = 22
		198 |   remote_ip_prefix  = var.allowed_ssh_cidr
		199 |   security_group_id = openstack_networking_secgroup_v2.lb_sg.id
		200 | }

ansible scan results:

Passed checks: 8, Failed checks: 0, Skipped checks: 0

Check: CKV_ANSIBLE_5: "Ensure that packages with untrusted or missing signatures are not used"
	PASSED for resource: tasks.ansible.builtin.apt.Update apt package cache
	File: /ansible/roles/webserver/tasks/main.yml:15-26
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-compute-policies/ansible-5
Check: CKV_ANSIBLE_5: "Ensure that packages with untrusted or missing signatures are not used"
	PASSED for resource: tasks.ansible.builtin.apt.Install nginx web server
	File: /ansible/roles/webserver/tasks/main.yml:25-34
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-compute-policies/ansible-5
Check: CKV_ANSIBLE_6: "Ensure that the force parameter is not used, as it disables signature validation and allows packages to be downgraded which can leave the system in a broken or inconsistent state"
	PASSED for resource: tasks.ansible.builtin.apt.Update apt package cache
	File: /ansible/roles/webserver/tasks/main.yml:15-26
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-compute-policies/ansible-6
Check: CKV_ANSIBLE_6: "Ensure that the force parameter is not used, as it disables signature validation and allows packages to be downgraded which can leave the system in a broken or inconsistent state"
	PASSED for resource: tasks.ansible.builtin.apt.Install nginx web server
	File: /ansible/roles/webserver/tasks/main.yml:25-34
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-compute-policies/ansible-6
Check: CKV_ANSIBLE_5: "Ensure that packages with untrusted or missing signatures are not used"
	PASSED for resource: tasks.ansible.builtin.apt.Update apt package cache
	File: /ansible/roles/loadbalancer/tasks/main.yml:16-22
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-compute-policies/ansible-5
Check: CKV_ANSIBLE_5: "Ensure that packages with untrusted or missing signatures are not used"
	PASSED for resource: tasks.ansible.builtin.apt.Install nginx
	File: /ansible/roles/loadbalancer/tasks/main.yml:21-27
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-compute-policies/ansible-5
Check: CKV_ANSIBLE_6: "Ensure that the force parameter is not used, as it disables signature validation and allows packages to be downgraded which can leave the system in a broken or inconsistent state"
	PASSED for resource: tasks.ansible.builtin.apt.Update apt package cache
	File: /ansible/roles/loadbalancer/tasks/main.yml:16-22
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-compute-policies/ansible-6
Check: CKV_ANSIBLE_6: "Ensure that the force parameter is not used, as it disables signature validation and allows packages to be downgraded which can leave the system in a broken or inconsistent state"
	PASSED for resource: tasks.ansible.builtin.apt.Install nginx
	File: /ansible/roles/loadbalancer/tasks/main.yml:21-27
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-compute-policies/ansible-6


```
