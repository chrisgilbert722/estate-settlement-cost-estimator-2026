import { EstateSettlementInput } from '../logic/estateSettlementCalculations';

interface InputCardProps { inputs: EstateSettlementInput; setInputs: React.Dispatch<React.SetStateAction<EstateSettlementInput>>; }

export default function InputCard({ inputs, setInputs }: InputCardProps) {
    return (
        <div className="card">
            <div className="input-grid">
                <div className="input-group"><label>Estate Value Range</label>
                    <select value={inputs.estateValueRange} onChange={e => setInputs(prev => ({ ...prev, estateValueRange: e.target.value }))}>
                        <option value="under-100k">Under $100,000</option>
                        <option value="100k-500k">$100,000 – $500,000</option>
                        <option value="500k-1m">$500,000 – $1,000,000</option>
                        <option value="1m-3m">$1,000,000 – $3,000,000</option>
                        <option value="3m-plus">$3,000,000+</option>
                    </select>
                </div>
                <div className="input-group"><label>Probate Required</label>
                    <select value={inputs.probateRequired} onChange={e => setInputs(prev => ({ ...prev, probateRequired: e.target.value }))}>
                        <option value="yes">Yes</option>
                        <option value="no">No (Trust-Based Estate)</option>
                    </select>
                </div>
                <div className="input-group"><label>State Cost Tier</label>
                    <select value={inputs.stateOfResidence} onChange={e => setInputs(prev => ({ ...prev, stateOfResidence: e.target.value }))}>
                        <option value="low-cost">Low Cost State</option>
                        <option value="average">Average Cost State</option>
                        <option value="high-cost">High Cost State</option>
                        <option value="very-high-cost">Very High Cost State (CA, NY, etc.)</option>
                    </select>
                </div>
                <div className="input-group"><label>Attorney Involvement</label>
                    <select value={inputs.attorneyInvolvement} onChange={e => setInputs(prev => ({ ...prev, attorneyInvolvement: e.target.value }))}>
                        <option value="none">None (Self-Administered)</option>
                        <option value="limited">Limited Consultation</option>
                        <option value="standard">Standard Representation</option>
                        <option value="full">Full Representation</option>
                        <option value="complex">Complex Estate Litigation</option>
                    </select>
                </div>
                <div className="input-group"><label>Executor Compensation</label>
                    <select value={inputs.executorCompensation} onChange={e => setInputs(prev => ({ ...prev, executorCompensation: e.target.value }))}>
                        <option value="waived">Waived (Family Member)</option>
                        <option value="minimal">Minimal</option>
                        <option value="standard">Standard</option>
                        <option value="statutory-max">Statutory Maximum</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
