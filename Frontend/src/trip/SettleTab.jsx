import { money } from "../config"

const SettleTab = ({ summary }) => (
  <div>
    <h2>Who pays whom</h2>
    {summary.transfers.length === 0 ? <p className="muted">All settled, nobody owes anything.</p> : (
      <ul>
        {summary.transfers.map((t, i) => (
          <li key={i}><strong>{t.from}</strong> pays <strong>{t.to}</strong> {money(t.amount)}</li>
        ))}
      </ul>
    )}

    <h2>Balances</h2>
    <table>
      <thead><tr><th>Person</th><th className="right">Paid</th><th className="right">Balance</th></tr></thead>
      <tbody>
        {summary.balances.map((b) => (
          <tr key={b.id}>
            <td>{b.name}</td>
            <td className="right">{money(b.paid)}</td>
            <td className={`right ${b.net < 0 ? "danger" : ""}`}>{b.net > 0 ? "gets back " : b.net < 0 ? "owes " : ""}{money(Math.abs(b.net))}</td>
          </tr>
        ))}
      </tbody>
    </table>

    <h2>By category</h2>
    {Object.keys(summary.byCategory).length === 0 ? <p className="muted">Nothing spent yet.</p> : (
      <table>
        <tbody>
          {Object.entries(summary.byCategory).map(([c, n]) => (
            <tr key={c}><td>{c}</td><td className="right">{money(n)}</td></tr>
          ))}
        </tbody>
      </table>
    )}
  </div>
)

export default SettleTab
