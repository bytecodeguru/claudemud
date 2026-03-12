import { formatStatusLine } from "./statusline/proxy.js";

const VERSION = "0.1.0";

function usage(): void {
  console.log(`claudemud v${VERSION}

Usage: claudemud <command>

Commands:
  status-line    Output status line (reads JSON from stdin)
  version        Print version`);
}

async function readStdin(): Promise<string> {
  const chunks: Buffer[] = [];
  for await (const chunk of Bun.stdin.stream()) {
    chunks.push(Buffer.from(chunk));
  }
  return Buffer.concat(chunks).toString("utf-8");
}

async function main(): Promise<void> {
  const command = process.argv[2];

  switch (command) {
    case "status-line": {
      const raw = await readStdin();
      const input = raw.trim() ? JSON.parse(raw) : {};
      const output = formatStatusLine(input);
      if (output) {
        console.log(output);
      }
      break;
    }
    case "version":
      console.log(VERSION);
      break;
    default:
      usage();
      process.exit(command ? 1 : 0);
  }
}

main();
