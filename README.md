# SpendWise – Expense Tracker (React + Vite)

## Run in VS Code
1. Install Node.js 18+ from https://nodejs.org
2. Open this folder in VS Code (File > Open Folder), then open the terminal (Ctrl + `)
3. `npm install`
4. `npm run dev`
5. Open the printed address (usually http://localhost:5173)

Build for production: `npm run build` (output in `dist/`).

## Folder structure
src/
  components/  Layout, Modal, StatCard, TransactionForm, AuthLayout
  context/     AppContext (auth + transactions + localStorage)
  pages/       Login, Signup, Dashboard, AddTransaction, Transactions, Reports
  utils/       helpers (categories, formatting, chart data)
  index.css    all styles

Note: accounts and data live in the browser's localStorage (demo only; passwords are not encrypted).
