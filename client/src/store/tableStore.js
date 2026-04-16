import { create } from 'zustand';

export const useTableStore = create((set, get) => ({
  tables: [],
  setTables: (tables) => set({ tables }),
  updateTable: (updated) => set(state => ({
    tables: state.tables.map(t => t.id === updated.id ? { ...t, ...updated } : t)
  })),
  selectedTable: null,
  setSelectedTable: (table) => set({ selectedTable: table }),
}));
