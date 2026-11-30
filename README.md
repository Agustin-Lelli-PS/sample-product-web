# Sample Product Web

Local WP3 v0.5 integration demo. This project has its own lockfile and uses npm package snapshots in `vendor/` so it can be cloned and built separately from the shell. Keep those archives with the repository. For a real product, replace both file dependencies with published versions from the internal feed.

## Install and build

Requires Node.js 22 or later. Run from this directory:

```powershell
npm.cmd ci
npm.cmd run typecheck
npm.cmd run build
```

The build writes the federated entry to `dist/remote/remoteEntry.js` and the standalone page to `dist/standalone/index.html`.

## Load the external remote in the portal

1. Stop any existing sample server on port 3001. From this repo, run `npm.cmd run dev`.
2. In a separate terminal in the shell repo, run `npm.cmd ci` if dependencies are missing, then run `npm.cmd run dev --workspace apps/shell`. Start only the shell from that repository.
3. Open http://localhost:3000/products/sample-product/overview. The shell's existing registry fixture points at http://localhost:3001/remoteEntry.js. In DevTools Network, verify that the request for remoteEntry.js uses port 3001.
4. Open Pricing and Document 42, and switch the portal language. To confirm the source of the product, change a label in this repo's `src/ui/messages.ts` and reload the product page. The shell build is independent from that change.

## Run standalone

From this repo, run `npm.cmd run dev:standalone` and open http://localhost:3002. Stop the shell and the federated dev server if you want to check independence. Switch English and German, open Pricing and Document 42, then reload the document URL. The standalone host supplies a simulated session. The sample does not exercise a real identity service or product API.

## Put the folder under Git

```powershell
git init
git add .
git commit -m "Add sample product frontend"
```

Keep `package-lock.json` and the two archives in `vendor/`. The archives are development snapshots of the SDK and provisional contracts from the shell repo.
