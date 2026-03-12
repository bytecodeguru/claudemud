import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const STATE_DIR = join(homedir(), ".claude", "claudemud");

export interface CharacterState {
  level: number;
  class: string;
  hp: number;
  maxHp: number;
  mana: number;
  maxMana: number;
  xp: number;
}

export interface Config {
  enabled?: boolean;
  enabledProjects?: string[];
  enabledSessions?: string[];
  originalStatusLine?: string;
}

const DEFAULT_CHARACTER: CharacterState = {
  level: 1,
  class: "Apprentice",
  hp: 20,
  maxHp: 20,
  mana: 10,
  maxMana: 10,
  xp: 0,
};

const DEFAULT_CONFIG: Config = {};

function ensureDir(dir: string): void {
  mkdirSync(dir, { recursive: true });
}

function readJson<T>(path: string, fallback: T): T {
  try {
    const raw = readFileSync(path, "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(path: string, data: T): void {
  writeFileSync(path, `${JSON.stringify(data, null, 2)}\n`, "utf-8");
}

export function stateDir(): string {
  return STATE_DIR;
}

export function loadConfig(dir?: string): Config {
  const base = dir ?? STATE_DIR;
  return readJson(join(base, "config.json"), DEFAULT_CONFIG);
}

export function saveConfig(config: Config, dir?: string): void {
  const base = dir ?? STATE_DIR;
  ensureDir(base);
  writeJson(join(base, "config.json"), config);
}

export function loadCharacter(dir?: string): CharacterState {
  const base = dir ?? STATE_DIR;
  return readJson(join(base, "character.json"), DEFAULT_CHARACTER);
}

export function saveCharacter(character: CharacterState, dir?: string): void {
  const base = dir ?? STATE_DIR;
  ensureDir(base);
  writeJson(join(base, "character.json"), character);
}

export function isActive(
  sessionId?: string,
  projectPath?: string,
  dir?: string,
): boolean {
  const config = loadConfig(dir);

  if (sessionId && config.enabledSessions?.includes(sessionId)) {
    return true;
  }

  if (projectPath && config.enabledProjects?.includes(projectPath)) {
    return true;
  }

  return config.enabled === true;
}
