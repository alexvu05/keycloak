# SSO + MFA with Keycloak & Spring Boot

> **A complete Single Sign-On (SSO) and Multi-Factor Authentication (MFA)**  
> **Tech Stack**: Spring Boot 3.5, Keycloak 26, OIDC, TOTP, Thymeleaf

## Demo Video:

[![Demo Video](https://img.youtube.com/vi/kho5_yoSZ4A/0.jpg)](https://www.youtube.com/watch?v=kho5_yoSZ4A)

## Core Features

- **Single Sign-On (SSO)**: Users authenticate once via Keycloak and access all applications without re-login.
- **Multi-Factor Authentication (MFA)**: Supports TOTP via Google Authenticator for improved security.
- **OIDC Authorization Code Flow**: Fully secure login flow with access tokens, refresh tokens, and ID tokens.
- **Role-Based Access Control**: Keycloak realm roles automatically mapped to Spring Security authorities.
- **Centralized Identity Management**: All identities, passwords, MFA and sessions are managed by Keycloak.

# Architecture

## Overview

![img.png](docs/architecture.png)

# Getting Started

## Prerequisites

- [Java 17+](https://openjdk.org)
- [Maven 3.8+](https://maven.apache.org)
- [Docker](https://www.docker.com)
- Google Authenticator: Install on your mobile device

```bash
# Verify installations
java -version
mvn --version
docker --version
```

## 1. Launch Keycloak (Docker)

```bash
docker run -p 8080:8080 \
  -e KEYCLOAK_ADMIN=admin \
  -e KEYCLOAK_ADMIN_PASSWORD=admin \
  quay.io/keycloak/keycloak:26.0.0 start-dev
```

### 1.1. Open http://localhost:8080

### 1.2. Login: admin / admin

### 1.3. Create:

- Realm: develop
- Client: client-demo (Confidential)
  - Redirect URI: http://localhost:8081/login/oauth2/code/keycloak
  - Scopes: openid, profile, email
- User: user1 / user1 (Role: user, enable MFA)

## 2. Configuration

Create/Edit: src/main/resources/application.properties

```properties
spring.application.name=demo
server.port=8081
spring.security.oauth2.client.registration.keycloak.client-id=client-demo
spring.security.oauth2.client.registration.keycloak.client-secret=
spring.security.oauth2.client.registration.keycloak.authorization-grant-type=authorization_code
spring.security.oauth2.client.registration.keycloak.scope=openid,profile,email
spring.security.oauth2.client.provider.keycloak.issuer-uri=http://localhost:8080/realms/develop
spring.security.oauth2.client.provider.keycloak.user-name-attribute=preferred_username
```

> Replace `your-client-secret` with the real secret from _Keycloak → Clients → client-demo → Credentials_.

## 3. Run Client App

```bash
git clone https://github.com/alexvu05/keycloak
cd keycloak/client-demo/demo
mvn spring-boot:run
```

### 3.1. Open http://localhost:8081/login

### 3.2. Click "Login with Keycloak"

### 3.3. Login: user1 / user1

### 3.4. Scan QR with Google Authenticator → Enter TOTP

## Future Work

- [ ] Add Docker Compose for one-click setup (Keycloak + App)
- [ ] Add Postgres for external Keycloak database
- [ ] Add User Registration flow (self-service)
- [ ] Add Password Reset via Email
- [ ] Add Social Login (Google, GitHub, Facebook)
- [ ] Add Authorization Server Events Logging
- [ ] Add Admin Console for viewing user sessions
- [ ] Support for WebAuthn / Passkeys MFA
- [ ] CI/CD pipeline (GitHub Actions)
