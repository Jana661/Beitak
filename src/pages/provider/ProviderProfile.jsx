import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import {
  formatProviderCurrency,
  formatProviderDate,
} from "./providerMockData";

export default function ProviderProfile() {
  const {
    earningsByMonth,
    jobRequests,
    providerProfile,
    setProviderProfile,
    transactions,
  } = useOutletContext();
  const [saved, setSaved] = useState(false);

  const totalEarnings = earningsByMonth.reduce(
    (total, month) => total + month.amount,
    0,
  );
  const latestMonth = earningsByMonth[earningsByMonth.length - 1];
  const completedJobs = jobRequests.filter(
    (request) => request.status === "Completed",
  ).length;
  const maxMonthlyEarnings = Math.max(
    ...earningsByMonth.map((month) => month.amount),
    1,
  );

  const updateProfileField = (event) => {
    const { name, value } = event.target;
    setProviderProfile((currentProfile) => ({
      ...currentProfile,
      [name]: value,
    }));
    setSaved(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSaved(true);
  };

  return (
    <div className="provider-page">
      <header className="provider-page-header">
        <div>
          <h1>Profile &amp; Earnings</h1>
          <p>Keep your provider details up to date and review demo earnings.</p>
        </div>
      </header>

      <section className="provider-earnings-grid" aria-label="Earnings overview">
        <article className="provider-kpi-card">
          <p className="provider-kpi-label">Total Earnings</p>
          <p className="provider-kpi-value">
            {formatProviderCurrency(totalEarnings)}
          </p>
          <span className="provider-kpi-note">Mock data only</span>
        </article>
        <article className="provider-kpi-card">
          <p className="provider-kpi-label">This Month</p>
          <p className="provider-kpi-value">
            {formatProviderCurrency(latestMonth?.amount || 0)}
          </p>
          <span className="provider-kpi-note">
            {latestMonth?.month || "Current month"}
          </span>
        </article>
        <article className="provider-kpi-card">
          <p className="provider-kpi-label">Completed Jobs</p>
          <p className="provider-kpi-value">{completedJobs}</p>
          <span className="provider-kpi-note">From demo requests</span>
        </article>
      </section>

      <div className="provider-profile-grid">
        <section className="provider-card provider-profile-card">
          <div className="provider-card-header">
            <div>
              <h2 className="provider-card-title">Provider Profile</h2>
              <p className="provider-card-subtitle">
                Updates are shared across Provider pages until refresh.
              </p>
            </div>
          </div>

          {saved && (
            <p className="provider-alert provider-alert--success" role="status">
              Profile changes saved for this demo session.
            </p>
          )}

          <form className="provider-form-grid" onSubmit={handleSubmit}>
            <div className="provider-field">
              <label htmlFor="provider-full-name">Full name</label>
              <input
                id="provider-full-name"
                name="fullName"
                type="text"
                value={providerProfile.fullName}
                onChange={updateProfileField}
                className="provider-input"
                autoComplete="name"
                required
              />
            </div>
            <div className="provider-field">
              <label htmlFor="provider-email">Email address</label>
              <input
                id="provider-email"
                name="email"
                type="email"
                value={providerProfile.email}
                onChange={updateProfileField}
                className="provider-input"
                autoComplete="email"
                required
              />
            </div>
            <div className="provider-field">
              <label htmlFor="provider-phone">Phone number</label>
              <input
                id="provider-phone"
                name="phone"
                type="tel"
                value={providerProfile.phone}
                onChange={updateProfileField}
                className="provider-input"
                autoComplete="tel"
                required
              />
            </div>
            <div className="provider-field">
              <label htmlFor="provider-specialty">Specialty</label>
              <input
                id="provider-specialty"
                name="specialty"
                type="text"
                value={providerProfile.specialty}
                onChange={updateProfileField}
                className="provider-input"
                required
              />
            </div>
            <div className="provider-form-actions provider-field--full">
              <button
                type="submit"
                className="provider-button provider-button--primary"
              >
                Save Profile
              </button>
            </div>
          </form>
        </section>

        <section className="provider-card provider-chart-card">
          <div className="provider-card-header">
            <div>
              <h2 className="provider-card-title">Monthly Earnings</h2>
              <p className="provider-card-subtitle">Sample earnings in EGP</p>
            </div>
          </div>
          <div
            className="provider-chart"
            role="img"
            aria-label="Bar chart showing sample monthly earnings"
          >
            {earningsByMonth.map((month) => {
              const height = Math.max(
                8,
                (month.amount / maxMonthlyEarnings) * 100,
              );

              return (
                <div className="provider-chart-column" key={month.month}>
                  <span className="provider-chart-value">
                    {month.amount.toLocaleString("en-EG")}
                  </span>
                  <div className="provider-chart-track">
                    <div
                      className="provider-chart-bar"
                      style={{ height: `${height}%` }}
                    />
                  </div>
                  <span className="provider-chart-month">{month.month}</span>
                </div>
              );
            })}
          </div>
          <p className="provider-demo-note">
            Demonstration figures only; these are not real earnings.
          </p>
        </section>
      </div>

      <section className="provider-card provider-transactions-card">
        <div className="provider-card-header">
          <div>
            <h2 className="provider-card-title">Recent Transactions</h2>
            <p className="provider-card-subtitle">
              Example transaction history for the Provider demo.
            </p>
          </div>
        </div>
        <div className="provider-table-wrap">
          <table className="provider-table">
            <thead>
              <tr>
                <th scope="col">Transaction</th>
                <th scope="col">Customer</th>
                <th scope="col">Service</th>
                <th scope="col">Date</th>
                <th scope="col">Amount</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id}>
                  <td data-label="Transaction">
                    <strong>{transaction.id}</strong>
                  </td>
                  <td data-label="Customer">{transaction.customerName}</td>
                  <td data-label="Service">{transaction.service}</td>
                  <td data-label="Date">
                    {formatProviderDate(transaction.date)}
                  </td>
                  <td data-label="Amount">
                    {formatProviderCurrency(transaction.amount)}
                  </td>
                </tr>
              ))}
              {transactions.length === 0 && (
                <tr>
                  <td className="provider-empty-cell" colSpan="5">
                    No demo transactions to show.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
