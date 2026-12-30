# AdmitPro – College Admission Portal

React + Vite, React Router, Recharts, lucide-react. Frontend only: data lives in your browser's localStorage.

## Run

Needs Node.js 20.19+ or 22.12+.

    npm install
    npm run dev

Open the URL that Vite prints (usually http://localhost:5173).

Demo login: `admin@admitpro.edu` / `admin123`

`npm run build` creates the production site in `dist/`. `vercel.json` handles page refreshes on Vercel.

## Assumptions

- Academic score = average of 10th and 12th percentages.
- Transfer Certificate is optional; the other documents are required.
- Phone numbers are Indian 10-digit mobile numbers.
- Seat counts per course are sample values (`src/data/mockData.js`).
- Login is a demo and is not secure. Real use needs a backend.

To restore the sample data, clear this site's storage in your browser.
