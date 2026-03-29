# Enterprise Security Tools - VS Code Extensions Research
## For Rogers Communications Developer Training Site

---

## Qualys

### VS Code Extensions
**Status: ❌ NO OFFICIAL OR COMMUNITY VS CODE EXTENSIONS**

There are no official Qualys VS Code extensions for:
- Qualys Container Security
- Qualys VMDR (Vulnerability Management, Detection and Response)
- Qualys WAS (Web Application Scanning)

### IDE Integrations Available
Qualys provides CI/CD integrations rather than IDE plugins:
- **Jenkins Plugin**: Qualys Vulnerability Analysis Plugin for Jenkins
- **Bamboo Plugin**: Available for CI/CD pipeline integration
- **REST APIs**: Comprehensive API support for custom integrations

### Developer Workflow Recommendations
Since Qualys lacks IDE presence, developers should:

1. **Consume findings via ticketing integration**: Qualys can export findings to Jira/ServiceNow
2. **Use Qualys dashboards during security reviews**: Not real-time IDE feedback
3. **Integrate in CI/CD pipeline**: Block deployments based on vulnerability thresholds
4. **Consider complementary IDE tools**: Use Snyk or Trivy for real-time scanning, sync to Qualys for enterprise reporting

### Badge Level
| Badge | Recommendation |
|-------|----------------|
| N/A | **No VS Code extension - Cannot badge** |

---

## Kenna Security (Cisco Vulnerability Management)

### VS Code Extensions
**Status: ❌ NO VS CODE EXTENSIONS (by design)**

Kenna Security is a **risk prioritization platform**, not a code scanning tool. It aggregates vulnerability data from multiple scanners (including Qualys, Snyk, etc.) and provides risk scoring.

### How Developers Use Kenna
Kenna is typically consumed by security teams, not individual developers:
1. **Risk dashboards**: Security teams prioritize which vulns to fix first
2. **Ticketing integration**: Kenna creates/assigns tickets to developers via Jira integration
3. **API access**: Developers can query Kenna's API to get risk scores for their assets

### API/Webhook Integrations
Kenna provides a REST API for:
- Asset risk scores
- Vulnerability data export
- Connector management
- Custom integrations

**Potential VS Code workflow** (custom):
- Build a custom extension that queries Kenna API for risk scores
- Display risk context when working on affected codebases
- This would require custom development; no off-the-shelf solution exists

### Badge Level
| Badge | Recommendation |
|-------|----------------|
| N/A | **Platform tool - Not applicable for VS Code badging** |

---

## Prisma Cloud (Palo Alto Networks) / Checkov

### The Rebranding Story
- **Original**: `Bridgecrew.checkov` - now **ARCHIVED**
- **Current**: "Prisma Cloud" VS Code extension (moved to internal Palo Alto repo)

### Current Extension
**Extension ID**: Search for "Prisma Cloud" in VS Code Marketplace

The extension development moved to an internal Palo Alto Networks repository. Issues are tracked at: https://github.com/bridgecrewio/prisma-cloud-ide-issues

### What It Scans
Comprehensive IaC and application security scanning:

| Category | Frameworks/Files |
|----------|-----------------|
| **IaC Misconfigurations** | Terraform, CloudFormation, Kubernetes, Helm, ARM, Bicep, Serverless |
| **SCA Vulnerabilities** | Open-source dependencies in package manifests |
| **Secrets Detection** | Credentials, API keys, tokens embedded in code |
| **License Compliance** | Software licensing violations |
| **Terraform Plan** | Post-plan security analysis |
| **Docker** | Dockerfile security best practices |

### Connecting to Prisma Cloud Account

**settings.json configuration:**
```json
{
  "prismaCloud.accessKey": "<your-access-key-id>",
  "prismaCloud.secretKey": "<your-secret-key>",
  "prismaCloud.prismaURL": "https://api.prismacloud.io",
  "prismaCloud.useEnforcementRules": true,
  "prismaCloud.checkovVersion": "latest",
  "prismaCloud.specificFrameworks": "terraform kubernetes secrets",
  "prismaCloud.externalChecksDir": "/path/to/custom-checks",
  "prismaCloud.suppressErrorPopups": false,
  "prismaCloud.skipSSLVerification": false,
  "prismaCloud.caCertificate": "/path/to/ca-bundle.pem"
}
```

**API URL by region:**
| Region | API URL |
|--------|---------|
| US-1 | `https://api.prismacloud.io` |
| US-2 | `https://api2.prismacloud.io` |
| US-3 | `https://api3.prismacloud.io` |
| EU | `https://api.eu.prismacloud.io` |
| Gov | `https://api.gov.prismacloud.io` |

**To get Access Keys:**
1. In Prisma Cloud → Settings → Access Control → Add → Access Key
2. Copy both Access Key ID and Secret Key
3. Configure in extension settings

### Separate Official Extension?
**No** - The Prisma Cloud extension IS the official extension. Checkov is the underlying open-source scanner that Prisma Cloud wraps and extends. There is no separate "Prisma Cloud" extension beyond the Checkov-based one.

### Badge Level for IaC-Heavy Teams
| Badge | Recommendation |
|-------|----------------|
| ⭐⭐⭐ **ESSENTIAL** | Required for teams using Terraform, K8s, CloudFormation |

**Rationale**: 
- 1000+ built-in policies
- Real-time feedback during development
- Inline fix suggestions
- Direct integration with enterprise Prisma Cloud policies
- Variable evaluation in Terraform

---

## Snyk Security

### Extension Details
| Field | Value |
|-------|-------|
| **Extension ID** | `snyk-security.snyk-vulnerability-scanner` |
| **Publisher** | Snyk |
| **License** | Freemium (free tier available) |

### What It Scans

| Scan Type | Description |
|-----------|-------------|
| **Open Source Security** | Vulnerabilities in direct and transitive dependencies |
| **Code Security** | SAST - security vulnerabilities in custom code |
| **IaC Security** | Terraform, Kubernetes, CloudFormation, ARM templates |
| **Container Security** | Docker image vulnerabilities |

### Key Features
- In-line issue highlighting with severity levels
- Automated fix suggestions for dependency vulnerabilities
- Works with Cursor, Windsurf, Eclipse Theia (VSCode-based IDEs)
- Integration with Snyk platform for enterprise policy management
- "Secure at Inception" - integrates with AI coding assistants

### Configuration
```json
{
  "snyk.token": "<your-snyk-api-token>",
  "snyk.severity.filter": ["critical", "high", "medium"],
  "snyk.features.openSourceSecurity": true,
  "snyk.features.codeSecurity": true,
  "snyk.features.iacSecurity": true
}
```

### Badge Level
| Badge | Recommendation |
|-------|----------------|
| ⭐⭐⭐ **ESSENTIAL** | Excellent alternative where Qualys/Kenna lack IDE presence |

### Comparison to Enterprise Tools
- **Fills gap left by Qualys**: Real-time vulnerability scanning in IDE
- **Complements Kenna**: Can feed findings to Kenna for risk prioritization
- **Alternative to Prisma Cloud**: Similar capabilities; choose based on enterprise licensing

---

## Aqua Trivy

### Extension Details
| Field | Value |
|-------|-------|
| **Extension ID** | `aquasecurityofficial.trivy-vulnerability-scanner` |
| **Publisher** | Aqua Security |
| **License** | Open Source (Apache 2.0) |

### What It Scans
| Category | Supported |
|----------|-----------|
| Container Images | ✅ |
| Filesystem | ✅ |
| Git Repositories | ✅ |
| Kubernetes | ✅ |
| IaC (Terraform, CloudFormation, etc.) | ✅ |
| Secrets | ✅ |
| Misconfigurations | ✅ |
| SBOM Generation | ✅ |

### Key Features
- Tree view explorer for findings
- CodeLens integration (inline vulnerability info)
- Problems panel integration
- Aqua Platform integration for enterprise policies
- **MCP Server support** - Can be used with AI coding assistants

### Configuration
Supports multiple configuration methods:
- VS Code settings
- JSON configuration files
- `trivy.yaml` configuration file
- `.trivyignore` for exclusions

### Badge Level
| Badge | Recommendation |
|-------|----------------|
| ⭐⭐ **RECOMMENDED** | Great for container-heavy teams; open-source alternative |

### When to Use Trivy vs Others
- **Choose Trivy**: Container-focused teams, cost-conscious, open-source preference
- **Choose Snyk**: Need enterprise support, dependency fix suggestions
- **Choose Prisma Cloud**: Already using Palo Alto ecosystem, need centralized policy management

---

## Other Notable Security Extensions

### Microsoft Security DevOps
| Field | Value |
|-------|-------|
| **Extension ID** | `ms-securitydevops.microsoft-security-devops-azuredevops` |
| **Use Case** | Azure DevOps integration, GitHub Advanced Security |

### SonarLint
| Field | Value |
|-------|-------|
| **Extension ID** | `sonarsource.sonarlint-vscode` |
| **Use Case** | Code quality + security (SAST) |
| **Note** | Excellent for code quality; less focused on IaC/containers |

### GitLab Workflow
| Field | Value |
|-------|-------|
| **Extension ID** | `gitlab.gitlab-workflow` |
| **Use Case** | View GitLab SAST/DAST findings in VS Code |

### Semgrep
| Field | Value |
|-------|-------|
| **Extension ID** | `semgrep.semgrep` |
| **Use Case** | Custom rule-based SAST scanning |

---

## Recommended Stack for Rogers

Given Qualys and Kenna lack IDE presence, here's a recommended approach:

### Tier 1: Required for All Developers
| Tool | Extension ID | Purpose |
|------|--------------|---------|
| **Prisma Cloud** | (Search "Prisma Cloud") | IaC security, SCA, secrets |
| **Snyk** | `snyk-security.snyk-vulnerability-scanner` | Dependency vulnerabilities, code security |

### Tier 2: Role-Based
| Role | Tool | Extension ID |
|------|------|--------------|
| Container/K8s Developers | Trivy | `aquasecurityofficial.trivy-vulnerability-scanner` |
| All Developers | SonarLint | `sonarsource.sonarlint-vscode` |

### Enterprise Integration Pattern
```
Developer IDE                    Enterprise Platforms
┌─────────────────────┐         ┌─────────────────────┐
│ Prisma Cloud Ext.   │ ──────► │ Prisma Cloud        │
│ Snyk Extension      │ ──────► │ Snyk Platform       │
│ Trivy Extension     │ ──────► │ Aqua Platform       │
└─────────────────────┘         └─────────────────────┘
                                        │
                                        ▼
                                ┌─────────────────────┐
                                │ Kenna/Cisco VM      │
                                │ (Risk Aggregation)  │
                                └─────────────────────┘
                                        │
                                        ▼
                                ┌─────────────────────┐
                                │ Qualys              │
                                │ (Infrastructure)    │
                                └─────────────────────┘
```

### Summary Table

| Tool | Extension Available | Badge Level | Best For |
|------|-------------------|-------------|----------|
| Qualys | ❌ None | N/A | Infrastructure scanning (not IDE) |
| Kenna/Cisco VM | ❌ None (by design) | N/A | Risk aggregation (not IDE) |
| Prisma Cloud | ✅ Yes | ⭐⭐⭐ Essential | IaC-heavy teams |
| Snyk | ✅ Yes | ⭐⭐⭐ Essential | All developers |
| Trivy | ✅ Yes | ⭐⭐ Recommended | Container teams |
| SonarLint | ✅ Yes | ⭐⭐ Recommended | Code quality |

---

*Research completed: January 2025*
