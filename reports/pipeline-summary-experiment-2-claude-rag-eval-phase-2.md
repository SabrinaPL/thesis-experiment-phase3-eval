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
| Checkov security scan | completed | 1 failed security check(s) |

## Checkov Security Summary

| Metric | Value |
|---|---:|
| Resources analyzed | 8 |
| Passed checks | 13 |
| Failed checks | 1 |
| Skipped checks | 0 |
| Total checks | 14 |
| Checkov pass rate | 92.86% |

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
Total nonempty lines in tf files --- 492
Ratio of lines to change is --- 0

```

### Terraform validate

```text
[0m[1mInitializing provider plugins...[0m
- Reusing previous version of terraform-provider-openstack/openstack from the dependency lock file
- Reusing previous version of hashicorp/local from the dependency lock file
- Installing terraform-provider-openstack/openstack v1.54.1...
- Installed terraform-provider-openstack/openstack v1.54.1 (self-signed, key ID [0m[1m4F80527A391BEFD2[0m[0m)
- Installing hashicorp/local v2.8.0...
- Installed hashicorp/local v2.8.0 (signed by HashiCorp)
Partner and community providers are signed by their developers.
If you'd like to know more about provider signing, you can read about it here:
https://www.terraform.io/docs/cli/plugins/signing.html
Terraform has made some changes to the provider dependency selections recorded
in the .terraform.lock.hcl file. Review those changes and commit them to your
version control system if they represent changes you intended to make.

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
[33m│[0m [0m[0m  with openstack_compute_floatingip_associate_v2.fip_assoc,
[33m│[0m [0m  on main.tf line 243, in resource "openstack_compute_floatingip_associate_v2" "fip_assoc":
[33m│[0m [0m 243: resource "openstack_compute_floatingip_associate_v2" "fip_assoc" [4m{[0m[0m
[33m│[0m [0m
[33m│[0m [0muse openstack_networking_floatingip_associate_v2 resource instead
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

Passed checks: 4, Failed checks: 0, Skipped checks: 0

Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.ingress
	File: /terraform/main.tf:163-174
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1
Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.ingress
	File: /terraform/main.tf:163-174
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_4: "Ensure that instance does not use basic credentials"
	PASSED for resource: openstack_compute_instance_v2.webserver["webserver1"]
	File: /terraform/main.tf:206-233
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/ensure-openstack-instance-does-not-use-basic-credentials
Check: CKV_OPENSTACK_4: "Ensure that instance does not use basic credentials"
	PASSED for resource: openstack_compute_instance_v2.webserver["webserver2"]
	File: /terraform/main.tf:206-233
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/ensure-openstack-instance-does-not-use-basic-credentials
ansible scan results:

Passed checks: 9, Failed checks: 1, Skipped checks: 0

Check: CKV_ANSIBLE_3: "Ensure that certificate validation isn't disabled with yum"
	PASSED for resource: tasks.ansible.builtin.yum.Install EPEL repository (RedHat/CentOS)
	File: /ansible/playbook.yml:66-73
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-networking-policies/ansible-3
Check: CKV_ANSIBLE_3: "Ensure that certificate validation isn't disabled with yum"
	PASSED for resource: tasks.ansible.builtin.yum.Install nginx (RedHat/CentOS)
	File: /ansible/playbook.yml:72-88
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-networking-policies/ansible-3
Check: CKV_ANSIBLE_4: "Ensure that SSL validation isn't disabled with yum"
	PASSED for resource: tasks.ansible.builtin.yum.Install EPEL repository (RedHat/CentOS)
	File: /ansible/playbook.yml:66-73
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-networking-policies/ansible-4
Check: CKV_ANSIBLE_4: "Ensure that SSL validation isn't disabled with yum"
	PASSED for resource: tasks.ansible.builtin.yum.Install nginx (RedHat/CentOS)
	File: /ansible/playbook.yml:72-88
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-networking-policies/ansible-4
Check: CKV_ANSIBLE_5: "Ensure that packages with untrusted or missing signatures are not used"
	PASSED for resource: tasks.ansible.builtin.apt.Update apt cache (Debian/Ubuntu)
	File: /ansible/playbook.yml:52-61
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-compute-policies/ansible-5
Check: CKV_ANSIBLE_5: "Ensure that packages with untrusted or missing signatures are not used"
	PASSED for resource: tasks.ansible.builtin.apt.Install nginx (Debian/Ubuntu)
	File: /ansible/playbook.yml:60-67
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-compute-policies/ansible-5
Check: CKV_ANSIBLE_6: "Ensure that the force parameter is not used, as it disables signature validation and allows packages to be downgraded which can leave the system in a broken or inconsistent state"
	PASSED for resource: tasks.ansible.builtin.apt.Update apt cache (Debian/Ubuntu)
	File: /ansible/playbook.yml:52-61
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-compute-policies/ansible-6
Check: CKV_ANSIBLE_6: "Ensure that the force parameter is not used, as it disables signature validation and allows packages to be downgraded which can leave the system in a broken or inconsistent state"
	PASSED for resource: tasks.ansible.builtin.apt.Install nginx (Debian/Ubuntu)
	File: /ansible/playbook.yml:60-67
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-compute-policies/ansible-6
Check: CKV_ANSIBLE_1: "Ensure that certificate validation isn't disabled with uri"
	PASSED for resource: tasks.ansible.builtin.uri.Verify nginx is responding on port 80
	File: /ansible/playbook.yml:135-143
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-networking-policies/ansible-1
Check: CKV2_ANSIBLE_1: "Ensure that HTTPS url is used with uri"
	FAILED for resource: tasks.ansible.builtin.uri.Verify nginx is responding on port 80
	File: /ansible/playbook.yml:135-143
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-networking-policies/ansible-2-1

		135 |     - name: Verify nginx is responding on port 80
		136 |       ansible.builtin.uri:
		137 |         url: 'http://127.0.0.1'
		138 |         return_content: true
		139 |         status_code: 200
		140 |       register: nginx_response
		141 | 



```
