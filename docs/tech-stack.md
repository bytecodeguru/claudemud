# ClaudeMUD — Tech Stack

## Panoramica architetturale

ClaudeMUD è un plugin Claude Code composto da due layer:

1. **Game engine** — CLI TypeScript compilata in binario standalone con Bun. Invocata dagli hook, gestisce tutta la logica di gioco (XP, livelli, stato, encounter). Invisibile al contesto di Claude, zero token sprecati.
2. **Flavor layer** — Skill e hook markdown che iniettano il tono narrativo fantasy nelle risposte di Claude. Attivo solo quando il plugin è acceso, costo minimo (~50-100 token di system prompt).

### Perché non MCP

Un MCP server esporrebbe i tool del game engine nel contesto di Claude: definizioni caricate a ogni sessione, token consumati per ogni tool call, processo persistente in background. La CLI da hook evita tutto questo — si avvia, esegue, esce. Zero impatto sul contesto.

## Scelte tecnologiche

### Linguaggio: TypeScript (strict)

- Type safety per la logica di gioco (stats, progressione, stato)
- Leggibile per chi viene da Java/Scala
- Ecosistema ricco per manipolazione JSON e file system

### Runtime e build: Bun

- `bun build --compile` produce un binario standalone (~20-30ms cold start)
- Nessuna dipendenza runtime — il binario è autosufficiente
- Package manager integrato, veloce
- `bun test` integrato, API compatibile con Vitest

### Lint e format: Biome

- All-in-one (lint + format), configurazione minimale
- Veloce (Rust-based)
- Supporto TypeScript nativo

### Test: bun test

- Integrato nel runtime, zero dipendenze aggiuntive
- Unit test per il game engine (pura logica, 100% automatizzabile)
- Hook e integrazione plugin testati manualmente

### Git hooks: pre-commit

- `biome check` + `bun test` prima di ogni commit
- Gestiti tramite `lefthook` (binario Go, zero dipendenze Node)

### CI: nessuna

Progetto personale, non necessaria per ora.

## Plugin structure

```
claudemud/
├── .claude-plugin/
│   └── plugin.json              # Manifest del plugin
├── hooks/
│   └── hooks.json               # Configurazione hook Claude Code
├── skills/                      # Skill markdown (flavor, comandi MUD)
├── agents/                      # Agent markdown (se necessari)
├── scripts/
│   └── statusline.sh            # Status line proxy script
├── src/                         # Sorgente TypeScript
│   ├── cli.ts                   # Entry point CLI
│   ├── engine/                  # Game engine (XP, livelli, stato)
│   └── statusline/              # Logica status line
├── dist/                        # Output compilato (gitignored)
│   └── claudemud                # Binario standalone
├── docs/
│   ├── vision.md
│   └── tech-stack.md
├── AGENTS.md
├── CLAUDE.md -> AGENTS.md
├── GEMINI.md -> AGENTS.md
├── biome.json
├── tsconfig.json
├── lefthook.yml
└── package.json
```

## Persistenza

Stato di gioco e configurazione in `~/.claude/claudemud/`:

```
~/.claude/claudemud/
├── config.json          # Toggle on/off (globale, per progetto, per sessione)
├── character.json       # Stato del personaggio (HP, mana, XP, livello, classe)
├── world.json           # Mappa del mondo (progetti visitati, zone scoperte)
└── achievements.json    # Achievement sbloccati
```

## Status line: architettura proxy

ClaudeMUD non modifica `settings.json` dinamicamente. L'approccio è un proxy permanente:

1. **Setup una tantum**: l'utente configura il path del proprio script status line originale in `~/.claude/claudemud/config.json`
2. `settings.json` punta a `claudemud status-line` (una volta sola)
3. **Quando OFF**: la CLI esegue lo script originale, passandogli stdin
4. **Quando ON**: la CLI mostra le stats RPG

### Toggle granulare

Il toggle supporta tre livelli di attivazione, controllati via `/mudmode`:

- **Per sessione**: `/mudmode on` — attiva solo nella sessione corrente
- **Per progetto**: `/mudmode on --project` — attiva per tutte le sessioni sul progetto
- **Globale**: `/mudmode on --global` — attiva ovunque

La status line controlla nell'ordine: sessione → progetto → globale. Se nessuno matcha, delega allo script originale. Le sessioni scadute vengono pulite automaticamente.

## Convenzioni di sviluppo

- **File corti**: max 300 righe per file, max 50 righe per funzione
- **Moduli focalizzati**: single responsibility, nomi espliciti
- **TDD**: red-green per ogni nuova meccanica di gioco
- **Niente over-engineering**: la complessità cresce solo quando serve
