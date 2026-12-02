// Copies the README of a released non-JavaScript SDK into the docs.
// Each SDK's release workflow runs `sync` against its release tag.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";

export const readmeSDKs = {
  "python-sdk": {
    repository: "reflagcom/python-sdk",
    page: "supported-languages/python-sdk.md",
    description: "Use Reflag feature flags in Python applications.",
  },
  "dotnet-sdk": {
    repository: "reflagcom/dotnet-sdk",
    page: "supported-languages/dotnet-sdk.md",
    description: "Use Reflag feature flags in .NET applications.",
  },
};

const manifestPath = (name) => `.generated/sdk-readmes/${name}.json`;
const hash = (content) => createHash("sha256").update(content).digest("hex");
const git = (source, ...args) =>
  execFileSync("git", ["-C", source, ...args], { encoding: "utf8" }).trim();
const external = (url) => /^(?:[a-z][a-z\d+.-]*:|#|\/\/)/i.test(url);

export function renderReadme({ name, readme, commit }) {
  const sdk = readmeSDKs[name];
  assert(sdk, `Unknown README SDK: ${name}`);
  assert(/^[a-f\d]{40}$/.test(commit), "A full source commit is required");
  // Relative links point into the SDK repository at the released commit.
  const resolve = (url, image) => {
    if (external(url)) return url;
    const target = path.posix.normalize(url.replace(/^\.\//, "").replace(/^\//, ""));
    assert(!target.startsWith(".."), `Link leaves the repository: ${url}`);
    return image
      ? `https://raw.githubusercontent.com/${sdk.repository}/${commit}/${target}`
      : `https://github.com/${sdk.repository}/blob/${commit}/${target}`;
  };
  let body = readme
    .split("\n")
    // Release Please version markers are meaningless outside the repository.
    .filter((line) => !/^\s*<!--\s*x-release-please-[\w-]+\s*-->\s*$/.test(line))
    .join("\n");
  const fences = [];
  body = body.replace(/^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1[ \t]*$/gm, (block) => {
    fences.push(block);
    return `\u0000${fences.length - 1}\u0000`;
  });
  body = body
    .replace(
      /(!?)\[([^\]]*)\]\(([^\s)]+)((?:\s+"[^"]*")?\))/g,
      (_, bang, text, url, close) => `${bang}[${text}](${resolve(url, bang === "!")}${close}`,
    )
    .replace(
      /<img\b([^>]*?)\bsrc=(["'])([^"']+)\2/g,
      (_, before, quote, url) => `<img${before}src=${quote}${resolve(url, true)}${quote}`,
    )
    .replace(
      /<a\b([^>]*?)\bhref=(["'])([^"']+)\2/g,
      (_, before, quote, url) => `<a${before}href=${quote}${resolve(url, false)}${quote}`,
    );
  body = body.replace(/\u0000(\d+)\u0000/g, (_, index) => fences[Number(index)]);
  return `---\ndescription: ${sdk.description}\n---\n\n${body.trim()}\n`;
}

export function planReadme({ name, source }) {
  const sdk = readmeSDKs[name];
  assert(sdk, `Unknown README SDK: ${name}`);
  const commit = git(source, "rev-parse", "HEAD");
  // Read from the commit, not the working tree, so local edits can't pass as released.
  const version = JSON.parse(git(source, "show", "HEAD:.release-please-manifest.json"))["."];
  assert(/^\d+\.\d+\.\d+$/.test(version ?? ""), `Invalid release version: ${version}`);
  // Only released READMEs are published, so the page matches the package users install.
  assert(
    git(source, "tag", "--points-at", "HEAD").split("\n").includes(`v${version}`),
    `Source is not the v${version} release tag`,
  );
  const page = renderReadme({
    name,
    readme: git(source, "show", "HEAD:README.md"),
    commit,
  });
  const manifest = {
    sourceRepository: `https://github.com/${sdk.repository}`,
    sourceCommit: commit,
    version,
    files: { [sdk.page]: hash(page) },
  };
  return new Map([
    [sdk.page, page],
    [manifestPath(name), `${JSON.stringify(manifest, null, 2)}\n`],
  ]);
}

export function applyReadme(files, destination, { check = false } = {}) {
  for (const [file, content] of files) {
    const target = path.join(destination, file);
    if (check) {
      assert(fs.existsSync(target), `Missing README page: ${file}`);
      assert.equal(fs.readFileSync(target, "utf8"), content, `README page drift: ${file}`);
      continue;
    }
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content);
  }
}

// Synced pages must not be edited by hand: the next release would overwrite them.
export function checkReadmeManifests(base) {
  const pages = [];
  for (const [name, sdk] of Object.entries(readmeSDKs)) {
    const file = path.join(base, manifestPath(name));
    if (!fs.existsSync(file)) continue;
    const manifest = JSON.parse(fs.readFileSync(file, "utf8"));
    assert(/^[a-f\d]{40}$/.test(manifest.sourceCommit), `Missing source commit: ${name}`);
    assert.deepEqual(Object.keys(manifest.files), [sdk.page], `Unexpected files: ${name}`);
    assert.equal(
      hash(fs.readFileSync(path.join(base, sdk.page))),
      manifest.files[sdk.page],
      `README page drift: ${sdk.page}. Change the SDK README instead.`,
    );
    pages.push(sdk.page);
  }
  return pages;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      sdk: { type: "string" },
      source: { type: "string" },
      destination: { type: "string", default: "." },
      check: { type: "boolean", default: false },
    },
  });
  const [command] = positionals;
  if (command === "sync") {
    assert(values.sdk, "--sdk is required");
    assert(values.source, "--source is required");
    const files = planReadme({ name: values.sdk, source: values.source });
    applyReadme(files, values.destination, { check: values.check });
    console.log(`${values.check ? "Verified" : "Synced"} ${readmeSDKs[values.sdk].page}.`);
  } else if (command === "check") {
    console.log(`Verified ${checkReadmeManifests(values.destination).length} README pages.`);
  } else {
    throw new Error("Usage: sdk-readme.mjs sync|check [--sdk name --source dir] [--destination dir]");
  }
}
