# Product Requirements Document (PRD) - SpendWise

## 1. Project Overview
**Project Name:** SpendWise - Personal Expense Intelligence System
**Description:** SpendWise is a full-stack personal finance web application. It helps users record their expenses, set monthly budgets, view spending analytics, and get smart insights about their spending habits. The main goal of this project is to make expense tracking simple, visual, and useful for better money management.

## 2. Technology Stack
### Frontend
- **Framework:** React.js
- **Language:** JavaScript
- **API Client:** Axios
- **Charts:** Chart.js, React Chart.js 2
- **Animations:** Framer Motion
- **Notifications:** React Hot Toast
- **Icons:** Lucide React Icons
- **Styling:** Tailwind CSS and Custom CSS styling (Dark UI). *(Note: The README mentions only "Custom CSS", but Tailwind is actively configured and used alongside it.)*

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database ODM:** Mongoose
- **Other Packages:** dotenv, cors, node-cron

### Database
- **Type:** MongoDB (JSON-like document storage)

## 3. Project Structure
```text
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
│   ├── seed.js
│   └── server.js
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── ExpenseModal.js
│   │   │   └── AuthBackground.js
│   │   ├── pages/
│   │   │   ├── Dashboard.js
│   │   │   ├── Expenses.js
│   │   │   ├── Budgets.js
│   │   │   ├── Analytics.js
│   │   │   ├── Settings.js
│   │   │   ├── Login.js
│   │   │   └── Signup.js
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

## 4. Frontend Architecture & Features
### 4.1 App.js (Main Layout)
- Controls which page is shown using a switch statement.
- Tracks the current page using React state.
- Contains the sidebar navigation switching between: Dashboard, Expenses, Budgets, Insights, Settings, Login, and Signup.
- Passes navigation functions to `Dashboard` (so the "Explore All Insights" button opens the Insights page).

### 4.2 Pages
**Dashboard (Dashboard.js):**
- **Metrics shown:** Monthly spending, average transaction amount, top spending category, budget status.
- **Visuals:** Spending trend chart (line), Category-wise pie chart.
- **Sections:** Recent activity, smart insights.
- **Interactions:** "Add expense" modal trigger.
- **Features:** A month/year selector that allows the user to change the time period being viewed (defaults to the current month). A total budget overview card showing aggregate monthly spending vs. total combined budget limit across all categories in a single summary number. Empty state handling: when there are no expenses to display, shows a friendly message (e.g., "No expenses yet — add your first one!") instead of blank charts.
- **State:** Stores expenses, analytics, budget status, and insights. Uses Chart.js and Framer Motion.

**Expenses (Expenses.js):**
- **Features:** View transaction list, Add new expense (via `ExpenseModal`), Delete expense (includes a confirmation dialog before any delete action to prevent accidental data loss). Expose an Edit button on each expense row that opens the existing `ExpenseModal` pre-filled with that expense's data and calls `PUT /api/expenses/:id` on save.
- **Controls:** Search transactions (by description), Filter transactions by category.
- **Summaries:** Total count, Total spent.
- **Empty State:** When there are no expenses to display, shows a friendly message instead of an empty list.
- **Notifications:** Toast notifications on actions.

**Budgets (Budgets.js):**
- **Features:** Create and manage monthly limits for specific categories.
- **Inputs:** Category selection, monthly limit input, save budget button.
- **Visuals:** Active budget cards with a progress bar for each budget.
- **Alerts:** Shows whether the user is safe, near limit, or exceeded (Warnings when spending reaches a high percentage).
- **Interactions:** Delete budget option (includes a confirmation dialog before any delete action to prevent accidental data loss).

**Insights/Analytics (Analytics.js):**
- **Visuals:** Deeper analytics including Smart prediction cards, Category breakdown chart, 12-month trajectory chart.
- **Metrics:** Highest spending month, Lowest spending month.

**Settings (Settings.js):**
- Mostly UI for profile, preferences, security, and account settings. Currently static data.

**Auth (Login.js, Signup.js):**
- Frontend-only UI stubs for authentication pages. There is currently no backend authentication logic attached to these, meaning they are non-functional placeholders.

### 4.3 Components & Utils
**ExpenseModal.js:**
- Reusable popup form for adding and editing expenses.
- Fields: Amount, Category dropdown, Date, Description.
- Buttons: Save, Cancel.
- **Prop Contract:**
  - `isOpen`: boolean
  - `onClose`: `() => void`
  - `onSave`: `(data) => void` (parent executes the API call)
  - `initialData`: `object | null` (null = Add mode, populated = Edit mode)
- *Logic:* The modal is only responsible for rendering the form, pre-filling fields when `initialData` is provided, and calling `onSave(data)` on submit. It has no knowledge of whether it is creating or updating.

**AuthBackground.js:**
- Provides the background UI layout and styling used exclusively on the authentication (Login/Signup) pages.
- **Layout Design:** Uses a split-screen layout on desktop:
  - **Left panel (60% width):** Dark background (`#0F172A`) with the app name "SpendWise", a short tagline like "Track smarter. Spend wiser.", and a subtle decorative element (e.g., a large faded icon or abstract shape using Lucide icons).
  - **Right panel (40% width):** Slightly lighter dark background (`#1E293B`) where the Login/Signup form card is centered.
  - **Mobile:** Collapses to a single centered column with the form on top and the branding hidden or minimal.

**api.js:**
- Centralized Axios calls covering all endpoints. Specifically:
  - `expenseAPI.getAll(filters)`
  - `expenseAPI.create(data)`
  - `expenseAPI.update(id, data)`
  - `expenseAPI.delete(id)`
  - `budgetAPI.getAll()`
  - `budgetAPI.save(data)`
  - `budgetAPI.delete(id)`
  - `analyticsAPI.categoryTotals(month, year)`
  - `analyticsAPI.monthlyTrend(months)`
  - `analyticsAPI.budgetStatus()`
  - `analyticsAPI.insights()`

**constants.js:**
- Stores Expense categories and their exact mappings to icons/colors:
  | Category | Lucide Icon | Color Hex |
  |----------|-------------|-----------|
  | Food | UtensilsCrossed | #FF6384 |
  | Travel | Car | #36A2EB |
  | Shopping | ShoppingBag | #FFCE56 |
  | Entertainment | Tv | #9B59B6 |
  | Health | Heart | #2ECC71 |
  | Education | BookOpen | #E67E22 |
  | Bills | FileText | #1ABC9C |
  | Other | MoreHorizontal | #95A5A6 |
- Currency and date formatters.
- Month names.

## 5. Backend Architecture & API Endpoints
### 5.1 Server Configuration & Initialization
**server.js:**
- Loads environment variables (`dotenv`).
- Initializes Express app.
- Enables CORS (defaults to allowing all origins; no origin whitelisting is configured) and JSON body parsing.
- Connects to MongoDB.
- Registers API routes.
- Runs on port 5000.
- **Scheduled Jobs:** Uses `node-cron` to run a job on the 1st of every month at midnight, resetting `currentMonthSpent` to 0 on all Budget documents.

**seed.js:**
- A standalone utility script to reset the database. When run, it *only* clears all existing `Expense` and `Budget` documents, resetting the DB to an empty state without populating sample data. (Note: Since it only wipes data, renaming this file to `reset.js` in a future cleanup would reduce confusion.)

### 5.2 API Routes
**Health Endpoint:**
- `GET /api/health` -> Returns `{ status: "ok", message: "SpendWise API running" }`

**Error Handling & Validation:**
- API endpoints return a standard JSON structure: `{ success: boolean, data/message: ... }`.
- Bad inputs (e.g., missing required fields like `amount` or `category`, or invalid types) fail Mongoose validation, returning a `400 Bad Request` with `{ success: false, message: <error_details> }`.
- Server or DB errors return a `500 Internal Server Error`.

**Expenses (`/api/expenses`):**
- `GET /api/expenses`: Fetches expenses. Supports query filters (category, start date, end date, limit). If no limit parameter is provided, returns all expenses (no cap). The limit parameter is optional and only applied when explicitly passed.
- `POST /api/expenses`: Creates a new expense. *Logic: Checks if a budget exists for the category and increases `currentMonthSpent` in that budget.*
- `PUT /api/expenses/:id`: Updates an expense. *Logic: Updates related budget spending if amount or category changes. Note: If the provided `:id` does not exist, it explicitly returns a `404 Not Found` before attempting any budget recalculation.*
- `DELETE /api/expenses/:id`: Deletes an expense. *Logic: Subtracts the amount from the related budget's `currentMonthSpent`.*

**Budgets (`/api/budgets`):**
- `GET /api/budgets`: Fetches all budgets sorted by category.
- `POST /api/budgets`: Creates or updates a budget using **upsert** (if category exists, update; else create new).
- `DELETE /api/budgets/:id`: Deletes a budget by its MongoDB id.

**Analytics (`/api/analytics`):**
- `GET /api/analytics/category-totals`: Calculates category-wise spending. Accepts optional query parameters `?month=X&year=Y`. If either is omitted, it defaults to the current month/year server-side. Uses MongoDB aggregation (groups by category, calculates total amount and count based on date range).
- `GET /api/analytics/monthly-trend`: Shows spending trend. Defaults to 6 months, configurable via an optional `?months=` query parameter (max cap 12). Uses aggregation (groups by year/month, calculates total spending per month).
- `GET /api/analytics/budget-status`: Compares current spending with budget limit. Returns category, monthlyLimit, spent, remaining, percentage, and alert (`exceeded` for >=100%, `warning` for >=80%).
- `GET /api/analytics/insights`: Generates an array of plain string messages for smart insights. If there are fewer than 5 expenses in the relevant time period for an insight, returns: "Add more expenses to unlock spending insights." Insights include: (1) Weekend vs weekday: "You spend X% more on weekends than weekdays." (2) Highest category: "Your biggest expense category this month is [Category] (₹[Amount])." (3) Month over month: "Your spending is up/down X% compared to last month." Shape: `{ "success": true, "data": { "insights": ["string", "string"] } }`.

## 6. Database Models (MongoDB/Mongoose)
### 6.1 Expense Model (`models/Expense.js`)
- `amount`: Number (Required, minimum 0.01)
- `category`: String (Required, fixed list of categories)
- `date`: Date (Required, default: current date)
- `description`: String (Optional, max 200 characters)
- `timestamps`: `createdAt`, `updatedAt`

### 6.2 Budget Model (`models/Budget.js`)
- `category`: String (Required, unique)
- `monthlyLimit`: Number (Required, minimum 1)
- `currentMonthSpent`: Number (Default 0)
- `timestamps`: `createdAt`, `updatedAt`

## 7. Important Features Implemented
1. **Dashboard:** Centralized hub for metrics, charts, and insights.
2. **Expense Management:** Add, edit, delete, search by description, and filter by category.
3. **Category System:** Fixed categories (Food, Travel, Shopping, Entertainment, Health, Education, Bills, Other).
4. **Budget System:** Monthly limits with real-time tracking of `currentMonthSpent`.
5. **Budget Alerts:** App warns when users are near (warning) or over (exceeded) budget.
6. **Charts:** Category spending (pie chart) and monthly trends (line chart).
7. **Smart Insights:** Rule-based messages derived from spending data.
8. **Dark UI & Responsive Layout:** Modern aesthetic (icons, cards, animations) functioning on desktop and mobile.

## 8. Current Limitations & Future Enhancements

### 8.1 Incomplete / Broken Features
*These features have partial UI or logic built, but are not fully functional or connected:*
- **Authentication:** Login/Signup are only frontend UIs. Real user authentication (JWT, password hashing, protected routes) and user-specific data separation are not fully implemented.
- **Exporting:** "Export PDF" button is present in the UI but functionality is not implemented.
- **Settings:** The Settings page exists but currently displays mostly static information (needs to be dynamic).

### 8.2 Not Yet Built
*These features are entirely unbuilt and represent the next major phases of the project:*
- **Advanced Insights:** Currently rule-based, could be upgraded to advanced AI predictions and strategies.
- **Recurring Expenses:** Ability to track subscriptions or monthly bills automatically.
- **Income Tracking:** Adding income entries to calculate net savings.
- **Savings Goals:** Setting and tracking custom financial goals.
- **Role-Based Admin Panel:** Dashboard for administrators to view app usage.
- **Receipt Uploads:** OCR integration to scan and parse paper receipts.
- **Mobile App:** A React Native version for Android and iOS.
- **Cloud Infrastructure:** Cloud Deployment (Vercel/Render) and MongoDB Atlas integration.
