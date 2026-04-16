# 📋 Specifica Tecnica — Pizzeria Gestionale

## Architettura di sistema

```
[Tablet Cassa] ──────────────────────────────┐
[Tablet Cameriere 1] ──── WiFi LAN ──────── [Server Linux]
[Tablet Cameriere 2] ──────────────────────── │
                                               │
[Stampante Sala]     ──── LAN cablata ─────── │
[Stampante Pizzeria] ──── LAN cablata ─────── │
[Stampante Panuozzo] ──── LAN cablata ─────── │
[Stampante Frittura] ──── LAN cablata ─────── │
[Stampante Cassa]    ──── USB/LAN ──────────  │
```

## Reparti

1. **Sala** — gestione generale sala
2. **Pizzeria** — prodotti pizza, calzoni, panuozzi
3. **Panuozzeria** — panuozzi freddi e speciali
4. **Frittura** — fritti, antipasti caldi

Ogni reparto riceve le comande solo per i prodotti di sua competenza.

## Flusso ordine

1. Cameriere apre tavolo → inserisce coperti
2. Seleziona prodotti dal menu → assegna uscite
3. Conferma ordine → stampa automatica nei reparti coinvolti
4. Reparto aggiorna stato uscita (monitor passivo)
5. Cameriere vede aggiornamento real-time sul tablet
6. Fine pasto → richiesta conto → pagamento → tavolo libero

## API Endpoints principali

### Tavoli
- `GET /api/tables` — lista tavoli
- `GET /api/tables/:id` — dettaglio tavolo
- `PUT /api/tables/:id/status` — aggiorna stato
- `POST /api/tables/:id/merge` — unisci tavoli

### Ordini
- `POST /api/orders` — nuovo ordine
- `GET /api/orders/:id` — dettaglio ordine
- `PUT /api/orders/:id` — modifica ordine
- `POST /api/orders/:id/exit` — aggiungi uscita

### Pagamenti
- `POST /api/payments` — registra pagamento
- `POST /api/payments/split` — dividi conto

### Menu
- `GET /api/menu/categories` — categorie
- `GET /api/menu/products` — prodotti
- `PUT /api/menu/products/:id` — modifica prodotto

### Stampanti
- `POST /api/print/order` — stampa comanda
- `POST /api/print/receipt` — stampa scontrino
- `POST /api/print/preview` — anteprima

## WebSocket Events

### Client → Server
- `table:update` — aggiorna stato tavolo
- `order:new` — nuovo ordine
- `order:modify` — modifica ordine
- `exit:status` — cambia stato uscita
- `payment:request` — richiesta conto

### Server → Client
- `table:changed` — broadcast stato tavolo
- `order:updated` — ordine aggiornato
- `notification:new` — nuova notifica
- `exit:updated` — stato uscita aggiornato

## Logica fasi servizio

Calcolo automatico basato sulla prima uscita non ancora servita:

| Condizione | Fase visualizzata |
|---|---|
| Nessuna uscita | — |
| Uscita 1 in attesa | In corso — Uscita 1 |
| Uscita 2 in preparazione | In corso — Uscita 2 |
| Uscita in stato Attendi | Attendi cliente — Uscita X |
| Tutte le uscite servite | Fine pasto |
| Conto richiesto | Conto richiesto |

## Stampa termica

### Comanda reparto
```
================================
  TAVOLO 12 — USCITA 2
================================
  2x Pizza Margherita
     - senza basilico
  1x Calzone fritto
================================
  Cameriere: Marco
  14:32
================================
```

### Modifica
```
================================
  *** MODIFICA ***
  TAVOLO 12 — USCITA 2
================================
  AGGIUNGI:
  1x Pizza Napoli
================================
```
