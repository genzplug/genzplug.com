Bigo Live Clone - Monorepo

This repository contains a full-stack, multi-platform implementation of a live streaming social platform.

Structure
- apps/ — Mobile and web client apps
- services/ — Backend microservices
- packages/ — Shared libraries
- infra/ — Infrastructure as code (Kubernetes, Helm, Terraform)
- docs/ — Documentation

Getting Started
1. Ensure Node.js 18+ and pnpm are installed.
2. Install dependencies: `pnpm install`
3. Run all services and apps in dev mode: `pnpm dev`

CI/CD
See `.github/workflows/ci.yml` for the monorepo pipeline running build, lint and tests.

Deployment
Kubernetes manifests and Helm charts reside under `infra/`. Terraform for AWS is under `infra/terraform/aws`.

# genzplug.com