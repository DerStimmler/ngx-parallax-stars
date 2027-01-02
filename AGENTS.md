# ngx-parallax-stars

Angular library that renders parallax star layers. Nx workspace with pnpm.

## Layout

- `libs/ngx-parallax-stars`: the published library. Public API is `src/index.ts`.
- `apps/demo`: demo app, deployed to GitHub Pages on every push to `main`.
- `.github/workflows`: PR checks, demo deployment and npm publishing (on `v*` tags).

## Commands

Use the Node version in `.node-version` and the pnpm version in `package.json` (via Corepack).

```bash
pnpm install
pnpm build --configuration=production
pnpm test
pnpm lint
pnpm exec prettier . --check
```

These are the PR checks. CI also builds the library against Angular 17 to 22. There are no spec files yet, so `pnpm test` passing verifies nothing.

## Conventions

- The library supports Angular `>=17`. Do not use newer APIs without updating `peerDependencies`, the README and the compatibility matrix.
- Keep the README in sync with the component inputs and `StarLayer`.
- `pnpm-workspace.yaml` only allows packages that are at least two days old.
- Use Conventional Commits for commit messages and PR titles.

## CodeRabbit

Configured in `.coderabbit.yaml`. Its review is advisory and does not gate merging.

- After opening a PR or marking it ready, check whether CodeRabbit started a review. If it has not within 5 minutes, comment `@coderabbitai review` once.
- On a rate limit, do not retry right away. Tell the user.
- Later pushes are not reviewed automatically. After fixes, push the whole batch, then request another review with `@coderabbitai review`.
- Verify each finding before changing code. If you reject one, reply to it with the reason.
- Do not call a PR reviewed unless CodeRabbit posted a review. A status check or an acknowledgement comment is not a review.
