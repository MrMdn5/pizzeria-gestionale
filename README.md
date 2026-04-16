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
