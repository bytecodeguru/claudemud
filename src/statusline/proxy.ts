import { execFileSync } from "node:child_process";
import { type Config, loadCharacter, loadConfig } from "../engine/state.js";

interface StatusLineInput {
  session_id?: string;
  workspace?: { current_dir?: string };
  model?: { display_name?: string };
  context_window?: { used_percentage?: number };
  cost?: { total_cost_usd?: number };
}

const RST = "\x1b[0m";
const GREEN = "\x1b[32m";
const CYAN = "\x1b[36m";
const YELLOW = "\x1b[33m";
const RED = "\x1b[31m";
const MAGENTA = "\x1b[35m";

function formatBar(current: number, max: number, width: number): string {
  const filled = Math.min(
    width,
    Math.max(0, Math.round((current / max) * width)),
  );
  const empty = width - filled;
  return "\u2588".repeat(filled) + "\u2591".repeat(empty);
}

function hpColor(hp: number, maxHp: number): string {
  const pct = hp / maxHp;
  if (pct <= 0.25) return RED;
  if (pct <= 0.5) return YELLOW;
  return GREEN;
}

function isActiveForSession(
  config: Config,
  sessionId?: string,
  projectPath?: string,
): boolean {
  if (sessionId && config.enabledSessions?.includes(sessionId)) return true;
  if (projectPath && config.enabledProjects?.includes(projectPath)) return true;
  return config.enabled === true;
}

export function formatStatusLine(input: StatusLineInput): string {
  const config = loadConfig();
  const sessionId = input.session_id;
  const projectPath = input.workspace?.current_dir;

  if (!isActiveForSession(config, sessionId, projectPath)) {
    return delegateToOriginal(config, input);
  }

  const char = loadCharacter();
  const hpCol = hpColor(char.hp, char.maxHp);

  const parts = [
    `${MAGENTA}[Lv.${char.level} ${char.class}]${RST}`,
    `${hpCol}HP:${formatBar(char.hp, char.maxHp, 5)}${RST}`,
    `${CYAN}MP:${formatBar(char.mana, char.maxMana, 5)}${RST}`,
    `${YELLOW}XP:${char.xp}${RST}`,
  ];

  return parts.join(" ");
}

function delegateToOriginal(config: Config, input: StatusLineInput): string {
  if (!config.originalStatusLine) {
    return "";
  }
  try {
    const [bin, ...args] = config.originalStatusLine.split(/\s+/);
    const result = execFileSync(bin, args, {
      input: JSON.stringify(input),
      encoding: "utf-8",
      timeout: 5000,
    });
    return result.trim();
  } catch {
    return "";
  }
}
