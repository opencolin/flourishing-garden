// Generates app/lib/version.json from package version + git short-SHA + year.
// Run before build so the footer stamp is honest and view-source survives scrutiny.
import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));

// Static args, no shell — execFile avoids any command-injection surface.
let sha = "local";
try {
  sha = execFileSync("git", ["rev-parse", "--short", "HEAD"], {
    stdio: ["ignore", "pipe", "ignore"],
  })
    .toString()
    .trim();
} catch {
  sha = "local";
}

const out = {
  version: pkg.version,
  sha,
  year: new Date().getFullYear(),
  builtAt: new Date().toISOString(),
};

writeFileSync(
  new URL("../app/lib/version.json", import.meta.url),
  JSON.stringify(out, null, 2) + "\n",
);
console.log("[gen-version]", out);
