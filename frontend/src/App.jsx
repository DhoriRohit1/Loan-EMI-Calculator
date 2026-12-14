import { useMemo, useState } from 'react';

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0,
});

function calculateEmi(principal, annualRate, months) {
  const monthlyRate = annualRate / 12 / 100;
  if (monthlyRate === 0) return principal / months;
  const factor = (1 + monthlyRate) ** months;
  return principal * monthlyRate * factor / (factor - 1);
}

export default function App() {
  const [amount, setAmount] = useState('500000');
  const [rate, setRate] = useState('8.5');
  const [tenure, setTenure] = useState('5');
  const [tenureUnit, setTenureUnit] = useState('years');

  const errors = useMemo(() => {
    const next = {};
    const p = Number(amount);
    const r = Number(rate);
    const t = Number(tenure);
    if (amount.trim() === '' || !Number.isFinite(p) || p <= 0) next.amount = 'Enter a loan amount greater than ₹0.';
    if (rate.trim() === '' || !Number.isFinite(r) || r < 0 || r > 100) next.rate = 'Enter an annual rate between 0% and 100%.';
    if (tenure.trim() === '' || !Number.isInteger(t) || t <= 0) next.tenure = 'Enter a whole number greater than 0.';
    else if ((tenureUnit === 'years' && t > 40) || (tenureUnit === 'months' && t > 480)) next.tenure = 'Maximum tenure is 40 years (480 months).';
    return next;
  }, [amount, rate, tenure, tenureUnit]);

  const result = useMemo(() => {
    if (Object.keys(errors).length) return null;
    const principal = Number(amount);
    const months = Number(tenure) * (tenureUnit === 'years' ? 12 : 1);
    const emi = calculateEmi(principal, Number(rate), months);
    const total = emi * months;
    return { emi, interest: total - principal, total, months };
  }, [amount, rate, tenure, tenureUnit, errors]);

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="EMIwise home"><span className="brand-mark">₹</span> EMIwise</a>
        <span className="topbar-note">Simple borrowing, clearer planning</span>
      </header>

      <section className="intro" id="home">
        <span className="eyebrow">PLAN WITH CONFIDENCE</span>
        <h1>Loan EMI Calculator</h1>
        <p>Estimate your monthly payments and understand the total cost of your loan.</p>
      </section>

      <section className="calculator" aria-label="Loan EMI calculator">
        <div className="form-panel">
          <div className="panel-heading">
            <div><span className="step-label">YOUR LOAN DETAILS</span><h2>Set your numbers</h2></div>
            <span className="edit-icon" aria-hidden="true">✎</span>
          </div>

          <div className="field-group">
            <label htmlFor="amount">Loan amount</label>
            <div className={`input-wrap ${errors.amount ? 'invalid' : ''}`}>
              <span className="prefix">₹</span>
              <input id="amount" type="number" min="1" step="1000" value={amount} onChange={e => setAmount(e.target.value)} aria-invalid={!!errors.amount} aria-describedby={errors.amount ? 'amount-error' : undefined} />
            </div>
            {errors.amount && <p className="error" id="amount-error">{errors.amount}</p>}
            <div className="range-labels"><span>₹1,000</span><span>₹1,00,00,000</span></div>
            <input className="range" aria-label="Loan amount slider" type="range" min="1000" max="10000000" step="1000" value={Math.min(10000000, Math.max(1000, Number(amount) || 1000))} onChange={e => setAmount(e.target.value)} />
          </div>

          <div className="field-group">
            <label htmlFor="rate">Annual interest rate</label>
            <div className={`input-wrap ${errors.rate ? 'invalid' : ''}`}>
              <input id="rate" type="number" min="0" max="100" step="0.1" value={rate} onChange={e => setRate(e.target.value)} aria-invalid={!!errors.rate} aria-describedby={errors.rate ? 'rate-error' : undefined} />
              <span className="suffix">% <small>p.a.</small></span>
            </div>
            {errors.rate && <p className="error" id="rate-error">{errors.rate}</p>}
            <div className="range-labels"><span>0%</span><span>100%</span></div>
            <input className="range" aria-label="Interest rate slider" type="range" min="0" max="30" step="0.1" value={Math.min(30, Math.max(0, Number(rate) || 0))} onChange={e => setRate(e.target.value)} />
          </div>

          <div className="field-group last-field">
            <div className="label-row"><label htmlFor="tenure">Loan tenure</label><div className="unit-toggle" role="group" aria-label="Tenure unit"><button type="button" className={tenureUnit === 'years' ? 'selected' : ''} onClick={() => setTenureUnit('years')} aria-pressed={tenureUnit === 'years'}>Years</button><button type="button" className={tenureUnit === 'months' ? 'selected' : ''} onClick={() => setTenureUnit('months')} aria-pressed={tenureUnit === 'months'}>Months</button></div></div>
            <div className={`input-wrap ${errors.tenure ? 'invalid' : ''}`}>
              <input id="tenure" type="number" min="1" max={tenureUnit === 'years' ? '40' : '480'} step="1" value={tenure} onChange={e => setTenure(e.target.value)} aria-invalid={!!errors.tenure} aria-describedby={errors.tenure ? 'tenure-error' : undefined} />
              <span className="suffix">{tenureUnit === 'years' ? 'Yr' : 'Mo'}</span>
            </div>
            {errors.tenure && <p className="error" id="tenure-error">{errors.tenure}</p>}
          </div>
          <p className="helper">Adjust any value to instantly update your estimate.</p>
        </div>

        <aside className="result-panel" aria-live="polite">
          <div className="result-top"><span className="step-label">YOUR ESTIMATED PAYMENT</span><span className="sparkle" aria-hidden="true">✦</span></div>
          {result ? <>
            <p className="result-caption">Monthly EMI</p>
            <div className="emi-value">{currency.format(result.emi)}<span>/mo</span></div>
            <div className="result-divider" />
            <div className="result-row"><span>Total interest</span><strong>{currency.format(result.interest)}</strong></div>
            <div className="result-row"><span>Total repayment</span><strong>{currency.format(result.total)}</strong></div>
            <div className="result-row"><span>Number of payments</span><strong>{result.months} months</strong></div>
            <div className="breakdown">
              <div className="breakdown-heading"><span>Repayment breakdown</span><span>{Math.round((Number(amount) / result.total) * 100)}% principal</span></div>
              <div className="bar" role="img" aria-label={`${Math.round((Number(amount) / result.total) * 100)} percent principal and ${Math.round((result.interest / result.total) * 100)} percent interest`}><span style={{ width: `${(Number(amount) / result.total) * 100}%` }} /></div>
              <div className="legend"><span><i className="dot principal-dot" />Principal</span><span><i className="dot interest-dot" />Interest</span></div>
            </div>
            <p className="disclaimer">This is an estimate for planning purposes. Your lender's final EMI may vary due to fees, rounding and loan terms.</p>
          </> : <div className="empty-result"><span className="empty-icon">₹</span><h3>Enter valid loan details</h3><p>Fix the highlighted fields to see your EMI estimate.</p></div>}
        </aside>
      </section>
      <footer>Made for smarter financial planning <span>•</span> EMI estimates are not a loan offer.</footer>
    </main>
  );
}
