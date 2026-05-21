# 💰 SpendWise – Personal Expense Intelligence System

A full-stack personal finance app that tracks, analyzes, and provides insights into your spending habits.

---

## 🚀 Tech Stack

| Layer      | Technology                         |
|------------|------------------------------------|
| Frontend   | React (JS), Chart.js, react-hot-toast |
| Backend    | Node.js, Express.js                |
| Database   | MongoDB (Mongoose)                 |
| Styling    | Custom CSS (dark theme)            |

---

## 📁 Project Structure

```
spendwise/
├── backend/
│   ├── models/
│   │   ├── Expense.js
│   │   └── Budget.js
│   ├── routes/
│   │   ├── expenses.js
│   │   ├── budgets.js
│   │   └── analytics.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   └── ExpenseModal.js
│   │   ├── pages/
│   │   │   ├── Dashboard.js
│   │   │   ├── Expenses.js
│   │   │   ├── Budgets.js
│   │   │   └── Analytics.js
│   │   ├── utils/
│   │   │   ├── api.js
│   │   │   └── constants.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── package.json
└── README.md
```

---

## ⚙️ Prerequisites

- **Node.js** v16 or higher
- **MongoDB** running locally on port `27017`  
  (Install from https://www.mongodb.com/try/download/community)
- **npm** v7+

---

## 🛠️ Setup & Installation

### Step 1 — Clone / Extract the project

```bash
cd spendwise
```

### Step 2 — Install all dependencies

```bash
# Install root dev tools
npm install

# Install backend + frontend dependencies
npm run install:all
```

Or manually:
```bash
cd backend && npm install
cd ../frontend && npm install
```

### Step 3 — Configure environment

```bash
cd backend
cp .env.example .env
```

Edit `.env` if needed:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/spendwise
```

### Step 4 — Start MongoDB

Make sure MongoDB is running:
```bash
# macOS (Homebrew)
brew services start mongodb-community

# Linux (systemd)
sudo systemctl start mongod

# Windows
# Start MongoDB from Services or run: mongod
```

### Step 5 — Run the app

**Option A — Run both together (recommended):**
```bash
# From root folder
npm run dev
```

**Option B — Run separately:**
```bash
# Terminal 1 — Backend
cd backend && npm run dev

# Terminal 2 — Frontend
cd frontend && npm start
```

---

## 🌐 Access the App

| Service  | URL                        |
|----------|----------------------------|
| Frontend | http://localhost:3000      |
| Backend  | http://localhost:5000      |
| API Docs | http://localhost:5000/api/health |

---

## 📡 API Endpoints

### Expenses
| Method | Endpoint              | Description          |
|--------|-----------------------|----------------------|
| GET    | `/api/expenses`       | Get all expenses     |
| POST   | `/api/expenses`       | Add new expense      |
| PUT    | `/api/expenses/:id`   | Update expense       |
| DELETE | `/api/expenses/:id`   | Delete expense       |

### Budgets
| Method | Endpoint              | Description          |
|--------|-----------------------|----------------------|
| GET    | `/api/budgets`        | Get all budgets      |
| POST   | `/api/budgets`        | Set/update budget    |
| DELETE | `/api/budgets/:id`    | Delete budget        |

### Analytics
| Method | Endpoint                        | Description             |
|--------|---------------------------------|-------------------------|
| GET    | `/api/analytics/category-totals`| Category-wise totals    |
| GET    | `/api/analytics/monthly-trend`  | Monthly spending trend  |
| GET    | `/api/analytics/budget-status`  | Budget vs spending      |
| GET    | `/api/analytics/insights`       | Smart spending insights |

---

## ✨ Features

- ✅ Add / Edit / Delete expenses with category, amount, date, description
- ✅ Category-wise analysis with pie charts
- ✅ Monthly spending trends (line chart)
- ✅ Set monthly budgets per category
- ✅ Smart alerts when 80%+ or 100% budget used
- ✅ Spending insights (weekend vs weekday, top category, month-over-month)
- ✅ Responsive dark UI — works on mobile and desktop
- ✅ Filter expenses by category or search

---

## 🗂️ Expense Categories

`Food` · `Travel` · `Shopping` · `Entertainment` · `Health` · `Education` · `Bills` · `Other`

---

## 🔮 Future Enhancements

- [ ] User authentication (JWT)
- [ ] Export to PDF / Excel
- [ ] AI-powered spending predictions
- [ ] Auto-categorization of expenses
- [ ] Mobile app (React Native)
- [ ] Recurring expense tracking

---

## 📄 License

MIT — Free to use and modify.
