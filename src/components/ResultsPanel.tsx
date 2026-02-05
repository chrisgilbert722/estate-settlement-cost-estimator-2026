import { EstateSettlementResult } from '../logic/estateSettlementCalculations';
interface ResultsPanelProps { result: EstateSettlementResult; }
const fmt = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
export default function ResultsPanel({ result }: ResultsPanelProps) {
    return (
        <div className="results-panel">
            <h2>Estimated Estate Settlement Cost</h2>
            <div className="hero-number">{fmt(result.totalCostLow)} – {fmt(result.totalCostHigh)}</div>
            <div className="hero-label">Total estimated settlement cost range</div>
            <div className="secondary-results">
                <div className="secondary-stat"><div className="stat-value">{fmt(result.legalCostLow)} – {fmt(result.legalCostHigh)}</div><div className="stat-label">Legal Fees</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.adminCostLow)} – {fmt(result.adminCostHigh)}</div><div className="stat-label">Admin Costs</div></div>
                <div className="secondary-stat"><div className="stat-value">{result.timelineComplexity}</div><div className="stat-label">Complexity</div></div>
            </div>
        </div>
    );
}
