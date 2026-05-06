const fs = require("fs")
const path = require("path")
const reportsDir = "reports"
const outputPath = path.join(reportsDir, "pipeline-summary.md")

function fileExists(filePath) {
  return fs.existsSync(filePath)
}

function readFile(filePath) {
  if (!fileExists(filePath)) {
    return ""
  }

  return fs.readFileSync(filePath, "utf8")
}

function getStatus(statusFile) {
  const content = readFile(statusFile)

  if (!content) {
    return "not available"
  }

  const match = content.match(/STATUS=(.+)/)
  return match ? match[1].trim() : "unknown"
}

function countTerraformFmtIssues(content) {
  if (!content.trim()) {
    return 0
  }

  const match = content.match(/Lines that would be added in a reformat ---\s*(\d+)/)
  
  if (!match) {
    return 0
  }

  return Number(match[1])
  // return content
  //   .split("\n")
  //   .map((line) => line.trim())
  //   .filter(Boolean).length
}

function countAnsibleLintIssues(content) {
  if (!content.trim()) {
    return 0
  }

  const issueLines = content
    .split("\n")
    .filter((line) => /^\S+:\d+/.test(line.trim()))
  
  return issueLines.length
}

function parseCheckovResults(filePath) {
  if (!fileExists(filePath)) {
    return {
      passed: 0,
      failed: 0,
      skipped: 0,
      total: 0,
      passRate: "0.00",
      resources: 0,
      files: [],
      checkTypes: [],
    }
  }

  const raw = JSON.parse(readFile(filePath))
  const results = Array.isArray(raw) ? raw : [raw]

  let passed = 0
  let failed = 0
  let skipped = 0

  const resources = new Set()
  const files = new Set()
  const checkTypes = new Set()

  for (const result of results) {
    if (result.check_type) {
      checkTypes.add(result.check_type)
    }

    const resultData = result.results || {}
    const passedChecks = resultData.passed_checks || []
    const failedChecks = resultData.failed_checks || []
    const skippedChecks = resultData.skipped_checks || []

    passed += passedChecks.length
    failed += failedChecks.length
    skipped += skippedChecks.length

    ;[...passedChecks, ...failedChecks, ...skippedChecks].forEach((check) => {
      if (check.resource) {
        resources.add(check.resource)
      }

      if (check.file_path) {
        files.add(check.file_path)
      }
    })
  }

  const total = passed + failed + skipped
  const passRate = total > 0 ? ((passed / total) * 100).toFixed(2) : "0.00"

  return {
    passed,
    failed,
    skipped,
    total,
    passRate,
    resources: resources.size,
    files: [...files],
    checkTypes: [...checkTypes],
  }
}

const terraformFmtStatus = getStatus("reports/terraform-fmt-status.env")
const terraformValidateStatus = getStatus("reports/terraform-validate-status.env")
const ansibleLintStatus = getStatus("reports/ansible-lint-status.env")
const checkovStatus = getStatus("reports/checkov-status.env")

const terraformFmtOutput = readFile("reports/terraform-fmt.txt")
const terraformValidateOutput = readFile("reports/terraform-validate.txt")
const ansibleLintOutput = readFile("reports/ansible-lint.txt")

const terraformFmtIssues = countTerraformFmtIssues(terraformFmtOutput)
const ansibleLintIssues = countAnsibleLintIssues(ansibleLintOutput)
const checkov = parseCheckovResults("reports/checkov-results.json")

const pipelineChecks = [
  terraformFmtStatus === "passed",
  terraformValidateStatus === "passed",
  ansibleLintStatus === "passed",
  checkov.failed === 0,
]

const passedPipelineChecks = pipelineChecks.filter(Boolean).length
const totalPipelineChecks = pipelineChecks.length
const overallPassRate = ((passedPipelineChecks / totalPipelineChecks) * 100).toFixed(2)

let markdown = `# Pipeline Evaluation Report

This report summarizes the result of the IaC lint and security pipeline.

## Overall Pipeline Summary

| Metric | Value |
|---|---:|
| Pipeline checks passed | ${passedPipelineChecks} / ${totalPipelineChecks} |
| Overall pipeline pass rate | ${overallPassRate}% |

## Job Summary

| Pipeline step | Status | Findings / Issues |
|---|---|---:|
| Terraform fmt | ${terraformFmtStatus} | ${terraformFmtIssues} formatting issue(s) |
| Terraform validate | ${terraformValidateStatus} | ${terraformValidateStatus === "passed" ? 0 : 1} validation issue(s) |
| Ansible lint | ${ansibleLintStatus} | ${ansibleLintIssues} lint issue(s) |
| Checkov security scan | ${checkovStatus} | ${checkov.failed} failed security check(s) |

## Checkov Security Summary

| Metric | Value |
|---|---:|
| Resources analyzed | ${checkov.resources} |
| Passed checks | ${checkov.passed} |
| Failed checks | ${checkov.failed} |
| Skipped checks | ${checkov.skipped} |
| Total checks | ${checkov.total} |
| Checkov pass rate | ${checkov.passRate}% |

## Checkov Scan Scope

| Metric | Value |
|---|---|
| Check types | ${checkov.checkTypes.join(", ") || "not available"} |
| Files with findings | ${checkov.files.length} |

### Checkov Files

\`\`\`text
${checkov.files.join("\n") || "No file paths found in Checkov JSON."}
\`\`\`

## Detailed Outputs

### Terraform fmt

\`\`\`text
${terraformFmtOutput || "No output."}
\`\`\`

### Terraform validate

\`\`\`text
${terraformValidateOutput || "No output."}
\`\`\`

### Ansible lint

\`\`\`text
${ansibleLintOutput || "No output."}
\`\`\`

### Checkov CLI Output

\`\`\`text
${readFile("reports/checkov-cli.txt") || "No output."}
\`\`\`
`

fs.mkdirSync(reportsDir, { recursive: true })
fs.writeFileSync(outputPath, markdown)

console.log(`Generated ${outputPath}`)