// Writes more than execFile's default 1 MiB maxBuffer to stdout.
const line = "x".repeat(1023) + "\n";
for (let i = 0; i < 2048; i++) {
	process.stdout.write(line);
}
