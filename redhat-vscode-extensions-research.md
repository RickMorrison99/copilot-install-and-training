# VS Code Extensions for Red Hat Container Image Ecosystem

## Research Summary for Enterprise Developer Training

This document provides structured recommendations for VS Code extensions supporting Red Hat container images, UBI (Universal Base Images), JBoss/WildFly/EAP, and OpenShift development.

---

## 🏆 Extension Tiers

| Badge | Meaning |
|-------|---------|
| 🔴 **ESSENTIAL** | Must-have for enterprise Red Hat/Java/OpenShift development |
| 🟡 **RECOMMENDED** | Significantly improves productivity |
| 🟢 **SPECIALIZED** | Use case specific |

---

## 1. Container & Containerfile Development

### 🔴 `ms-azuretools.vscode-containers` — Container Tools
**Publisher:** Microsoft  
**Badge:** ESSENTIAL

**Description:** The replacement for the Docker extension. Provides comprehensive container management, Dockerfile/Containerfile editing, and registry support.

**Key Features:**
- Dockerfile/Containerfile IntelliSense and syntax highlighting
- **Podman support** (critical for RHEL/OpenShift workflows)
- Container Explorer for images, containers, volumes, networks
- **Supports custom registries** including quay.io and registry.redhat.io
- Docker Compose support with completions and hover
- Debug Node.js, Python, and .NET inside containers

**Quay.io Support:** ✅ YES
- Configure custom registries in the Container Explorer
- Push/pull images to/from quay.io and registry.redhat.io

**Config Tip:**
```json
{
  "containers.containerClient": "podman",
  "containers.registries": [
    { "url": "https://quay.io" },
    { "url": "https://registry.redhat.io" }
  ]
}
```

---

### 🟡 `docker.docker` — Docker DX (Developer Experience)
**Publisher:** Docker Inc.  
**Badge:** RECOMMENDED

**Description:** Official Docker language server providing advanced Dockerfile editing, build warnings from BuildKit, and vulnerability scanning.

**Key Features:**
- **BuildKit/Buildx linting** with build warnings and best practices
- Dockerfile debugging (step through builds!)
- Compose file editing with contextual completion
- Docker Bake (HCL) support
- **Image vulnerability scanning** (experimental) - flags CVEs inline

**Note:** Works alongside Container Tools. Use Docker DX for enhanced editing, Container Tools for management.

---

## 2. JBoss / WildFly / EAP Development

### 🔴 `redhat.vscode-server-connector` — Server Connector for Red Hat Runtimes
**Publisher:** Red Hat  
**Badge:** ESSENTIAL for JBoss/EAP developers

**Description:** Provides management of Red Hat servers (WildFly, JBoss EAP) directly from VS Code.

**Supported Servers:**
- WildFly 8 through 33
- Red Hat JBoss EAP 4.3 through 8.0

**Key Features:**
- Start/Stop/Restart servers
- **Hot deployment** (auto-publish with configurable inactivity limit)
- **Debug mode** with auto-attach
- Deploy WAR/EAR files directly
- Edit server configuration (JSON representation)
- Download runtimes directly from IDE
- Custom VM/program arguments override

**Config Tips:**
```json
{
  "rsp-ui.rsp.java.home": "/path/to/jdk-17",
  "rsp-ui.enableStartServerOnActivation": ["jboss.eap"],
  "rsp-ui.enableAsyncPublish": true
}
```

**Server-specific parameters (Edit Server):**
```json
{
  "jboss.server.host": "0.0.0.0",
  "jboss.server.port": "8080",
  "wildfly.server.config.file": "standalone-full.xml",
  "server.autopublish.enabled": true,
  "server.autopublish.inactivity.limit": 1
}
```

**Remote Debug:**
```json
{
  "args.override.boolean": true,
  "args.vm.override.string": "-agentlib:jdwp=transport=dt_socket,server=y,suspend=n,address=8787"
}
```

---

### 🔴 `redhat.vscode-rsp-ui` — Runtime Server Protocol UI
**Publisher:** Red Hat  
**Badge:** ESSENTIAL (auto-installed with server-connector)

**Description:** Provides the unified UI framework for Runtime Server Protocol implementations. Required by both the Red Hat and Community server connectors.

**Commands Available:**
- Add Server Location
- Start/Stop/Restart/Debug
- Publish (Full/Incremental)
- Add/Remove Deployments
- Server Actions (framework-contributed actions)
- Run on Server / Debug on Server (from file explorer)

---

### 🟢 `redhat.vscode-community-server-connector` — Community Server Connector
**Publisher:** Red Hat  
**Badge:** SPECIALIZED (for non-Red Hat servers)

**Description:** RSP-based connector for community/non-Red Hat servers.

**Supported Servers:**
- Apache Tomcat 5.5 - 9.0
- Apache Karaf 4.8
- Apache Felix 3.2 - 6.0
- Jetty 9.x
- GlassFish 5.x
- WebSphere Liberty 21.x

---

## 3. Core Red Hat Java Extensions

### 🔴 `redhat.java` — Language Support for Java
**Publisher:** Red Hat  
**Badge:** ESSENTIAL

**Description:** Full Java language server based on Eclipse JDT. The foundation for all Java development in VS Code.

**Key Features:**
- Code navigation, completion, refactoring
- Maven and Gradle project support
- Built-in Lombok support
- Embedded JRE (no Java installation required for extension)
- Debugger integration

**Config Tips:**
```json
{
  "java.configuration.runtimes": [
    {
      "name": "JavaSE-17",
      "path": "/usr/lib/jvm/java-17-openjdk",
      "default": true
    },
    {
      "name": "JavaSE-21",
      "path": "/usr/lib/jvm/java-21-openjdk"
    }
  ],
  "java.import.maven.enabled": true,
  "java.import.gradle.enabled": true
}
```

---

### 🔴 `redhat.vscode-xml` — XML Language Support
**Publisher:** Red Hat  
**Badge:** ESSENTIAL

**Description:** XML language server (LemMinX) providing validation, completion, and formatting. Critical for Maven pom.xml, JBoss/WildFly configuration, and enterprise XML files.

**Key Features:**
- **No Java required!** (uses native binary)
- XSD/DTD validation and completion
- XSL/XInclude support
- XML catalog support
- Format on save
- Document outline

**Use Cases:**
- Maven `pom.xml` editing
- JBoss/WildFly `standalone.xml`, `domain.xml`
- persistence.xml, web.xml
- Any XML-based configuration

**Config Tips:**
```json
{
  "xml.validation.enabled": true,
  "xml.format.enabled": true,
  "xml.catalogs": [
    "/path/to/catalog.xml"
  ]
}
```

---

### 🔴 `redhat.vscode-yaml` — YAML Language Support
**Publisher:** Red Hat  
**Badge:** ESSENTIAL

**Description:** YAML language server with JSON Schema validation. Built-in Kubernetes syntax support.

**Key Features:**
- YAML validation
- **Built-in Kubernetes schema** support
- JSON Schema Store integration
- Custom schema associations
- Format on save

**Config Tips:**
```json
{
  "yaml.schemas": {
    "https://json.schemastore.org/github-workflow.json": ".github/workflows/*.yml",
    "kubernetes": ["k8s/**/*.yaml", "openshift/**/*.yaml"]
  },
  "yaml.schemaStore.enable": true
}
```

---

## 4. OpenShift & Kubernetes

### 🔴 `redhat.vscode-openshift-connector` — OpenShift Toolkit
**Publisher:** Red Hat  
**Badge:** ESSENTIAL for OpenShift developers

**Description:** End-to-end developer experience for OpenShift and Kubernetes. Build, deploy, and debug container applications.

**Key Features:**
- **Component-based development** (odo integration)
- Devfile support for development environments
- **Developer Sandbox** provisioning (free OpenShift cluster!)
- OpenShift Local (CRC) integration
- Helm chart browsing and installation
- Knative/Serverless functions support
- Live debugging on cluster

**Views:**
1. Application Explorer - cluster resources
2. Components View - local component management
3. Devfile Registries - browse devfile stacks
4. Serverless Functions - Knative function management
5. Debug Sessions - active debug sessions

**Config Tips:**
```json
{
  "openshiftConnector.crcBinaryLocation": "/usr/local/bin/crc",
  "openshiftConnector.showChannelOnOutput": true
}
```

---

### 🟡 `redhat.vscode-tekton-pipelines` — Tekton Pipelines
**Publisher:** Red Hat  
**Badge:** RECOMMENDED for CI/CD

**Description:** Manage Tekton pipelines, tasks, and runs directly from VS Code.

**Key Features:**
- Pipeline/Task resource management
- TektonHub integration (install tasks from hub)
- Pipeline wizard with workspace/PVC creation
- PipelineRun logs in editor
- **Pipeline/PipelineRun diagram preview**
- Tekton variable code completion

**Requirements:**
- Tekton CLI (`tkn`)
- Tekton Pipelines 0.11+ on cluster
- v1beta1 API (v1alpha1 deprecated)

---

## 5. MicroProfile & Quarkus

### 🔴 `redhat.vscode-quarkus` — Quarkus Tools
**Publisher:** Red Hat  
**Badge:** ESSENTIAL for Quarkus developers

**Description:** Full Quarkus development support including MicroProfile features and Qute templating.

**Key Features:**
- Generate Quarkus projects (code.quarkus.io integration)
- Add extensions to existing projects
- **Debug with hot reload** (quarkus:dev)
- application.properties completion and validation
- Qute template support
- Code snippets for tests, datasources

**Commands:**
- `Quarkus: Generate a Quarkus project`
- `Quarkus: Add extensions to current project`
- `Quarkus: Debug current Quarkus project`
- `Quarkus: Build executable` (native build with GraalVM)

---

### 🟡 `redhat.vscode-microprofile` — Tools for MicroProfile
**Publisher:** Red Hat  
**Badge:** RECOMMENDED

**Description:** MicroProfile development support via LSP4MP. Works with any MicroProfile implementation.

**Key Features:**
- microprofile-config.properties support
- MicroProfile annotations validation
- REST endpoint code lens
- Code completion for MP specifications

---

## 6. Security & Dependencies

### 🔴 `redhat.fabric8-analytics` — Red Hat Dependency Analytics
**Publisher:** Red Hat  
**Badge:** ESSENTIAL for security

**Description:** Software supply chain security scanning. Identifies vulnerabilities in dependencies.

**Supported Ecosystems:**
- Maven (pom.xml)
- NPM/PNPM/Yarn (package.json)
- Golang (go.mod)
- Python (requirements.txt)
- Gradle (build.gradle)

**Key Features:**
- Inline vulnerability warnings (red wavy underline)
- Detailed vulnerability reports
- CVE information with severity
- Remediation suggestions

**Config Tips:**
```json
{
  "redHatDependencyAnalytics.mvn.executable.path": "/usr/bin/mvn",
  "redHatDependencyAnalytics.reportFilePath": "./dependency-report.html"
}
```

---

## 7. Integration & Automation

### 🟡 `redhat.ansible` — Ansible
**Publisher:** Red Hat  
**Badge:** RECOMMENDED for automation

**Description:** Full Ansible development environment with Lightspeed AI integration.

**Key Features:**
- Syntax highlighting and linting
- ansible-lint integration
- **Ansible Lightspeed** AI code suggestions
- Execution environment support
- Dev container generation
- Collection/Role scaffolding

---

### 🟢 `redhat.vscode-debug-adapter-apache-camel` — Debug Adapter for Camel
**Publisher:** Red Hat  
**Badge:** SPECIALIZED

**Description:** Debug Camel routes with breakpoints, variable inspection.

**Key Features:**
- Attach to running Camel routes (Java, YAML, XML)
- JMX-based debugging
- JBang integration for quick start
- Conditional breakpoints with Simple language

---

## 8. Utility Extensions

### 🟢 `redhat.vscode-commons` — Red Hat Commons
**Publisher:** Red Hat  
**Badge:** Auto-installed dependency

**Description:** Shared services for Red Hat extensions (telemetry, authentication).

**Telemetry Control:**
```json
{
  "redhat.telemetry.enabled": false
}
```

---

## Complete Extension Pack for Enterprise Java + OpenShift

### Essential (Install First)
```
redhat.java
redhat.vscode-xml
redhat.vscode-yaml
ms-azuretools.vscode-containers
redhat.vscode-openshift-connector
redhat.fabric8-analytics
```

### JBoss/WildFly/EAP Stack
```
redhat.vscode-server-connector
redhat.vscode-rsp-ui
```

### Quarkus/MicroProfile Stack
```
redhat.vscode-quarkus
redhat.vscode-microprofile
```

### CI/CD & Automation
```
redhat.vscode-tekton-pipelines
redhat.ansible
```

### Enhanced Dockerfile/Containerfile
```
docker.docker
```

---

## Registry Configuration Summary

### Quay.io with Container Tools
```json
{
  "containers.registries": [
    {
      "url": "https://quay.io",
      "label": "Quay.io"
    }
  ]
}
```

### Red Hat Registry (registry.redhat.io)
Requires authentication. Configure via:
```bash
podman login registry.redhat.io
# or
docker login registry.redhat.io
```
Container Tools will use the stored credentials.

---

## FAQ: Specific Questions Answered

### Q: Is there a `redhat.vscode-habitusinfo` or similar for Containerfile?
**A:** No. There is no Red Hat extension specifically for Containerfile authoring. Use:
1. `ms-azuretools.vscode-containers` — Basic Containerfile support + Podman
2. `docker.docker` — Advanced Dockerfile editing with BuildKit integration

Both work with `Containerfile` (Podman's naming) as well as `Dockerfile`.

### Q: Does Container Tools support quay.io?
**A:** Yes! Container Tools supports any OCI-compliant registry including quay.io, registry.redhat.io, Docker Hub, Azure Container Registry, etc.

### Q: What's the full redhat.* catalog?
**A:** Major extensions from Red Hat:
- `redhat.java` — Java language support
- `redhat.vscode-xml` — XML support
- `redhat.vscode-yaml` — YAML support
- `redhat.vscode-quarkus` — Quarkus
- `redhat.vscode-microprofile` — MicroProfile
- `redhat.vscode-openshift-connector` — OpenShift
- `redhat.vscode-server-connector` — JBoss/WildFly/EAP
- `redhat.vscode-community-server-connector` — Tomcat/Karaf/etc
- `redhat.vscode-rsp-ui` — RSP framework
- `redhat.vscode-tekton-pipelines` — Tekton CI/CD
- `redhat.ansible` — Ansible
- `redhat.fabric8-analytics` — Dependency Analytics
- `redhat.vscode-debug-adapter-apache-camel` — Camel debugging
- `redhat.vscode-commons` — Shared services

### Q: Best extensions for JBoss EAP hot deployment & remote debug?
**A:** `redhat.vscode-server-connector` + `redhat.vscode-rsp-ui`
- Enable `server.autopublish.enabled` for hot deployment
- Use Debug command for auto-attaching debugger
- Configure `args.vm.override.string` for remote debug ports

---

## Version Information
*Research conducted: 2025*
*Extensions verified against VS Code Marketplace*
