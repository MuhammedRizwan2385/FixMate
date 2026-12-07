# 🔧 FixMate – Mobile Repair Service Management System

FixMate is a web-based admin dashboard for mobile repair shops. It helps a service centre keep track of customers, repair jobs, technicians and payments in one place, and print payment receipts for customers.

> **Repair • Manage • Grow**

🔗 **Live Demo:**https://fix-mate-inky-ten.vercel.app

---

## ✨ Features

- **Dashboard** – at-a-glance summary cards: total, pending, in-progress and completed repairs, plus total customers and technicians
- **Customer Management** – add, edit, delete and search customers (by name or phone)
- **Repair Management**
  - Register repairs with brand, model, problem description, estimated cost and assigned technician
  - Pick an existing customer or add a new one without leaving the form
  - Track repair status: Received → Diagnosing → Waiting for Approval → Repairing → Completed → Delivered
  - Colour-coded status badges
- **Technician Management** – manage technicians, their specialization and availability (Available / Busy / Unavailable)
- **Payment Management**
  - Record payments against repairs (one payment per repair)
  - Amount auto-fills from the repair cost
  - Methods: Cash, UPI, Card; Status: Paid / Pending
  - Search by payment ID, repair ID or customer, and filter by status
- **Printable Receipts** – generate and print an A4 payment receipt for paid records
- **Pagination & search** on every table
- **Toast notifications** for all actions

---

## 🛠️ Tech Stack

| Area | Technology |
|------|------------|
| Frontend | React (Vite), React Router |
| UI | Bootstrap 5, React-Bootstrap, Bootstrap Icons, React Icons |
| Notifications | React-Toastify |
| Backend / Database | JSON Server (REST API with `db.json`) |

---

## 📁 Project Structure

```
screenshots/             # README screenshots
src/
├── api/                 # API configuration (base URL, request helper)
├── assets/
├── components/
│   ├── Header.jsx
│   ├── Sidebar.jsx
│   ├── StatusBadge.jsx
│   ├── SummaryCard.jsx
│   └── PaymentReceipt.jsx
├── pages/
│   ├── Dashboard.jsx
│   ├── Customers.jsx
│   ├── Repairs.jsx
│   ├── Technicians.jsx
│   └── Payments.jsx
├── services/
│   └── allApi.js        # API calls to JSON Server
├── App.jsx
└── main.jsx
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the JSON Server (backend)

The app expects a `db.json` with these collections: `customers`, `repairs`, `technicians`, `payments`.

```bash
npx json-server db.json
```

Make sure the base URL configured in `src/api/` matches the address where JSON Server is running.

### 4. Start the React app

```bash
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

---

## 🗂️ Data Model

| Collection | Fields |
|-----------|--------|
| `customers` | name, phone, email, address |
| `technicians` | name, phone, email, specialization, availability |
| `repairs` | customer (customer ID), technicianId, brand, model, description, cost, status |
| `payments` | repairId, amount, paymentDate, paymentMethod, status |

---

## 🌐 Deployment

The frontend is a static Vite build (`npm run build` → `dist/`) and can be hosted on Vercel or Netlify. The JSON Server backend must be hosted separately (for example on Render), and the API base URL updated to point to it.

Because the app uses client-side routing, configure a rewrite so all routes serve `index.html`.

---

## 🖼️ Screenshots

### Dashboard
![Dashboard](screenshots/Dashboard.png)

### Customer Management
![Customers](screenshots/Customers.png)

### Repair Management
![Repairs](screenshots/Repairs.png)

### Technician Management
![Technicians](screenshots/Technicians.png)

### Payments
![Payments](screenshots/Payments.png)

### Printable Payment Receipt
![Payment Receipt](screenshots/payment-receipt.png)

---

## 🔮 Future Improvements

- Admin authentication / login
- Real database (MongoDB / PostgreSQL) with a Node.js backend
- Repair history and customer-wise reports
- SMS / WhatsApp status updates for customers

---

## 👤 Author

**Rizwan**
B.Tech CSE (Honours in AI & ML), TKM Institute of Technology, Kollam, Kerala

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
