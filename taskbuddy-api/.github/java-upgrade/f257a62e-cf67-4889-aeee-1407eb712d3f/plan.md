# Java Upgrade Plan

**Session ID**: f257a62e-cf67-4889-aeee-1407eb712d3f  
**Project**: taskbuddy-api  
**Date**: 2026-04-26  
**Branch**: appmod/java-upgrade-f257a62e-cf67-4889-aeee-1407eb712d3f  
**Current commit**: (see git log)

---

## Upgrade Goal

| From | To |
|------|----|
| Java 17 | Java 25 LTS |

## Options

- Run tests before and after the upgrade: true

## Guidelines

*(none specified)*

## Available Tools

| Tool | Detected Version | Path | Status |
|------|-----------------|------|--------|
| JDK 25 | 25.0.2 (Temurin LTS) | C:\Users\hp\AppData\Roaming\Code\User\globalStorage\pleiades.java-extension-pack-jdk\java\25 | ✅ Available |
| JDK 17 | 17 | C:\Program Files\Java\jdk-17 | ✅ Available |
| Maven | 3.9.15 | C:\Users\hp\AppData\Roaming\Code\User\globalStorage\pleiades.java-extension-pack-jdk\maven\latest | ✅ Available (supports Java 25) |

## Technology Stack

| Dependency | Current Version | Compatible with Java 25? | Action |
|------------|----------------|--------------------------|--------|
| Java (runtime target) | 17 | N/A | **Upgrade to 25** |
| Spring Boot | 3.3.4 | ✅ Yes (runs on JDK 25 already) | No change |
| spring-boot-starter-data-mongodb | managed by Boot 3.3.4 | ✅ Yes | No change |
| spring-boot-starter-web | managed by Boot 3.3.4 | ✅ Yes | No change |
| springdoc-openapi-starter-webmvc-ui | 2.6.0 | ✅ Yes | No change |
| spring-boot-starter-test | managed by Boot 3.3.4 | ✅ Yes | No change |
| maven-compiler-plugin | 3.13.0 (via Boot parent) | ✅ Yes | No change |
| maven-surefire-plugin | 3.2.5 (via Boot parent) | ✅ Yes | No change |

## Derived Upgrades

| # | Change | Reason |
|---|--------|--------|
| 1 | `java.version` 17 → 25 | Upgrade compilation target to Java 25 LTS bytecode |

## Key Challenges

| Challenge | Risk | Mitigation |
|-----------|------|------------|
| Java 25 new language features / removed APIs | Low | Code is simple CRUD; verified JDK 25 already active for Maven |
| Spring Boot 3.3.4 + Java 25 bytecode target | Low | Spring Boot 3.3.x supports Java 17+ runtime; compiles cleanly with JDK 25 |

## Upgrade Steps

### Step 1: Setup Environment
- **Action**: Verify JDK 25 and Maven 3.9.15 are available (already confirmed)
- **JDK**: Java 25.0.2 (Temurin)
- **Verify**: `java -version`, `mvn -version`
- **Expected**: No installation needed; environment ready

### Step 2: Setup Baseline
- **Action**: Record current compile + test results
- **Command**: `mvn clean test`
- **Baseline result**: Compile ✅ | Tests: 0 (no test sources) | BUILD SUCCESS

### Step 3: Upgrade Java Version in pom.xml
- **Action**: Change `<java.version>17</java.version>` → `<java.version>25</java.version>` in `pom.xml`
- **JDK**: Java 25
- **Verify**: `mvn clean test`
- **Expected**: Compile ✅ | Tests: 0 | BUILD SUCCESS

### Step 4: Final Validation
- **Action**: Verify all upgrade goals are met; confirm compilation with Java 25 target; run full test suite
- **Command**: `mvn clean test`
- **Success criteria**: java.version = 25, BUILD SUCCESS, test pass rate ≥ baseline (0/0)

## Plan Review

- **Feasibility**: High — JDK 25 already installed and active. Code is straightforward Spring Boot CRUD app with no Java-version-specific APIs.
- **Risk**: Low — No breaking API changes expected for this codebase.
- **Limitations**: None identified.
