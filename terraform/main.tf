terraform {
  required_version = ">= 1.9.0"
}

locals {
  project_name = "iac-pipeline-test"
}

output "project_name" {
  description = "Name used to verify Terraform validation in CI."
  value       = local.project_name
}