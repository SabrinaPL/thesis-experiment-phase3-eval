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
| Terraform validate | not available | 1 validation issue(s) |
| Ansible lint | passed | 0 lint issue(s) |
| Checkov security scan | completed | 0 failed security check(s) |

## Checkov Security Summary

| Metric | Value |
|---|---:|
| Resources analyzed | 0 |
| Passed checks | 0 |
| Failed checks | 0 |
| Skipped checks | 0 |
| Total checks | 0 |
| Checkov pass rate | 0.00% |

## Checkov Scan Scope

| Metric | Value |
|---|---|
| Check types | terraform |
| Files with findings | 0 |

### Checkov Files

```text
No file paths found in Checkov JSON.
```

## Detailed Outputs

### Terraform fmt

```text
Lines that would be added in a reformat --- 0
0
Total nonempty lines in tf files --- 261
Ratio of lines to change is --- 0

```

### Terraform validate

```text
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1m[0mTerraform encountered problems during initialisation, including problems
[31m│[0m [0mwith the configuration, described below.
[31m│[0m [0m
[31m│[0m [0mThe Terraform configuration must be valid before initialization so that
[31m│[0m [0mTerraform can determine which modules and providers need to be installed.[0m[0m
[31m│[0m [0m
[31m│[0m [0m[0m
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid argument name[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 5:
[31m│[0m [0m   5: [4m"[0mopenstack_networking_secgroup_v2"">resource "openstack_networking_secgroup_v2" "web" {[0m
[31m│[0m [0m
[31m│[0m [0mArgument names must not be quoted.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 5:
[31m│[0m [0m   5: "openstack_networking_secgroup_v2"">resource "openstack_networking_secgroup_v2" "web" {[4m
[31m│[0m [0m   6: [0m  # A security group acts like a virtual firewall around the instance.[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 6:
[31m│[0m [0m   6:   # A security group acts like a virtual firewall around the instance.[4m
[31m│[0m [0m   7: [0m  name                 = "${var.instance_name}-sg"[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid character[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 7:
[31m│[0m [0m   7:   name                 = "[4m$[0m{var.instance_name}-sg"[0m
[31m│[0m [0m
[31m│[0m [0mThis character is not used within the language.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 7:
[31m│[0m [0m   7:   name                 = "${var.instance_name}-sg"[4m
[31m│[0m [0m   8: [0m  description          = "Security group for single web server"[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 8:
[31m│[0m [0m   8:   description          = "Security group for single web server"[4m
[31m│[0m [0m   9: [0m  delete_default_rules = true[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 9:
[31m│[0m [0m   9:   delete_default_rules = true[4m
[31m│[0m [0m  10: [0m}[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 10:
[31m│[0m [0m  10: }[4m
[31m│[0m [0m  11: #[0m Explicit egress rule for IPv4.[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 12:
[31m│[0m [0m  12: # Explicit egress rule for IPv4.[4m
[31m│[0m [0m  13: [0m# We define egress rules ourselves so Terraform fully manages the rule set.[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 13:
[31m│[0m [0m  13: # We define egress rules ourselves so Terraform fully manages the rule set.[4m
[31m│[0m [0m  14: [0m"openstack_networking_secgroup_rule_v2"">resource "openstack_networking_secgroup_rule_v2" "egress_ipv4" {[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 21:
[31m│[0m [0m  21: "openstack_networking_secgroup_rule_v2"">resource "openstack_networking_secgroup_rule_v2" "egress_ipv6" {[4m
[31m│[0m [0m  22: [0m  direction         = "egress"[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 22:
[31m│[0m [0m  22:   direction         = "egress"[4m
[31m│[0m [0m  23: [0m  ethertype         = "IPv6"[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 23:
[31m│[0m [0m  23:   ethertype         = "IPv6"[4m
[31m│[0m [0m  24: [0m  security_group_id = openstack_networking_secgroup_v2.web.id[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 24:
[31m│[0m [0m  24:   security_group_id = openstack_networking_secgroup_v2.web.id[4m
[31m│[0m [0m  25: [0m}[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 25:
[31m│[0m [0m  25: }[4m
[31m│[0m [0m  26: #[0m Allow inbound SSH so Ansible and administrators can connect.[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 27:
[31m│[0m [0m  27: # Allow inbound SSH so Ansible and administrators can connect.[4m
[31m│[0m [0m  28: [0m# Best practice: restrict this to a trusted CIDR, not the whole internet.[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 28:
[31m│[0m [0m  28: # Best practice: restrict this to a trusted CIDR, not the whole internet.[4m
[31m│[0m [0m  29: [0m"openstack_networking_secgroup_rule_v2"">resource "openstack_networking_secgroup_rule_v2" "ssh_ingress" {[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 41:
[31m│[0m [0m  41: "openstack_networking_secgroup_rule_v2"">resource "openstack_networking_secgroup_rule_v2" "http_ingress" {[4m
[31m│[0m [0m  42: [0m  direction         = "ingress"[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 42:
[31m│[0m [0m  42:   direction         = "ingress"[4m
[31m│[0m [0m  43: [0m  ethertype         = "IPv4"[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 43:
[31m│[0m [0m  43:   ethertype         = "IPv4"[4m
[31m│[0m [0m  44: [0m  protocol          = "tcp"[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 44:
[31m│[0m [0m  44:   protocol          = "tcp"[4m
[31m│[0m [0m  45: [0m  port_range_min    = 80[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 45:
[31m│[0m [0m  45:   port_range_min    = 80[4m
[31m│[0m [0m  46: [0m  port_range_max    = 80[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 46:
[31m│[0m [0m  46:   port_range_max    = 80[4m
[31m│[0m [0m  47: [0m  remote_ip_prefix  = var.http_allowed_cidr[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 47:
[31m│[0m [0m  47:   remote_ip_prefix  = var.http_allowed_cidr[4m
[31m│[0m [0m  48: [0m  security_group_id = openstack_networking_secgroup_v2.web.id[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 48:
[31m│[0m [0m  48:   security_group_id = openstack_networking_secgroup_v2.web.id[4m
[31m│[0m [0m  49: [0m  description       = "Allow HTTP"[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 49:
[31m│[0m [0m  49:   description       = "Allow HTTP"[4m
[31m│[0m [0m  50: [0m}[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 50:
[31m│[0m [0m  50: }[4m
[31m│[0m [0m  51: #[0m#######################[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 52:
[31m│[0m [0m  52: ########################[4m
[31m│[0m [0m  53: [0m# Compute instance     #[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 53:
[31m│[0m [0m  53: # Compute instance     #[4m
[31m│[0m [0m  54: [0m########################[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 54:
[31m│[0m [0m  54: ########################[4m
[31m│[0m [0m  55: "[0mopenstack_compute_instance_v2"">resource "openstack_compute_instance_v2" "web" {[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 76:
[31m│[0m [0m  76: "openstack_networking_floatingip_v2"">resource "openstack_networking_floatingip_v2" "web" {[4m
[31m│[0m [0m  77: [0m  pool = var.floating_network_name[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 77:
[31m│[0m [0m  77:   pool = var.floating_network_name[4m
[31m│[0m [0m  78: [0m}[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 78:
[31m│[0m [0m  78: }[4m
[31m│[0m [0m  79: #[0m Associate the public floating IP to the VM.[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 80:
[31m│[0m [0m  80: # Associate the public floating IP to the VM.[4m
[31m│[0m [0m  81: [0m"openstack_compute_floatingip_associate_v2"">resource "openstack_compute_floatingip_associate_v2" "web" {[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 92:
[31m│[0m [0m  92: "local_file"">resource "local_file" "ansible_inventory" {[4m
[31m│[0m [0m  93: [0m  filename = "${path.module}/inventory.ini"[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid character[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 93:
[31m│[0m [0m  93:   filename = "[4m$[0m{path.module}/inventory.ini"[0m
[31m│[0m [0m
[31m│[0m [0mThis character is not used within the language.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 93:
[31m│[0m [0m  93:   filename = "${path.module}/inventory.ini"[4m
[31m│[0m [0m  94: [0m  content  = <<-EOT[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 94:
[31m│[0m [0m  94:   content  = <<-EOT[4m
[31m│[0m [0m  95: [0m    [web][0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 95:
[31m│[0m [0m  95:     [web][4m
[31m│[0m [0m  96: [0m    ${openstack_networking_floatingip_v2.web.address} ansible_user=${var.ssh_user} ansible_ssh_private_key_file=${var.private_key_path}[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 96:
[31m│[0m [0m  96:     ${openstack_networking_floatingip_v2.web.address} ansible_user=${var.ssh_user} ansible_ssh_private_key_file=${var.private_key_path}[4m
[31m│[0m [0m  97: [0m  EOT[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 97:
[31m│[0m [0m  97:   EOT[4m
[31m│[0m [0m  98: [0m}[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 98:
[31m│[0m [0m  98: }[4m
[31m│[0m [0m  99: #[0m Generate the HTML file locally so Ansible can copy it to the server.[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on main.tf line 100:
[31m│[0m [0m 100: # Generate the HTML file locally so Ansible can copy it to the server.[4m
[31m│[0m [0m 101: [0m"local_file"">resource "local_file" "web_content" {[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid argument name[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on outputs.tf line 5:
[31m│[0m [0m   5:  [4m"[0minstance_name" ">output "instance_name" {[0m
[31m│[0m [0m
[31m│[0m [0mArgument names must not be quoted.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on outputs.tf line 5:
[31m│[0m [0m   5:  "instance_name" ">output "instance_name" {[4m
[31m│[0m [0m   6: [0m  description = "Name of the created OpenStack instance."[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on outputs.tf line 6:
[31m│[0m [0m   6:   description = "Name of the created OpenStack instance."[4m
[31m│[0m [0m   7: [0m  value       = openstack_compute_instance_v2.web.name[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on outputs.tf line 7:
[31m│[0m [0m   7:   value       = openstack_compute_instance_v2.web.name[4m
[31m│[0m [0m   8: [0m}[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on outputs.tf line 8:
[31m│[0m [0m   8: }[4m
[31m│[0m [0m   9:  [0m"instance_id" ">output "instance_id" {[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on outputs.tf line 15:
[31m│[0m [0m  15:  "floating_ip" ">output "floating_ip" {[4m
[31m│[0m [0m  16: [0m  description = "Public floating IP assigned to the web server."[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on outputs.tf line 16:
[31m│[0m [0m  16:   description = "Public floating IP assigned to the web server."[4m
[31m│[0m [0m  17: [0m  value       = openstack_networking_floatingip_v2.web.address[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on outputs.tf line 17:
[31m│[0m [0m  17:   value       = openstack_networking_floatingip_v2.web.address[4m
[31m│[0m [0m  18: [0m}[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on outputs.tf line 18:
[31m│[0m [0m  18: }[4m
[31m│[0m [0m  19:  [0m"ansible_inventory_file" ">output "ansible_inventory_file" {[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on outputs.tf line 25:
[31m│[0m [0m  25:  "generated_web_content_file" ">output "generated_web_content_file" {[4m
[31m│[0m [0m  26: [0m  description = "Path to the generated local HTML file that Ansible copies to the server."[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on outputs.tf line 26:
[31m│[0m [0m  26:   description = "Path to the generated local HTML file that Ansible copies to the server."[4m
[31m│[0m [0m  27: [0m  value       = local_file.web_content.filename[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on outputs.tf line 27:
[31m│[0m [0m  27:   value       = local_file.web_content.filename[4m
[31m│[0m [0m  28: [0m}[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid argument name[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on provider.tf line 16:
[31m│[0m [0m  16:  [4m"[0mopenstack" ">provider "openstack" {[0m
[31m│[0m [0m
[31m│[0m [0mArgument names must not be quoted.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on provider.tf line 16:
[31m│[0m [0m  16:  "openstack" ">provider "openstack" {[4m
[31m│[0m [0m  17: [0m  auth_url    = var.auth_url[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on provider.tf line 17:
[31m│[0m [0m  17:   auth_url    = var.auth_url[4m
[31m│[0m [0m  18: [0m  tenant_name = var.tenant_name[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on provider.tf line 18:
[31m│[0m [0m  18:   tenant_name = var.tenant_name[4m
[31m│[0m [0m  19: [0m  user_name   = var.user_name[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on provider.tf line 19:
[31m│[0m [0m  19:   user_name   = var.user_name[4m
[31m│[0m [0m  20: [0m  password    = var.password[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on provider.tf line 20:
[31m│[0m [0m  20:   password    = var.password[4m
[31m│[0m [0m  21: [0m  region      = var.region[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on provider.tf line 21:
[31m│[0m [0m  21:   region      = var.region[4m
[31m│[0m [0m  22: [0m  domain_name = var.domain_name[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on provider.tf line 22:
[31m│[0m [0m  22:   domain_name = var.domain_name[4m
[31m│[0m [0m  23: [0m}[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid argument name[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 5:
[31m│[0m [0m   5:  [4m"[0mauth_url" ">variable "auth_url" {[0m
[31m│[0m [0m
[31m│[0m [0mArgument names must not be quoted.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 5:
[31m│[0m [0m   5:  "auth_url" ">variable "auth_url" {[4m
[31m│[0m [0m   6: [0m  description = "OpenStack identity endpoint. Prefer setting this via OS_AUTH_URL."[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 6:
[31m│[0m [0m   6:   description = "OpenStack identity endpoint. Prefer setting this via OS_AUTH_URL."[4m
[31m│[0m [0m   7: [0m  type        = string[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 7:
[31m│[0m [0m   7:   type        = string[4m
[31m│[0m [0m   8: [0m  default     = null[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 8:
[31m│[0m [0m   8:   default     = null[4m
[31m│[0m [0m   9: [0m  sensitive   = true[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 9:
[31m│[0m [0m   9:   sensitive   = true[4m
[31m│[0m [0m  10: [0m}[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 10:
[31m│[0m [0m  10: }[4m
[31m│[0m [0m  11:  [0m"tenant_name" ">variable "tenant_name" {[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 18:
[31m│[0m [0m  18:  "user_name" ">variable "user_name" {[4m
[31m│[0m [0m  19: [0m  description = "OpenStack username. Prefer setting this via OS_USERNAME."[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 19:
[31m│[0m [0m  19:   description = "OpenStack username. Prefer setting this via OS_USERNAME."[4m
[31m│[0m [0m  20: [0m  type        = string[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 20:
[31m│[0m [0m  20:   type        = string[4m
[31m│[0m [0m  21: [0m  default     = null[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 21:
[31m│[0m [0m  21:   default     = null[4m
[31m│[0m [0m  22: [0m  sensitive   = true[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 22:
[31m│[0m [0m  22:   sensitive   = true[4m
[31m│[0m [0m  23: [0m}[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 23:
[31m│[0m [0m  23: }[4m
[31m│[0m [0m  24:  [0m"password" ">variable "password" {[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 32:
[31m│[0m [0m  32:  "domain_name" ">variable "domain_name" {[4m
[31m│[0m [0m  33: [0m  description = "OpenStack domain name."[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 33:
[31m│[0m [0m  33:   description = "OpenStack domain name."[4m
[31m│[0m [0m  34: [0m  type        = string[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 34:
[31m│[0m [0m  34:   type        = string[4m
[31m│[0m [0m  35: [0m  default     = "Default"[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 35:
[31m│[0m [0m  35:   default     = "Default"[4m
[31m│[0m [0m  36: [0m}[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 36:
[31m│[0m [0m  36: }[4m
[31m│[0m [0m  37:  [0m"region" ">variable "region" {[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 48:
[31m│[0m [0m  48:  "instance_name" ">variable "instance_name" {[4m
[31m│[0m [0m  49: [0m  description = "Name of the VM instance."[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 49:
[31m│[0m [0m  49:   description = "Name of the VM instance."[4m
[31m│[0m [0m  50: [0m  type        = string[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 50:
[31m│[0m [0m  50:   type        = string[4m
[31m│[0m [0m  51: [0m  default     = "web-01"[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 51:
[31m│[0m [0m  51:   default     = "web-01"[4m
[31m│[0m [0m  52: [0m}[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 52:
[31m│[0m [0m  52: }[4m
[31m│[0m [0m  53:  [0m"image_name" ">variable "image_name" {[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 59:
[31m│[0m [0m  59:  "flavor_name" ">variable "flavor_name" {[4m
[31m│[0m [0m  60: [0m  description = "OpenStack flavor name that defines CPU/RAM/disk sizing."[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 60:
[31m│[0m [0m  60:   description = "OpenStack flavor name that defines CPU/RAM/disk sizing."[4m
[31m│[0m [0m  61: [0m  type        = string[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 61:
[31m│[0m [0m  61:   type        = string[4m
[31m│[0m [0m  62: [0m}[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 62:
[31m│[0m [0m  62: }[4m
[31m│[0m [0m  63:  [0m"network_name" ">variable "network_name" {[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 69:
[31m│[0m [0m  69:  "floating_network_name" ">variable "floating_network_name" {[4m
[31m│[0m [0m  70: [0m  description = "External network name used to allocate the floating IP."[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 70:
[31m│[0m [0m  70:   description = "External network name used to allocate the floating IP."[4m
[31m│[0m [0m  71: [0m  type        = string[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 71:
[31m│[0m [0m  71:   type        = string[4m
[31m│[0m [0m  72: [0m}[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 72:
[31m│[0m [0m  72: }[4m
[31m│[0m [0m  73:  [0m"instance_fixed_ip_v4" ">variable "instance_fixed_ip_v4" {[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 84:
[31m│[0m [0m  84:  "ssh_key_name" ">variable "ssh_key_name" {[4m
[31m│[0m [0m  85: [0m  description = "Existing OpenStack keypair name injected into the instance."[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 85:
[31m│[0m [0m  85:   description = "Existing OpenStack keypair name injected into the instance."[4m
[31m│[0m [0m  86: [0m  type        = string[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 86:
[31m│[0m [0m  86:   type        = string[4m
[31m│[0m [0m  87: [0m}[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 87:
[31m│[0m [0m  87: }[4m
[31m│[0m [0m  88:  [0m"private_key_path" ">variable "private_key_path" {[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 94:
[31m│[0m [0m  94:  "ssh_user" ">variable "ssh_user" {[4m
[31m│[0m [0m  95: [0m  description = "SSH username for the chosen image, for example ubuntu or debian."[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 95:
[31m│[0m [0m  95:   description = "SSH username for the chosen image, for example ubuntu or debian."[4m
[31m│[0m [0m  96: [0m  type        = string[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 96:
[31m│[0m [0m  96:   type        = string[4m
[31m│[0m [0m  97: [0m}[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 97:
[31m│[0m [0m  97: }[4m
[31m│[0m [0m  98:  [0m"ssh_allowed_cidr" ">variable "ssh_allowed_cidr" {[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 110:
[31m│[0m [0m 110:  "http_allowed_cidr" ">variable "http_allowed_cidr" {[4m
[31m│[0m [0m 111: [0m  description = "CIDR allowed to access HTTP. For a public web server this is often 0.0.0.0/0."[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 111:
[31m│[0m [0m 111:   description = "CIDR allowed to access HTTP. For a public web server this is often 0.0.0.0/0."[4m
[31m│[0m [0m 112: [0m  type        = string[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 112:
[31m│[0m [0m 112:   type        = string[4m
[31m│[0m [0m 113: [0m  default     = "0.0.0.0/0"[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 113:
[31m│[0m [0m 113:   default     = "0.0.0.0/0"[4m
[31m│[0m [0m 114:  [0m validation {[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 115:
[31m│[0m [0m 115:   validation {[4m
[31m│[0m [0m 116: [0m    condition     = can(cidrhost(var.http_allowed_cidr, 0))[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 116:
[31m│[0m [0m 116:     condition     = can(cidrhost(var.http_allowed_cidr, 0))[4m
[31m│[0m [0m 117: [0m    error_message = "http_allowed_cidr must be a valid IPv4 CIDR block."[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 117:
[31m│[0m [0m 117:     error_message = "http_allowed_cidr must be a valid IPv4 CIDR block."[4m
[31m│[0m [0m 118: [0m  }[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 118:
[31m│[0m [0m 118:   }[4m
[31m│[0m [0m 119: [0m}[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 119:
[31m│[0m [0m 119: }[4m
[31m│[0m [0m 120: #[0m#################[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 121:
[31m│[0m [0m 121: ##################[4m
[31m│[0m [0m 122: [0m# Web page input #[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 122:
[31m│[0m [0m 122: # Web page input #[4m
[31m│[0m [0m 123: [0m##################[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
[31m╵[0m[0m
[31m╷[0m[0m
[31m│[0m [0m[1m[31mError: [0m[0m[1mInvalid multi-line string[0m
[31m│[0m [0m
[31m│[0m [0m[0m  on variables.tf line 123:
[31m│[0m [0m 123: ##################[4m
[31m│[0m [0m 124:  [0m"web_content" ">variable "web_content" {[0m
[31m│[0m [0m
[31m│[0m [0mQuoted strings may not be split over multiple lines. To produce a
[31m│[0m [0mmulti-line string, either use the \n escape to represent a newline
[31m│[0m [0mcharacter or use the "heredoc" multi-line template syntax.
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

Passed checks: 0, Failed checks: 0, Skipped checks: 0, Parsing errors: 4

Error parsing file /builds/sp223kz/thesis-project-DSRM-evaluation/terraform/main.tfֿ
Error parsing file /builds/sp223kz/thesis-project-DSRM-evaluation/terraform/variables.tfֿ
Error parsing file /builds/sp223kz/thesis-project-DSRM-evaluation/terraform/provider.tfֿ
Error parsing file /builds/sp223kz/thesis-project-DSRM-evaluation/terraform/outputs.tfֿ


```
