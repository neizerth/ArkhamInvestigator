#!/usr/bin/env node
/**
 * Prune old updates on both calvin and rex.
 *
 *   node infra/ota/prune.mjs --keep 2
 *   node infra/ota/prune.mjs --keep 2 --execute
 */
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "./scripts/publishExport.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const args = parseArgs();

const forward = [];
if (args.keep) forward.push("--keep", String(args.keep));
if (args.execute === "true") forward.push("--execute");

function run(script) {
	return new Promise((resolve, reject) => {
		const child = spawn(process.execPath, [script, ...forward], {
			stdio: "inherit",
			env: process.env,
		});
		child.on("exit", (code) => {
			if (code === 0) resolve();
			else reject(new Error(`${path.basename(script)} failed (exit ${code})`));
		});
	});
}

console.log(
	`ota prune both: keep=${args.keep ?? 2} dryRun=${args.execute !== "true"}`,
);
await run(path.join(__dirname, "calvin/prune.mjs"));
await run(path.join(__dirname, "rex/prune.mjs"));
console.log(JSON.stringify({ ok: true, origins: ["calvin", "rex"] }, null, 2));
