const fs = require("node:fs");
const path = require("node:path");
const { version } = require("../package.json");

const directory = path.join(__dirname, "..", "build");
fs.mkdirSync(directory, { recursive: true });
fs.writeFileSync(path.join(directory, "app-version.json"), JSON.stringify({
  appId: "ultimateavailmaker",
  version
}, null, 2) + "\n");
