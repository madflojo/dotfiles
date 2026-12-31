.DEFAULT_GOAL := help

.PHONY: help lint lint-markdown lint-links tests check

help:
	@printf '%s\n' 'npm ci first; Go 1.26+, Node 22.20+, gh skill, and Lychee 0.24.2 required.' \
	  'make lint   Markdown and local links/fragments' \
	  'make tests  Package validation, release fixtures and isolated installs' \
	  'make test-blueprint  Handbook integration tests (Node 26.15.1+, 26.x)'

lint: lint-markdown lint-links

lint-markdown:
	npm run lint:markdown

lint-links:
	npm run lint:links

check:
	npm run check

tests: check
	npm test
	npm run test:install

.PHONY: test-blueprint
test-blueprint:
	@set -eu; tmp=$$(mktemp -d); trap 'rm -rf "$$tmp"' EXIT; \
	mkdir -p "$$tmp/skills" "$$tmp/tests"; \
	cp -R skills/project-blueprint "$$tmp/skills/"; \
	cp tests/handbook.test.mjs "$$tmp/tests/"; \
	cd "$$tmp"; \
	npm ci --prefix skills/project-blueprint/scripts --ignore-scripts --no-audit --no-fund; \
	node --test tests/handbook.test.mjs
