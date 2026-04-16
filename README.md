# Tax Loss Harvesting Dashboard

A responsive React-based dashboard that simulates a **Tax Loss Harvesting tool**.
Built as part of a frontend assignment to demonstrate UI development, state management, and handling business logic.

---

## Overview

This project allows users to:

* View their **capital gains before harvesting**
* Select assets (crypto holdings) to simulate selling
* Instantly see how their **capital gains change after harvesting**
* Understand potential **tax savings**

The goal is to replicate a real-world financial dashboard with clean UI and accurate calculations.

---

## Tech Stack

* React
* Tailwind CSS
* Mock APIs using Promises

---

## Features

### 1. Capital Gains Dashboard

* Displays:

  * Short-term gains (STCG)
  * Long-term gains (LTCG)
  * Net gains (profits - losses)
  * Total realised capital gains

### 2. After Harvesting Simulation

* Updates dynamically based on selected assets
* Recalculates:

  * Profits
  * Losses
  * Net gains
* Shows:

  * **"You're going to save ₹X"** if gains reduce

### 3. Holdings Table

* Displays all assets with:

  * Holdings
  * Current price
  * Gains (STCG & LTCG)
* Features:

  * Row selection via checkbox
  * Select all functionality
  * Real-time updates on selection

### 4. Sorting

* Sort assets based on:

  * Highest gains
  * Highest losses

### 5. Theme Support

* Dark / Light mode toggle using Tailwind

### 6. UX Enhancements

* Hover tooltip ("How it works")
* Smooth UI transitions
* Loading states for mock APIs

---

## Core Logic

* Gains are categorized as:

  * **Profit** → if value > 0
  * **Loss** → if value < 0

* Calculations:

  * Net Gain = `profits - losses`
  * Total Gain = `STCG net + LTCG net`

* On selecting an asset:

  * Its gains are added to the totals accordingly
  * UI updates instantly

---

## API Mocking

Instead of real APIs, the app simulates API calls using Promises:

* Holdings API → returns list of assets
* Capital Gains API → returns initial gains data

This allows:

* Async data handling
* Loading states
* Realistic frontend behavior

---

## Setup Instructions

1. Clone the repository

```bash
git clone <your-repo-link>
cd <project-folder>
```

2. Install dependencies

```bash
npm install
```

3. Run the development server

```bash
npm run dev
```

4. Open in browser

```
http://localhost:5173
```

---

## Assumptions

* API data is static and mocked
* No backend or authentication required
* Currency formatting is simplified
* Sorting is based on combined gains (STCG + LTCG)