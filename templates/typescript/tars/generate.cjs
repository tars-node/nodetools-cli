const path = require("path");
const { execFileSync } = require("child_process");
const manifest = require.resolve("@tars/nodetools-cli/package.json");
const scripts = path.join(path.dirname(manifest), "scripts");
const windows = process.platform === "win32";
const resolver = windows
    ? ["-NoProfile", "-NonInteractive", "-File", path.join(scripts, "install-tarsc.ps1"), "-Resolve"]
    : [path.join(scripts, "install-tarsc.sh"), "--resolve"];
const tool = execFileSync(windows ? "powershell.exe" : "sh", resolver, {
    encoding: "utf8", stdio: ["ignore", "pipe", "inherit"]
}).trimEnd();
if (!path.isAbsolute(tool)) throw Error("Expected absolute tarsc path");
const args = ["--compat=tars2node"];
args.push("--server", "--ts", "${TARSFILE_NAME}.tars");
execFileSync(tool, args, {
    cwd: path.join(__dirname, "src/protocol"),
    stdio: "inherit"
});
