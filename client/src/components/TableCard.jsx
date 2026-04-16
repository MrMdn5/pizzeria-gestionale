const STATUS_COLORS = {
  FREE: 'bg-green-400',
  RESERVED: 'bg-yellow-400',
  OCCUPIED: 'bg-red-400',
  PAYING: 'bg-purple-400',
  TO_CLEAN: 'bg-gray-400',
};

const STATUS_LABELS = {
  FREE: 'Libero',
  RESERVED: 'Prenotato',
  OCCUPIED: 'Occupato',
  PAYING: 'In pagamento',
  TO_CLEAN: 'Da riordinare',
};

const formatTime = (dateStr) => {
  if (!dateStr) return '';
  const diff = Date.now() - new Date(dateStr).getTime();
  const m = Math.floor(diff / 60000);
  const h = Math.floor(m / 60);
  return h > 0 ? `${h}h${m % 60}m` : `${m}m`;
};

const getServicePhase = (order) => {
  if (!order) return null;
  if (order.status === 'PAYING') return 'Conto richiesto';
  const activeExit = order.exits?.find(e => e.status !== 'SERVED' && e.status !== 'CANCELLED');
  if (!activeExit) return order.exits?.length ? 'Fine pasto' : null;
  const labels = { WAITING: 'In attesa', PREPARING: 'In preparazione', HOLD: 'Attendi cliente' };
  return `U${activeExit.number} — ${labels[activeExit.status] || activeExit.status}`;
};

export default function TableCard({ table, onClick }) {
  const activeOrder = table.orders?.[0];
  const phase = getServicePhase(activeOrder);
  const openedAt = activeOrder?.createdAt;

  return (
    <button
      onClick={() => onClick(table)}
      className={`card p-4 flex flex-col gap-2 text-left active:scale-95 transition-transform relative overflow-hidden min-h-[110px]`}
    >
      <div className={`absolute top-0 left-0 w-1 h-full ${STATUS_COLORS[table.status]}`} />
      <div className="pl-2">
        <div className="flex items-start justify-between">
          <span className="text-2xl font-bold text-gray-900">T{table.number}</span>
          <span className={`text-xs px-2 py-0.5 rounded-full text-white font-medium ${STATUS_COLORS[table.status]}`}>
            {STATUS_LABELS[table.status]}
          </span>
        </div>
        <p className="text-sm text-gray-500">{table.seats} posti</p>
        {openedAt && <p className="text-xs text-gray-400">{formatTime(openedAt)}</p>}
        {phase && <p className="text-xs font-medium text-orange-600 mt-1">{phase}</p>}
      </div>
    </button>
  );
}
