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
| Terraform fmt | passed | 7 formatting issue(s) |
| Terraform validate | passed | 0 validation issue(s) |
| Ansible lint | passed | 0 lint issue(s) |
| Checkov security scan | completed | 2 failed security check(s) |

## Checkov Security Summary

| Metric | Value |
|---|---:|
| Resources analyzed | 5 |
| Passed checks | 6 |
| Failed checks | 2 |
| Skipped checks | 0 |
| Total checks | 8 |
| Checkov pass rate | 75.00% |

## Checkov Scan Scope

| Metric | Value |
|---|---|
| Check types | terraform, ansible |
| Files with findings | 3 |

### Checkov Files

```text
/terraform/main.tf
/terraform/providers.tf
/ansible/playbook.yml
```

## Detailed Outputs

### Terraform fmt

```text
Lines that would be added in a reformat --- 7
Total nonempty lines in tf files --- 182
Ratio of lines to change is --- 0.0384615

```

### Terraform validate

```text
[0m[1mInitializing provider plugins...[0m
- Reusing previous version of hashicorp/local from the dependency lock file
- Reusing previous version of terraform-provider-openstack/openstack from the dependency lock file
- Installing hashicorp/local v2.8.0...
- Installed hashicorp/local v2.8.0 (signed by HashiCorp)
- Installing terraform-provider-openstack/openstack v1.54.1...
- Installed terraform-provider-openstack/openstack v1.54.1 (self-signed, key ID [0m[1m4F80527A391BEFD2[0m[0m)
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
[33m│[0m [0m[0m  with openstack_compute_floatingip_associate_v2.web_fip_assoc,
[33m│[0m [0m  on main.tf line 69, in resource "openstack_compute_floatingip_associate_v2" "web_fip_assoc":
[33m│[0m [0m  69: resource "openstack_compute_floatingip_associate_v2" "web_fip_assoc" [4m{[0m[0m
[33m│[0m [0m
[33m│[0m [0muse openstack_networking_floatingip_associate_v2 resource instead
[33m╵[0m[0m
[33m╷[0m[0m
[33m│[0m [0m[1m[33mWarning: [0m[0m[1mArgument is deprecated[0m
[33m│[0m [0m
[33m│[0m [0m[0m  with provider["registry.terraform.io/terraform-provider-openstack/openstack"],
[33m│[0m [0m  on providers.tf line 12, in provider "openstack":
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

Passed checks: 4, Failed checks: 2, Skipped checks: 0

Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.ssh_ingress
	File: /terraform/main.tf:29-37
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.http_ingress
	File: /terraform/main.tf:39-47
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1
Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.http_ingress
	File: /terraform/main.tf:39-47
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_4: "Ensure that instance does not use basic credentials"
	PASSED for resource: openstack_compute_instance_v2.web
	File: /terraform/main.tf:49-63
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/ensure-openstack-instance-does-not-use-basic-credentials
Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	FAILED for resource: openstack_networking_secgroup_rule_v2.ssh_ingress
	File: /terraform/main.tf:29-37
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1

		29 | resource "openstack_networking_secgroup_rule_v2" "ssh_ingress" {
		30 |   direction         = "ingress"
		31 |   ethertype         = "IPv4"
		32 |   protocol          = "tcp"
		33 |   port_range_min    = 22
		34 |   port_range_max    = 22
		35 |   remote_ip_prefix  = "0.0.0.0/0"
		36 |   security_group_id = openstack_networking_secgroup_v2.web_sg.id
		37 | }

Check: CKV_OPENSTACK_1: "Ensure no hard coded OpenStack password, token, or application_credential_secret exists in provider"
	FAILED for resource: openstack.default
	File: /terraform/providers.tf:12-19
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-secrets-policies/bc-openstack-1

		12 | provider "openstack" {
		13 |   auth_url    = var.auth_url
		14 |   region      = var.region
		15 |   tenant_name = var.project_name
		16 |   user_name   = var.username
		17 |   password    = var**********
		18 |   domain_name = var.user_domain_name
		19 | }
ansible scan results:

Passed checks: 2, Failed checks: 0, Skipped checks: 0

Check: CKV_ANSIBLE_5: "Ensure that packages with untrusted or missing signatures are not used"
	PASSED for resource: tasks.ansible.builtin.apt.Update apt cache
	File: /ansible/playbook.yml:26-32
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-compute-policies/ansible-5
Check: CKV_ANSIBLE_6: "Ensure that the force parameter is not used, as it disables signature validation and allows packages to be downgraded which can leave the system in a broken or inconsistent state"
	PASSED for resource: tasks.ansible.builtin.apt.Update apt cache
	File: /ansible/playbook.yml:26-32
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-compute-policies/ansible-6


```
