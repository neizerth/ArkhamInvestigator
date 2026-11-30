#!/usr/bin/env node
/**
 * Promote (or rollback) on both calvin and rex with the same pointer.
 *
 *   node infra/ota/promote.mjs \
 *     --update-id <uuid> --channel production --runtime 55.0.0 --platform android
 *
 *   node infra/ota/promote.mjs \
 *     --type rollback --channel production --runtime 55.0.0 --platform android
 */
import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
	parseArgs,
	requirePromoteArgs,
} from "./scripts/promotePointer.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const args = parseArgs();

let type;
try {
	type = requirePromoteArgs(args);
} catch (e) {
	console.error(e.message);
	process.exit(1);
}

const updateId =
	args["update-id"] || (type === "rollback" ? randomUUID() : undefined);

const forward = [
	"--channel",
	args.channel,
	"--runtime",
	args.runtime,
	"--platform",
	args.platform,
	"--type",
	type,
	"--update-id",
	updateId,
];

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

console.log(`ota promote both: type=${type} updateId=${updateId}`);
await run(path.join(__dirname, "calvin/promote.mjs"));
await run(path.join(__dirname, "rex/promote.mjs"));
console.log(
	JSON.stringify(
		{ ok: true, origins: ["calvin", "rex"], type, updateId },
		null,
		2,
	),
);
