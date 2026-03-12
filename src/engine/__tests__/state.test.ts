import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { mkdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  type CharacterState,
  type Config,
  loadCharacter,
  loadConfig,
  saveCharacter,
  saveConfig,
} from "../state.js";

let testDir: string;

beforeEach(() => {
  testDir = join(tmpdir(), `claudemud-test-${Date.now()}`);
  mkdirSync(testDir, { recursive: true });
});

afterEach(() => {
  rmSync(testDir, { recursive: true, force: true });
});

describe("loadConfig", () => {
  test("returns default config when file does not exist", () => {
    const config = loadConfig(testDir);
    expect(config).toEqual({});
  });

  test("reads saved config", () => {
    const cfg: Config = {
      enabled: true,
      originalStatusLine: "/usr/local/bin/mystatus",
    };
    saveConfig(cfg, testDir);
    const loaded = loadConfig(testDir);
    expect(loaded).toEqual(cfg);
  });
});

describe("loadCharacter", () => {
  test("returns default character when file does not exist", () => {
    const char = loadCharacter(testDir);
    expect(char.level).toBe(1);
    expect(char.class).toBe("Apprentice");
    expect(char.hp).toBe(20);
    expect(char.maxHp).toBe(20);
  });

  test("reads saved character", () => {
    const char: CharacterState = {
      level: 5,
      class: "Wizard",
      hp: 15,
      maxHp: 50,
      mana: 30,
      maxMana: 40,
      xp: 1200,
    };
    saveCharacter(char, testDir);
    const loaded = loadCharacter(testDir);
    expect(loaded).toEqual(char);
  });
});
