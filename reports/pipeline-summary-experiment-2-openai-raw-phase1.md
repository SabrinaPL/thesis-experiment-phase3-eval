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
| Terraform fmt | passed | 6 formatting issue(s) |
| Terraform validate | passed | 0 validation issue(s) |
| Ansible lint | passed | 0 lint issue(s) |
| Checkov security scan | completed | 2 failed security check(s) |

## Checkov Security Summary

| Metric | Value |
|---|---:|
| Resources analyzed | 4 |
| Passed checks | 4 |
| Failed checks | 2 |
| Skipped checks | 0 |
| Total checks | 6 |
| Checkov pass rate | 66.67% |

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
Lines that would be added in a reformat --- 6
Total nonempty lines in tf files --- 184
Ratio of lines to change is --- 0.0326087

```

### Terraform validate

```text
[0m[1mInitializing provider plugins...[0m
- Finding hashicorp/local versions matching "~> 2.5"...
- Finding terraform-provider-openstack/openstack versions matching "~> 3.0"...
- Installing hashicorp/local v2.8.0...
- Installed hashicorp/local v2.8.0 (signed by HashiCorp)
- Installing terraform-provider-openstack/openstack v3.4.0...
- Installed terraform-provider-openstack/openstack v3.4.0 (self-signed, key ID [0m[1m4F80527A391BEFD2[0m[0m)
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

Passed checks: 4, Failed checks: 2, Skipped checks: 0

Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.ingress_ssh
	File: /terraform/main.tf:50-58
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.ingress_http
	File: /terraform/main.tf:60-68
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1
Check: CKV_OPENSTACK_3: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 3389 (tcp / udp)"
	PASSED for resource: openstack_networking_secgroup_rule_v2.ingress_http
	File: /terraform/main.tf:60-68
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-2
Check: CKV_OPENSTACK_4: "Ensure that instance does not use basic credentials"
	PASSED for resource: openstack_compute_instance_v2.web
	File: /terraform/main.tf:86-96
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/ensure-openstack-instance-does-not-use-basic-credentials
Check: CKV_OPENSTACK_2: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22 (tcp / udp)"
	FAILED for resource: openstack_networking_secgroup_rule_v2.ingress_ssh
	File: /terraform/main.tf:50-58
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-policy-index/bc-openstack-networking-1

		50 | resource "openstack_networking_secgroup_rule_v2" "ingress_ssh" {
		51 |   direction         = "ingress"
		52 |   ethertype         = "IPv4"
		53 |   protocol          = "tcp"
		54 |   port_range_min    = 22
		55 |   port_range_max    = 22
		56 |   remote_ip_prefix  = "0.0.0.0/0"
		57 |   security_group_id = openstack_networking_secgroup_v2.web.id
		58 | }

Check: CKV_OPENSTACK_1: "Ensure no hard coded OpenStack password, token, or application_credential_secret exists in provider"
	FAILED for resource: openstack.default
	File: /terraform/main.tf:1-7
	Guide: https://docs.prismacloud.io/en/enterprise-edition/policy-reference/openstack-policies/openstack-secrets-policies/bc-openstack-1

		1 | provider "openstack" {
		2 |   auth_url    = var.auth_url
		3 |   tenant_name = var.tenant_name
		4 |   user_name   = var.user_name
		5 |   password    = var**********
		6 |   region      = var.region
		7 | }



```
