# 🍕 Pizzeria Gestionale

Software gestionale per ristorazione — Sala, Asporto, Domicilio.

## 🚀 Features

- Gestione tavoli in tempo reale (mappa interattiva)
- Ordini per sala, asporto e domicilio
- Gestione uscite per reparto (Sala, Pizzeria, Panuozzeria, Frittura)
- Stampa termica su reparti via rete LAN
- Ruoli: Cassa (admin), Cameriere
- Notifiche real-time via WebSocket
- Gestione pagamenti: contanti, carta, divisione conto

## 🏗️ Stack Tecnologico

| Layer | Tecnologia |
|---|---|
| Frontend | React + Vite + Tailwind CSS |
| Backend | Node.js + Express |
| Real-time | Socket.IO (WebSocket) |
| Database | PostgreSQL + Prisma ORM |
| Stampa | node-thermal-printer |
| Deploy | Linux server (self-hosted LAN) |

## 📁 Struttura Progetto

```
pizzeria-gestionale/
├── server/          # Backend Node.js
│   ├── src/
│   │   ├── routes/      # API REST
│   │   ├── sockets/     # WebSocket events
│   │   ├── services/    # Business logic
│   │   ├── models/      # Prisma models
│   │   └── printers/    # Gestione stampanti termiche
│   └── prisma/
│       └── schema.prisma
├── client/          # Frontend React
│   ├── src/
│   │   ├── pages/       # Pagine principali
│   │   ├── components/  # Componenti UI
│   │   ├── hooks/       # Custom hooks
│   │   ├── store/       # State management (Zustand)
│   │   └── socket/      # Socket.IO client
│   └── index.html
└── docs/            # Documentazione
    ├── SPEC.md
    └── API.md
```

## 🚦 Avvio rapido

### Requisiti
- Node.js >= 18
- PostgreSQL >= 14
- Stampanti termiche connesse via LAN (IP statico)

### Setup

```bash
# Clona il repository
git clone https://github.com/MrMdn5/pizzeria-gestionale.git
cd pizzeria-gestionale

# Backend
cd server
npm install
npm run db:migrate
npm run dev

# Frontend (in altra finestra)
cd client
npm install
npm run dev
```

### Variabili d'ambiente

Copia `server/.env.example` in `server/.env` e configura:

```
DATABASE_URL=postgresql://user:pass@localhost:5432/pizzeria
PORT=3000
PRINTER_SALA_IP=192.168.1.101
PRINTER_PIZZERIA_IP=192.168.1.102
PRINTER_PANUOZZERIA_IP=192.168.1.103
PRINTER_FRITTURA_IP=192.168.1.104
```

### Accesso dai device in rete (LAN)

Il frontend deve essere raggiungibile dai tablet, non solo dal server:

1. Sul server, ricava l'IP LAN: `hostname -I` (es. `192.168.1.100`).
2. Crea `client/.env` con **l'IP del server**, non `localhost`:

```
VITE_SERVER_URL=http://192.168.1.100:3000
```

3. Riavvia il frontend (`npm run dev` in `client/`). Vite è già configurato con
   `host: true`, quindi ascolta su tutte le interfacce.
4. Dai tablet apri `http://192.168.1.100:5173`.

> ⚠️ `VITE_SERVER_URL` viene letto **a build/avvio**: dopo averlo modificato
> occorre riavviare il dev server, non basta ricaricare la pagina.

### Troubleshooting: "le porte sono aperte ma i device non si collegano"

| Sintomo | Causa | Fix |
|---|---|---|
| `http://IP:5173` non si apre dai tablet | Vite in ascolto solo su `127.0.0.1` | `vite.config.js` con `server.host: true` (già presente) |
| La pagina si apre ma resta in caricamento / login fallisce | `client/.env` mancante → fallback su `http://localhost:3000`, che sul tablet è il tablet stesso | Imposta `VITE_SERVER_URL` con l'IP del server |
| Nessuna delle due porte risponde dall'esterno | Firewall del server | `sudo ufw allow 3000/tcp && sudo ufw allow 5173/tcp` |
| Interfaccia senza stili | PostCSS non configurato | `client/postcss.config.js` (già presente) |

Verifica rapida dal server:

```bash
ss -tlnp | grep -E '3000|5173'   # deve mostrare 0.0.0.0 (o *), NON 127.0.0.1
curl http://localhost:3000/api/health
```

## 👥 Ruoli

| Ruolo | Dispositivo | Permessi |
|---|---|---|
| **Cassa** | Tablet + stampante | Full control |
| **Cameriere** | Tablet/smartphone | Sala, ordini, conto |
| **Reparto** | Monitor passivo | Solo visualizzazione |

## 📊 Stati Tavolo

| Stato | Colore |
|---|---|
| Libero | 🟢 Verde |
| Prenotato | 🟡 Giallo |
| Occupato | 🔴 Rosso |
| In pagamento | 🟣 Viola |
| Da riordinare | ⚫ Grigio |

## 📜 Licenza

Privato — Uso interno.
