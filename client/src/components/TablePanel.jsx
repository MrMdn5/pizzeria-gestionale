import { X, PlusCircle, Receipt, FileText } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

const STATUS_LABELS = {
  FREE: 'Libero', RESERVED: 'Prenotato', OCCUPIED: 'Occupato',
  PAYING: 'In pagamento', TO_CLEAN: 'Da riordinare'
};

const EXIT_STATUS_LABELS = {
  WAITING: '⚪ In attesa', PREPARING: '🔵 In preparazione',
  HOLD: '🟡 Attendi', SERVED: '🟢 Servito', CANCELLED: '🔴 Annullato'
};

export default function TablePanel({ table, onClose }) {
  const user = useAuthStore(s => s.user);
  const activeOrder = table.orders?.[0];
  const total = activeOrder?.exits
    ?.flatMap(e => e.items)
    .reduce((sum, i) => sum + (i.unitPrice * i.quantity), 0) ?? 0;

  return (
    <div className="w-80 bg-white border-l border-gray-100 flex flex-col h-full shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-100">
        <div>
          <h2 className="text-xl font-bold">Tavolo {table.number}</h2>
          <p className="text-sm text-gray-500">{table.seats} posti · {STATUS_LABELS[table.status]}</p>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl">
          <X size={20} />
        </button>
      </div>

      {/* Order Summary */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {!activeOrder ? (
          <p className="text-gray-400 text-center mt-8">Nessun ordine aperto</p>
        ) : (
          activeOrder.exits?.map(exit => (
            <div key={exit.id} className="card p-3">
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold text-sm">Uscita {exit.number}</span>
                <span className="text-xs">{EXIT_STATUS_LABELS[exit.status]}</span>
              </div>
              {exit.items?.filter(i => !i.cancelled).map(item => (
                <div key={item.id} className="text-sm text-gray-700 py-0.5">
                  {item.quantity}x {item.product?.name}
                  {item.notes && <span className="text-gray-400 text-xs"> · {item.notes}</span>}
                </div>
              ))}
            </div>
          ))
        )}
      </div>

      {/* Total */}
      {activeOrder && (
        <div className="px-4 py-2 bg-gray-50 border-t border-gray-100">
          <div className="flex justify-between font-bold">
            <span>Totale</span>
            <span>€{total.toFixed(2)}</span>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="p-4 space-y-2">
        <button className="btn-primary w-full flex items-center justify-center gap-2">
          <PlusCircle size={18} /> Nuovo ordine
        </button>
        {activeOrder && (
          <button className="btn-secondary w-full flex items-center justify-center gap-2">
            <Receipt size={18} /> Richiedi conto
          </button>
        )}
        {user?.role === 'CASSA' && activeOrder && (
          <button className="btn-danger w-full flex items-center justify-center gap-2">
            <FileText size={18} /> Pagamento
          </button>
        )}
      </div>
    </div>
  );
}
