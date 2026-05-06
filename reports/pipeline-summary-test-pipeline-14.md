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
| Resources analyzed | 1 |
| Passed checks | 0 |
| Failed checks | 2 |
| Skipped checks | 0 |
| Total checks | 2 |
| Checkov pass rate | 0.00% |

## Detailed Outputs

### Terraform fmt

```text
Lines that would be added in a reformat --- 0
0
Total nonempty lines in tf files --- 12
Ratio of lines to change is --- 0

```

### Terraform validate

```text
[32m[1mSuccess![0m The configuration is valid.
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
Update available 3.2.342 -> 3.2.526
Run pip3 install -U checkov to update 


gitlab_configuration scan results:

Passed checks: 0, Failed checks: 1, Skipped checks: 0

Check: CKV_GITLAB_2: "Ensure all Gitlab groups require two factor authentication"
	FAILED for resource: /gitlab_conf/groups.json.*./gitlab_conf/groups.json.CKV_GITLAB_2
	File: /groups.json:1-1001

		Code lines for this resource are too many. Please use IDE of your choice to review the file.



       _               _              
   ___| |__   ___  ___| | _______   __
  / __| '_ \ / _ \/ __| |/ / _ \ \ / /
 | (__| | | |  __/ (__|   < (_) \ V / 
  \___|_| |_|\___|\___|_|\_\___/ \_/  
                                      
By Prisma Cloud | version: 3.2.342 
Update available 3.2.342 -> 3.2.526
Run pip3 install -U checkov to update 


gitlab_configuration scan results:

Passed checks: 0, Failed checks: 2, Skipped checks: 0

Check: CKV_GITLAB_2: "Ensure all Gitlab groups require two factor authentication"
	FAILED for resource: /gitlab_conf/groups.json.*./gitlab_conf/groups.json.CKV_GITLAB_2
	File: /groups.json:1-1001

		Code lines for this resource are too many. Please use IDE of your choice to review the file.
Check: CKV_GITLAB_2: "Ensure all Gitlab groups require two factor authentication"
	FAILED for resource: /gitlab_conf/groups.json.*./gitlab_conf/groups.json.CKV_GITLAB_2
	File: /groups.json:1-1001

		Code lines for this resource are too many. Please use IDE of your choice to review the file.


```
