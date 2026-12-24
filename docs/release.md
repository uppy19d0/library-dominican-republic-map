# Release automation

This package publishes to npm from GitHub Actions when a semver tag is pushed.
The interactive demo is deployed to GitHub Pages from `main`.

## npm trusted publisher setup

Configure Trusted Publishing on npm before relying on the workflow:

- Package: `dominican-republic-map`
- Publisher: GitHub Actions
- Owner / organization: `uppy19d0`
- Repository: `library-dominican-republic-map`
- Workflow file: `publish.yml`
- Environment: leave empty unless the workflow is later changed to use one

The workflow uses OIDC through GitHub Actions, so it does not require a long-lived `NPM_TOKEN` secret. npm generates provenance automatically when the package is published through Trusted Publishing.

After the first OIDC release succeeds, revoke the old npm automation token and remove the `NPM_TOKEN` GitHub secret if present, then verify the new version's provenance attestation on npm.

## Publishing a new version

```bash
npm version patch
git push origin main
git push origin v$(node -p "require('./package.json').version")
```

The workflow checks that the Git tag exactly matches the package version, installs from the lockfile with lifecycle scripts disabled, verifies registry signatures and advisories, checks types, runs tests, builds, previews the npm package, and runs:

```bash
npm publish --access public
```

Use a new version and tag for any retry. Never replace a published version or move a published tag.

## Demo deployment

The live README preview assets are deployed by `.github/workflows/pages.yml`:

- URL: `https://uppy19d0.github.io/library-dominican-republic-map/docs/demo/`
- Mirror URL: `https://raw.githack.com/uppy19d0/library-dominican-republic-map/gh-pages/docs/demo/index.html`
- Trigger: push to `main` or manual `workflow_dispatch`
- Target branch: `gh-pages`
- Artifact content: `docs/` and generated `dist/`

The demo imports `../../dist/element.js` and `../../dist/styles.css`, so the Pages artifact must include `dist/` at the site root.
If the GitHub Pages URL returns 404, enable Pages in repository Settings and select `gh-pages` / root as the source.

## First release without Trusted Publishing

An explicitly selected `bootstrap` workflow-dispatch input can use the temporary `NPM_BOOTSTRAP_TOKEN` Actions secret. Dispatch against the matching version tag; all release checks still run. Delete the secret after the attempt. npm may stage the release and require maintainer 2FA approval; inspect the actual registry version and attestation before announcing publication. Prefer OIDC Trusted Publishing for subsequent releases.
