# Finance Dashboard

A modern, responsive frontend dashboard for visualizing and managing personal finances. Built for evaluating UI/UX design, component structuring, and state management on the client side.

## Features overview
- **Dashboard Overview**: Summary Cards (Total Balance, Income, Expenses) + Time-based & Categorical Visualizations using Recharts.
- **Transactions Management**: Complete data table supporting text-search, category filtering, and bidirectional sorting by Amount and Date. Includes a CSV Export feature.
- **Role-Based UI Simulation**: A layout-integrated toggle allows switching between "Viewer" (read-only) and "Admin" (grants access to add/delete transactions).
- **Smart Insights**: Automatically calculates the highest spending category and month-over-month expenditure variances.
- **Dark Mode & Theming**: Integrated system-aware dark mode built natively into Tailwind with persistent state.

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Start the development server:**
   ```bash
   npm run dev
   ```

---

## Technical Decisions and Trade-offs

### 1. Framework & Tooling: React + Vite + Tailwind CSS
- **Decision:** Chose Vite over Next.js for a purely client-side evaluation application.
- **Trade-off:** We sacrifice out-of-the-box SEO and SSR features that Next.js provides, but gain incredibly fast HMR, avoiding backend configurations since this assignment strictly targets frontend UI/UX and state management behavior.
- **Styling:** Selected Tailwind CSS (paired with `clsx` and `tailwind-merge`) to enforce a highly consistent design system. It allows for rapid iteration of "glassmorphic" components and keeps all styling logic co-located with the components without the overhead of external CSS modules.

### 2. State Management: React Context API + LocalStorage
- **Decision:** Managed global state using a native Context Provider (`DashboardContext`) combined with `localStorage` for data persistence.
- **Trade-off:** Did not use Redux or Zustand. For a dashboard tracking 3-4 global properties (Transactions, Role, Theme), Redux introduces unnecessary boilerplate. Context is built-in and perfectly suited for this scale. Persistent `localStorage` was chosen to simulate database persistence so that user actions (adding/deleting) survive hard refreshes.

### 3. Data Visualization: Recharts
- **Decision:** Used Recharts for rendering the Balance Area Chart and the Spending Pie Chart.
- **Reasoning:** Recharts relies heavily on declarative React components, making it extremely straightforward to theme (easily adapting to our dark mode variables) and maintain compared to canvas-based libraries like Chart.js.

### 4. Mock Data Generation strategy
- **Decision:** Used `date-fns` to dynamically inject dates rather than hard-coded strings.
- **Reasoning:** Financial dashboards break if data falls exclusively in the distant past. Using `subDays()` and `subMonths()`, the application guarantees that whenever it is opened, there is rich data populating the "This Month" vs "Last Month" calculation engines.

---

## Additional Notes

- **Scalability of the UI:** The UI uses Semantic HTML and is broken down into isolated components (`SummaryCards`, `TransactionList`, `Insights`). This means adding new widgets simply involves dropping a new component into the CSS Grid defined in `App.jsx`.
- **Role Management Simulation:** While true RBAC must inherently be handled on the backend via JWT scopes, I structurally mapped the frontend. The `Admin` logic purely prevents components from mounting (like the `TransactionForm`), guaranteeing that viewers are not shipped interactive edit experiences.
- **Future Enhancements:** If I were to expand this, I would replace the Context API with React Query to handle server state, integrate pagination for the transactions table to improve DOM node count when users have thousands of entries, and move the chart aggregation logic to a backend API to prevent heavy client-side `.reduce()` operations.
