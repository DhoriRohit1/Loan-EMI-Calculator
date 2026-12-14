# Loan EMI Calculator

A responsive React + Vite loan EMI calculator. Enter a principal amount, annual interest rate and tenure to estimate the monthly EMI, total interest and total repayment.

## Features
- Live EMI calculation using the reducing-balance formula.
- Supports tenure in years or months.
- Validates positive loan amount, 0–100% annual interest, and whole-number tenure (up to 40 years).
- Handles 0% interest without division-by-zero errors.
- INR formatting with Indian digit grouping.
- Responsive layout, range controls, accessible labels and inline validation messages.

## Run locally

Requires Node.js 18 or later.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production build:

```bash
npm run build
npm run preview
```

## EMI formula

For principal `P`, monthly interest rate `r` (annual rate / 12 / 100), and number of monthly payments `n`:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

When `r = 0`, `EMI = P / n`.

`Total repayment = EMI × n` and `Total interest = Total repayment − P`.

## Notes

This tool provides an estimate for planning only. Lender fees, insurance, payment dates, rate changes and rounding policies can affect the final repayment schedule.
