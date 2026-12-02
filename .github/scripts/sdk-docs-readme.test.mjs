import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import { applyReadme, checkReadmeManifests, planReadme, renderReadme } from "./sdk-readme.mjs";

const commit = "a".repeat(40);

test("README pages point relative links at the released commit and keep code untouched", () => {
  const page = renderReadme({
    name: "dotnet-sdk",
    commit,
    readme: [
      "# Reflag .NET SDK",
      "",
      "See [LICENSE](LICENSE), [examples](./examples/Web/README.md#run) and [docs](https://docs.reflag.com).",
      '![Diagram](docs/flow.png) <img src="docs/logo.svg"> <a href="#install">Install</a>',
      "<!-- x-release-please-start-version -->",
      "```md",
      "[Not a link](LICENSE)",
      "```",
      "<!-- x-release-please-end -->",
    ].join("\n"),
  });
  assert(page.startsWith("---\ndescription: Use Reflag feature flags in .NET applications.\n---\n"));
  assert.match(page, /\(https:\/\/github\.com\/reflagcom\/dotnet-sdk\/blob\/a{40}\/LICENSE\)/);
  assert.match(page, /blob\/a{40}\/examples\/Web\/README\.md#run\)/);
  assert.match(page, /\(https:\/\/docs\.reflag\.com\)/);
  assert.match(page, /raw\.githubusercontent\.com\/reflagcom\/dotnet-sdk\/a{40}\/docs\/flow\.png\)/);
  assert.match(page, /src="https:\/\/raw\.githubusercontent\.com\/reflagcom\/dotnet-sdk\/a{40}\/docs\/logo\.svg"/);
  assert.match(page, /href="#install"/);
  assert.match(page, /```md\n\[Not a link\]\(LICENSE\)\n```/);
  assert(!page.includes("x-release-please"));
  assert.throws(
    () => renderReadme({ name: "dotnet-sdk", commit, readme: "[Up](../other)" }),
    /leaves the repository/,
  );
  assert.throws(() => renderReadme({ name: "go-sdk", commit, readme: "" }), /Unknown README SDK/);
});

test("only a release tag syncs, and hand edits to synced pages fail the check", (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "sdk-readme-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const source = path.join(root, "source");
  const destination = path.join(root, "docs");
  fs.mkdirSync(source);
  const git = (...args) =>
    execFileSync("git", ["-C", source, "-c", "user.name=t", "-c", "user.email=t@t", ...args]);
  git("init", "-q");
  fs.writeFileSync(path.join(source, "README.md"), "# Reflag Python SDK\n");
  fs.writeFileSync(path.join(source, ".release-please-manifest.json"), '{ ".": "0.2.0" }\n');
  git("add", ".");
  git("commit", "-qm", "release");
  assert.throws(() => planReadme({ name: "python-sdk", source }), /not the v0\.2\.0 release tag/);
  git("tag", "v0.2.0");

  fs.writeFileSync(path.join(source, "README.md"), "# Unreleased edit\n");
  fs.writeFileSync(path.join(source, ".release-please-manifest.json"), '{ ".": "9.9.9" }\n');
  const files = planReadme({ name: "python-sdk", source });
  assert.match(files.get("supported-languages/python-sdk.md"), /# Reflag Python SDK/);
  assert(!files.get("supported-languages/python-sdk.md").includes("Unreleased edit"));
  applyReadme(files, destination);
  applyReadme(files, destination, { check: true });
  assert.deepEqual(checkReadmeManifests(destination), ["supported-languages/python-sdk.md"]);
  const manifest = JSON.parse(files.get(".generated/sdk-readmes/python-sdk.json"));
  assert.equal(manifest.version, "0.2.0");
  assert.match(manifest.sourceCommit, /^[a-f\d]{40}$/);

  fs.appendFileSync(path.join(destination, "supported-languages/python-sdk.md"), "Edited.\n");
  assert.throws(() => checkReadmeManifests(destination), /Change the SDK README instead/);
  assert.throws(() => applyReadme(files, destination, { check: true }), /README page drift/);
});
