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
| Terraform fmt | passed | 2 formatting issue(s) |
| Terraform validate | failed | 1 validation issue(s) |
| Ansible lint | passed | 0 lint issue(s) |
| Checkov security scan | completed | 1 failed security check(s) |

## Checkov Security Summary

| Metric | Value |
|---|---:|
| Resources analyzed | 6 |
| Passed checks | 8 |
| Failed checks | 1 |
| Skipped checks | 0 |
| Total checks | 9 |
| Checkov pass rate | 88.89% |

## Checkov Scan Scope

| Metric | Value |
|---|---|
| Check types | terraform, ansible |
| Files with findings | 2 |

### Checkov Files

```text
/terraform/main.tf
/ansible/site.yml
```

## Detailed Outputs

### Terraform fmt

```text
Lines that would be added in a reformat --- 2
Total nonempty lines in tf files --- 177
Ratio of lines to change is --- 0.0112994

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
[33m│[0m [0m  on main.tf line 3, in provider "openstack":
[33m│[0m [0m   3: provider "openstack" [4m{[0m[0m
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
[31m│[0m [0m[0m  on main.tf line 85, in resource "local_file" "ansible_inventory":
[31m│[0m [0m  85:   content = templatefile("${[4mpath.module[0m}/templates/inventory.ini.tftpl", {
[31m│[0m [0m  86:     ansible_user         = var.ansible_user
[31m│[0m [0m  87:     ssh_private_key_file = var.ssh_private_key_file
[31m│[0m [0m  88:     servers = {
[31m│[0m [0m  89:       for name, instance in openstack_compute_instance_v2.webservers :
[31m│[0m [0m  90:       name => {
[31m│[0m [0m  91:         # In many OpenStack environments, network[0].fixed_ip_v4 is a private IP.
[31m│[0m [0m  92:         # This works if Ansible runs from a host that can reach that network.
[31m│[0m [0m  93:         ip           = try(instance.network[0].fixed_ip_v4, instance.access_ip_v4)
[31m│[0m [0m  94:         web_content  = var.servers[name].html_content
[31m│[0m [0m  95:       }
[31m│[0m [0m  96:     }
[31m│[0m [0m  97:   })[0m
[31m│[0m [0m    [90m├────────────────[0m
[31m│[0m [0m[0m    [90m│[0m while calling [1mtemplatefile[0m([0mpath, vars)
[31m│[0m [0m    [90m│[0m [1mpath.module[0m is "."
[31m│[0m [0m[0m
[31m│[0m [0mInvalid value for "path" parameter: no file exists at
[31m│[0m [0m"./templates/inventory.ini.tftpl"; this function works only with files that
[31m│[0m [0mare distributed as part of the configuration source code, so if this file
[31m│[0m [0mwill be created by a resource in this configuration you must instead obtain
[31m│[0m [0mthis result from an attribute of that resource.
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

Passed checks: 6, Failed checks: 1, Skipped checks: 0

Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.ingress_ssh
	File: /terraform/main.tf:17-25
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.ingress_http
	File: /terraform/main.tf:28-36
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1
Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.ingress_http
	File: /terraform/main.tf:28-36
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_4: "Ensure that instance does not use basic credentials"
	PASSED for resource: openstack_compute_instance_v2.webservers["webserver1"]
	File: /terraform/main.tf:56-77
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/ensure-openstack-instance-does-not-use-basic-credentials
Check: CKV_OPENSTACK_4: "Ensure that instance does not use basic credentials"
	PASSED for resource: openstack_compute_instance_v2.webservers["webserver2"]
	File: /terraform/main.tf:56-77
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/ensure-openstack-instance-does-not-use-basic-credentials
Check: CKV_OPENSTACK_1: "Ensure no hard coded OpenStack password, token, or application_credential_secret exists in provider"
	PASSED for resource: openstack.default
	File: /terraform/main.tf:3-6
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-secrets-policies/bc-openstack-1
Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	FAILED for resource: openstack_networking_secgroup_rule_v2.ingress_ssh
	File: /terraform/main.tf:17-25
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1

		17 | resource "openstack_networking_secgroup_rule_v2" "ingress_ssh" {
		18 |   direction         = "ingress"
		19 |   ethertype         = "IPv4"
		20 |   protocol          = "tcp"
		21 |   port_range_min    = 22
		22 |   port_range_max    = 22
		23 |   remote_ip_prefix  = "0.0.0.0/0"
		24 |   security_group_id = openstack_networking_secgroup_v2.web.id
		25 | }

ansible scan results:

Passed checks: 2, Failed checks: 0, Skipped checks: 0

Check: CKV_ANSIBLE_5: "Ensure that packages with untrusted or missing signatures are not used"
	PASSED for resource: tasks.ansible.builtin.apt.Update apt cache on Debian/Ubuntu systems
	File: /ansible/site.yml:7-14
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-compute-policies/ansible-5
Check: CKV_ANSIBLE_6: "Ensure that the force parameter is not used, as it disables signature validation and allows packages to be downgraded which can leave the system in a broken or inconsistent state"
	PASSED for resource: tasks.ansible.builtin.apt.Update apt cache on Debian/Ubuntu systems
	File: /ansible/site.yml:7-14
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/ansible-policies/ansible-compute-policies/ansible-6


```
