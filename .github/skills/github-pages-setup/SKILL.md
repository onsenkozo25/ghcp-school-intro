---
name: github-pages-setup
description: 'Build and publish a static GitHub Pages site. Use when setting up GitHub Pages, choosing between root, docs/, or Actions publishing, enabling Pages for a repository, or configuring a custom domain.'
argument-hint: 'Describe the repository structure and whether you want root, docs/, or Actions publishing for a static site.'
user-invocable: true
disable-model-invocation: false
---

# GitHub Pages Setup

Use this skill when you need to create, configure, or document a GitHub Pages site for a repository.

## What This Skill Produces

- A recommended GitHub Pages publishing strategy for a static site.
- The minimal repository changes needed to publish static files.
- A deployment checklist that covers GitHub settings and verification.
- Optional guidance for custom domains.

## When to Use

- A static site needs to be published with GitHub Pages.
- You need to choose between publishing from the repository root, `docs/`, or GitHub Actions.
- You need a repeatable checklist for enabling Pages in repository settings.
- You need to document static GitHub Pages setup in a README or guide.

## Procedure

1. Inspect the repository structure.
2. Confirm that the site is static.
   - Ensure the repository contains static assets such as `index.html`, CSS, JavaScript, images, or other files that can be served directly.
   - If the site requires preprocessing or generation, switch to a build-based Pages workflow rather than expanding this skill.
3. Choose a publishing source.
   - Use the repository root when the site files already live at the top level and do not conflict with project files.
   - Use `docs/` when the repository contains code or non-site files that should stay separate from the published site.
   - Use GitHub Actions when the site must be built before deployment.
4. Prepare the repository layout.
   - Ensure the publishing source contains the entry file expected by the site, usually `index.html`.
   - Move or add assets so links resolve correctly from the published base path.
5. Configure GitHub Pages in the repository settings.
   - Select the correct branch and folder when publishing from source.
   - If using GitHub Actions, confirm the workflow deploys to Pages.
6. Verify deployment.
   - Confirm the Pages URL is generated.
   - Check that the landing page loads and asset paths resolve.
   - Verify navigation and browser console output for obvious failures.
7. Apply optional features as needed.
   - Configure a custom domain when required.
   - Document the setup steps in the repository if others will maintain the site.

## Decision Notes

- Prefer the simplest source that matches the repository structure.
- Prefer `docs/` over root when the repository is primarily code and the site is a secondary artifact.
- Prefer GitHub Actions when a generator or build step is required.

## Completion Checks

- The repository contains a clear publishing source.
- GitHub Pages settings match the chosen source.
- The generated Pages URL loads successfully.
- Static assets resolve without broken paths.
- The README or setup notes explain how the site is published.

## Official References

- [GitHub Pages references](./references/official-docs.md)

## Example Prompts

- Set up GitHub Pages for this repository using the simplest static configuration.
- Inspect this repo and recommend whether GitHub Pages should publish from root or `docs/`.
- Add GitHub Pages setup instructions to the README for a static site.
- Configure this repository for GitHub Pages with a custom domain.