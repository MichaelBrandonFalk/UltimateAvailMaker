const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const { createHash } = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { version } = require("../package.json");

const repository = "MichaelBrandonFalk/UltimateAvailMaker";
assert.match(version, /^\d+\.\d+\.\d+$/);
const tag = "v" + version.replace(/\.0$/, "");
const prefix = "Ultimate-Avail-Maker-" + version;
const manifestName = "sweet-suite-release.json";
const packages = [
  ["macos", "universal", "zip", "macOS.zip"],
  ["windows", "x64", "exe", "Windows-x64-Setup.exe"],
  ["windows", "x64", "zip", "Windows-x64-Portable.zip"],
  ["linux", "x64", "deb", "Linux-Mint-amd64.deb"],
  ["linux", "x64", "appimage", "Linux-Mint-x86_64.AppImage"]
];

function expectedDownload([os, arch, format, suffix]) {
  const name = prefix + "-" + suffix;
  const url = "https://github.com/" + repository + "/releases/download/" + tag + "/" + name;
  return { name, fields: { version, os, arch, format, url } };
}

function verifyManifest(manifest) {
  assert.equal(manifest.schemaVersion, 1);
  assert.equal(manifest.appId, "ultimateavailmaker");
  assert.equal(manifest.name, "Ultimate Avail Maker");
  assert.equal(manifest.downloads.length, packages.length);
  for (const spec of packages) {
    const { fields } = expectedDownload(spec);
    const matches = manifest.downloads.filter(download => download.url === fields.url);
    assert.equal(matches.length, 1);
    const { sha256 } = matches[0];
    assert.match(sha256, /^[a-f0-9]{64}$/);
    assert.deepEqual(matches[0], { ...fields, sha256 });
  }
}

async function writeManifest(directory) {
  const release = JSON.parse(execFileSync("gh", [
    "release", "view", tag, "--repo", repository, "--json", "isDraft,assets"
  ], { encoding: "utf8" }));
  assert.equal(release.isDraft, false);
  const downloads = await Promise.all(packages.map(async spec => {
    const { name, fields } = expectedDownload(spec);
    const asset = release.assets.find(candidate => candidate.name === name);
    assert.ok(asset && asset.state === "uploaded", "Missing public asset " + name);
    assert.equal(asset.url, fields.url);
    const hash = createHash("sha256");
    for await (const chunk of fs.createReadStream(path.join(directory, name))) hash.update(chunk);
    const sha256 = hash.digest("hex");
    assert.equal(asset.digest, "sha256:" + sha256, "Published digest mismatch for " + name);
    execFileSync("curl", ["--fail", "--silent", "--show-error", "--location", "--head",
      "--proto", "=https", "--proto-redir", "=https", "--retry", "4", "--max-time", "30", fields.url]);
    return { ...fields, sha256 };
  }));
  const manifest = { schemaVersion: 1, appId: "ultimateavailmaker", name: "Ultimate Avail Maker", downloads };
  verifyManifest(manifest);
  fs.writeFileSync(path.join(directory, manifestName), JSON.stringify(manifest, null, 2) + "\n");
}

const [command, directory] = process.argv.slice(2);
if (command === "tag") {
  console.log(tag);
} else if (command === "verify") {
  verifyManifest(JSON.parse(fs.readFileSync(path.join(directory, manifestName), "utf8")));
} else if (command === "write") {
  writeManifest(directory).catch(error => {
    console.error(error);
    process.exitCode = 1;
  });
} else {
  throw new Error("Expected tag, write <directory>, or verify <directory>");
}
