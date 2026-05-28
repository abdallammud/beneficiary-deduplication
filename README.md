# WFP Aid Delivery Cycle & Deduplication Dashboard

A high-fidelity, interactive, and offline-capable operational dashboard built for the **World Food Programme (WFP)**. This tool tracks beneficiary aid delivery cycles, calculates real-time completion rates per region, flags logistics delays using dynamic date simulations, and identifies potential duplicate payout conflicts.

---

## 🌍 The Humanitarian Challenge (WFP Context)

In large-scale humanitarian aid distributions (such as food baskets or unconditional cash transfers), WFP field operations face two primary logistical and integrity challenges:

1. **Beneficiary Deduplication (Risk Control)**  
   Multiple registrations (intentional or accidental) lead to duplicate payouts, diverting finite resources from other families in need. The system must quickly identify potential conflict cases—such as beneficiaries registered multiple times in the same area—before disbursements are finalized.
   
2. **Aid Delivery Cycle Tracking (Logistics Performance)**  
   Assistance must be delivered according to scheduled cycles. If a delivery date passes and status is still not marked as "delivered," it represents a bottleneck (supply chain failure, localized conflict, or transit block). Field managers need a dashboard that instantly flags overdue records dynamically to dispatch rapid troubleshooting teams.

This dashboard provides an elegant, zero-dependency solution to tackle both issues using real-time synthetic beneficiary data from Somali hubs.

---

## ⚡ Core Features

- **Dual-Loading Data Core**: Fully resilient. It attempts to fetch the local CSV dataset. If running offline or directly from the filesystem (via `file://` protocol under CORS browser restrictions), it automatically falls back to an embedded string of the Somali beneficiary dataset inside `app.js` with zero interruption.
- **Interactive "Today" Date Simulator**: Operations dates span between January and August 2025. Rather than using the current computer date (which makes all historical data overdue), the console features a date picker to simulate any given point in time and test how many deliveries are flagged as "overdue" dynamically.
- **Geographic Area Summary Ledger**: Automatically aggregates operational metrics by region showing:
  `Area | Total Beneficiaries | Delivered | Pending | Overdue | Completion %`
- **Dynamic Completion Charts**: Integrates horizontal bar charts using **Chart.js** displaying Completion % by region with rounded gradient bars, complete with custom styled HTML tooltips showing cycle progress counts.
- **Conflict Deduplication Detector**: Automatically flags duplicate registrations where the *same beneficiary name* is registered *multiple times in the same operational area*, accompanied by hover warnings.
- **Flexible Record Explorer**: Paginated log featuring multi-column sorting (by ID, Name, Date, Area, or Status), instant text search, and checkboxes to isolate duplicate conflicts only.
- **Theme Engine**: Complete CSS Custom Property-driven Dark and Light themes that instantly switch the entire app's visual mode, automatically adapting system scrollbars and canvas colors to maintain high contrast.
- **Custom CSV Loader**: Allows field offices to drop any custom CSV that complies with the schema (`ID,name,area,enrolment_date,delivery_date,status`) to instantly visualize localized metrics.

---

## 🛠️ Technology Stack

1. **HTML5**: Semantic tags, accessible forms, structural grids, and embedded high-definition inline SVGs.
2. **Vanilla CSS3**: Pure CSS variables, modern glassmorphic blur filters, custom scrollbar rules, flexboxes, responsive CSS grids, and smooth hardware-accelerated animations.
3. **JavaScript (ES6+)**: Custom RFC 4180-compliant CSV parser, memory-efficient filter-sort loops, state managers, and DOM update mechanisms.
4. **Chart.js (v4.x)**: Responsive HTML5 canvas-based chart library.

---

## 🚀 How to Run the Project

This project is built to be extremely lightweight and requires **zero installations, compilers, or build pipelines**.

### Option A: Standard Launch (Fastest & Zero Setup)
1. Double-click the `index.html` file to open it directly in any modern browser (Chrome, Edge, Safari, Firefox).
2. The dashboard will automatically detect that it's running via `file://` and load the pre-compiled Somali synthetic data.

### Option B: Local Web Server (For fetching the CSV dynamically)
If you want the browser to fetch the `.csv` file directly from the filesystem, run a local development server.

**Using Python (Pre-installed on macOS/Linux):**
Open your terminal inside the project directory and run:
```bash
python3 -m http.server 8000
```
Then visit: `http://localhost:8000`

**Using Node.js:**
If you have npm installed, you can launch a dev server using:
```bash
npx serve .
```

---

## 📊 Operational Data Schema

The CSV parser expects a comma-separated values file containing:

| Column | Data Type | Description |
| :--- | :--- | :--- |
| **ID** | Integer | Unique identifier of the beneficiary record. |
| **name** | String | Full name of the beneficiary (e.g., Somali names like `Abdi Farah`). |
| **area** | String | Geographical operational area (e.g., Mogadishu, Hargeisa, Garowe, Kismayo). |
| **enrolment_date** | Date (YYYY-MM-DD) | Date the beneficiary was enrolled into the aid cycle. |
| **delivery_date** | Date (YYYY-MM-DD) | Planned delivery date for the food/cash entitlement. |
| **status** | String | Original status: `delivered`, `pending`, or `overdue`. |

---

## 📁 Project Structure

```text
beneficiary-deduplication/
├── index.html                                        # Semantic markup & UI skeleton
├── styles.css                                        # Modern CSS variables, glassmorphic layout & styles
├── app.js                                            # CSV parser, statistics aggregator, filters & Chart.js controls
├── README.md                                         # Operational & technical documentation
└── Synthetic Beneficiary Data (Somali Names)...csv # Base dataset containing 302 beneficiary logs
```
