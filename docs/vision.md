# ClaudeMUD — Vision

## Problem

Lavorare al terminale con Claude Code è sorprendentemente simile a giocare un MUD testuale: esplori un mondo (il codebase), lanci comandi, ricevi risposte narrative. Ma l'esperienza resta quella di un tool professionale — funzionale, efficiente, neutro.

Per chi ha vissuto l'era dei MUD (in particolare la famiglia DikuMUD → Merc → ROM), manca quel senso di avventura e scoperta che rendeva ogni sessione memorabile. Non si tratta di produttività — si tratta di divertirsi mentre si lavora.

## Vision

ClaudeMUD è un plugin per Claude Code che sovrappone un'esperienza MUD fantasy con meccaniche GDR alle normali sessioni di lavoro. Il codebase diventa un dungeon, le operazioni diventano incantesimi, i bug diventano mostri, e il developer è un avventuriero che cresce sessione dopo sessione.

L'obiettivo non è migliorare la produttività, ma aggiungere un layer di gioco che faccia sorridere senza intralciare il lavoro. Se rallenta, ha fallito.

## Target User

Giuseppe. Progetto personale, one-man audience. Potenzialmente mostrabile a colleghi per una risata, ma non pensato per distribuzione o onboarding di altri utenti.

## Design Principles

1. **Zero friction** — Il layer di gioco non deve mai rallentare o bloccare un'operazione reale. Mai un prompt in più, mai un'attesa in più.
2. **Overlay attivabile** — Accendibile e spegnibile per sessione, per progetto, o globalmente. Quando è spento, Claude Code si comporta normalmente.
3. **Incrementale** — Il progetto cresce per fasi, ognuna auto-contenuta e utilizzabile. Non serve completare tutto per divertirsi.
4. **Fedele al mood** — L'ispirazione è la famiglia ROM/DikuMUD. Il tono è fantasy classico, serio, immersivo — non parodia né ironia forzata. Il paragone coding/fantasy è già intrinsecamente divertente; non serve calcarne la mano.
5. **Allineamento reale** — Ogni meccanica di gioco deve corrispondere a qualcosa che esiste già nel mondo reale del developer. Se bisogna inventare un vincolo artificiale, probabilmente non serve. Le conseguenze di gioco stimolano il role play ma non bloccano mai il lavoro. Esempi di allineamento naturale:
   - Mana ↔ token della subscription (finiscono insieme, il riposo in-game coincide col riposo reale)
   - HP ↔ errori/fallimenti (build failure, test rossi = danno subìto)
   - XP ↔ lavoro completato (commit, PR merged, issue chiuse — risultati, non tempo speso)
   - Riposo ↔ pause reali (inattività = rigenerazione)
   - Veleno/debuff ↔ code smell (lint warning, TODO accumulati, dipendenze outdated)

## Evoluzione

Il progetto cresce per iterazioni incrementali, non per fasi rigide. Flavor e meccaniche si sviluppano in parallelo, informandosi a vicenda. Ogni iterazione deve essere auto-contenuta e utilizzabile.

### Asse 1 — Cosmetic Layer
- Tono narrativo fantasy nelle risposte di Claude (via system prompt)
- Status line custom con stats (HP, Mana, XP, livello)
- Slash commands con naming MUD: `/look`, `/inventory`, `/score`

### Asse 2 — Game Engine
- Sistema XP: azioni reali (commit, test, fix) generano XP
- Livellamento con progressione
- Classi personaggio (Mago, Guerriero, Ladro) che influenzano flavor e comandi
- Stato persistente tra sessioni

### Asse 3 — World Building
- Il codebase e i progetti diventano un mondo esplorabile
- Le metafore specifiche (cosa mappa su cosa) sono da definire in fase di design
- La mappa del mondo cresce nel tempo man mano che si lavora su progetti vecchi e nuovi
- Encounter e eventi legati ad azioni reali di sviluppo
- **Varietà tematica**: come in ROM, le zone non sono tutte "fantasy generico" — ogni progetto/area può avere un suo tema liberamente ispirato (Lovecraft, mitologia greca, nordica, gotico, horror, sci-fi...). La diversità rende l'esplorazione interessante e il mondo meno monotono
- Nessun riferimento esclusivo a una saga: il mondo attinge liberamente da fonti diverse, come facevano i MUD classici

### Asse 4 — Quest System
- Quest legate a task reali (issue GitHub, TODO nel codice)
- Quest board consultabile via `/quest`
- Completamento quest = ricompense (XP, titoli, achievement)
- Achievement persistenti con milestone significative

## Constraints

- **Tecnico**: deve funzionare come plugin Claude Code standard, senza hack o patch al core
- **Performance**: overhead zero percepibile. Hook e comandi devono essere istantanei
- **Manutenzione**: progetto personale, quindi complessità proporzionata al tempo disponibile
- **Compatibilità**: deve convivere con altri plugin senza conflitti

## Success Criteria

- Lo uso davvero durante le sessioni di lavoro normali (non solo per testarlo)
- Mi fa sorridere almeno una volta per sessione
- Non lo spengo mai perché "mi dà fastidio" o "mi rallenta"
- Imparo qualcosa di utile sul sistema di plugin e customizzazione di Claude Code
- Il personaggio persiste e cresce nel tempo — riaprire una sessione dopo settimane e ritrovare il proprio avventuriero è parte del divertimento

## Out of Scope (per ora)

- Multiplayer / confronto tra utenti (da ripensare in futuro)
- Integrazione con sistemi di gamification esterni
- Mobile o web UI
- Supporto per MUD engine reali (telnet, protocolli MUD)
- Distribuzione pubblica o packaging per marketplace

## Future Work

- **Port OCaml**: raggiunto un primo MVP giocabile, fork del progetto e riscrittura in OCaml a scopi didattici. Il design e i test della versione TypeScript fanno da specifica.
