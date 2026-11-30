#!/usr/bin/env node
/**
 * Publish local export to both calvin (R2) and rex (S3) with the same updateId.
 *
 * Usage:
 *   node infra/ota/publish.mjs \
 *     --dir ./dist/ota-export \
 *     --channel production \
 *     --runtime 55.0.0 \
 *     --platform android \
 *     --promote
 */
import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs, requirePublishArgs } from "./scripts/publishExport.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const args = parseArgs();

try {
	requirePublishArgs(args);
} catch (e) {
	console.error(e.message);
	process.exit(1);
}

const updateId = args["update-id"] || randomUUID();
const forward = [
	"--dir",
	args.dir,
	"--channel",
	args.channel,
	"--runtime",
	args.runtime,
	"--platform",
	args.platform,
	"--update-id",
	updateId,
];
if (args.promote === "true") forward.push("--promote");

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

console.log(`ota publish both: updateId=${updateId}`);
await run(path.join(__dirname, "calvin/publish.mjs"));
await run(path.join(__dirname, "rex/publish.mjs"));
console.log(
	JSON.stringify(
		{
			ok: true,
			updateId,
			origins: ["calvin", "rex"],
			promoted: args.promote === "true",
		},
		null,
		2,
	),
);
