import { useEffect, useState } from 'react';
import { useTableStore } from '../store/tableStore';
import api from '../api/api';
import TableCard from '../components/TableCard';
import TablePanel from '../components/TablePanel';

const FILTERS = ['Tutti', 'Liberi', 'Occupati', 'Prenotati', 'In pagamento', 'Da riordinare'];
const FILTER_STATUS = {
  'Tutti': null,
  'Liberi': 'FREE',
  'Occupati': 'OCCUPIED',
  'Prenotati': 'RESERVED',
  'In pagamento': 'PAYING',
  'Da riordinare': 'TO_CLEAN',
};

export default function SalaPage() {
  const { tables, setTables, selectedTable, setSelectedTable } = useTableStore();
  const [filter, setFilter] = useState('Tutti');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/tables').then(data => {
      setTables(data);
      setLoading(false);
    });
  }, []);

  const filtered = tables.filter(t => {
    const s = FILTER_STATUS[filter];
    return !s || t.status === s;
  });

  return (
    <div className="flex h-full">
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Filter Bar */}
        <div className="px-4 py-3 flex gap-2 overflow-x-auto flex-shrink-0 bg-white border-b border-gray-100">
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                filter === f ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-700'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        {/* Table Grid */}
        <div className="flex-1 overflow-y-auto p-4">
          {loading ? (
            <div className="flex items-center justify-center h-40">
              <div className="animate-spin text-4xl">🍕</div>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {filtered.map(t => (
                <TableCard key={t.id} table={t} onClick={setSelectedTable} />
              ))}
            </div>
          )}
        </div>
      </div>
      {/* Side Panel */}
      {selectedTable && (
        <TablePanel table={selectedTable} onClose={() => setSelectedTable(null)} />
      )}
    </div>
  );
}
