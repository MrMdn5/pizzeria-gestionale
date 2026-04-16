/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Stati tavolo
        'table-free': '#22c55e',
        'table-reserved': '#eab308',
        'table-occupied': '#ef4444',
        'table-paying': '#a855f7',
        'table-clean': '#6b7280',
        // Stati uscita
        'exit-waiting': '#9ca3af',
        'exit-preparing': '#3b82f6',
        'exit-hold': '#eab308',
        'exit-served': '#22c55e',
        'exit-cancelled': '#ef4444',
      }
    }
  },
  plugins: []
};
