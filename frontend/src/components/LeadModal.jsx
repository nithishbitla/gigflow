import { useState } from 'react';

const STAGES = ['Applied', 'Screening', 'Interview', 'Offer', 'Hired', 'Rejected'];

export default function LeadModal({ lead, onClose, onStageChange, onAddNote, onCreateLead }) {
  const isNew = !lead;
  const [stage,   setStage]   = useState(lead?.stage || 'Applied');
  const [note,    setNote]    = useState('');
  const [form,    setForm]    = useState({ name: '', role: '', email: '', source: 'LinkedIn' });
  const [saving,  setSaving]  = useState(false);
  const [success, setSuccess] = useState('');

  const handleSave = async () => {
    setSaving(true);
    try {
      if (isNew) {
        await onCreateLead({ ...form, stage, fitScore: Math.floor(50 + Math.random() * 40) });
        setSuccess('Lead created!');
      } else {
        if (stage !== lead.stage) await onStageChange(lead._id, stage);
        if (note.trim()) await onAddNote(lead._id, note.trim());
        setSuccess('Updated!');
      }
      setTimeout(onClose, 900);
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-bg open" onClick={(e) => e.target.classList.contains('modal-bg') && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <div className="modal-title">{isNew ? 'Add New Lead' : lead.name}</div>
          <div className="close-btn" onClick={onClose}>✕</div>
        </div>

        {isNew ? (
          <>
            {['name', 'email', 'role'].map(f => (
              <div key={f} className="modal-section">
                <div className="modal-label">{f}</div>
                <input
                  value={form[f]} placeholder={f}
                  onChange={e => setForm(p => ({ ...p, [f]: e.target.value }))}
                  style={{
                    width: '100%', background: 'var(--glass)', border: '1px solid var(--glass-border)',
                    borderRadius: 8, padding: '10px 14px', color: 'var(--text)', fontSize: 13,
                    outline: 'none', fontFamily: 'DM Sans, sans-serif',
                  }}
                />
              </div>
            ))}
            <div className="modal-section">
              <div className="modal-label">Source</div>
              <select
                value={form.source} onChange={e => setForm(p => ({ ...p, source: e.target.value }))}
                style={{
                  width: '100%', background: 'var(--glass)', border: '1px solid var(--glass-border)',
                  borderRadius: 8, padding: '10px 14px', color: 'var(--text)', fontSize: 13,
                  outline: 'none', fontFamily: 'DM Sans, sans-serif',
                }}
              >
                {['LinkedIn','Referral','Indeed','Direct','Other'].map(s =>
                  <option key={s} value={s}>{s}</option>
                )}
              </select>
            </div>
          </>
        ) : (
          <>
            <div className="modal-section">
              <div className="modal-label">Role</div>
              <div className="modal-value">{lead.role}</div>
            </div>
            <div className="modal-section">
              <div className="modal-label">Fit Score</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div className="score-bar-wrap" style={{ flex: 1, height: 6 }}>
                  <div className="score-bar" style={{ width: `${lead.fitScore}%`, background: '#34d399' }} />
                </div>
                <span style={{ fontWeight: 700 }}>{lead.fitScore}/100</span>
              </div>
            </div>
          </>
        )}

        {/* Stage selector */}
        <div className="modal-section">
          <div className="modal-label">Stage</div>
          <div className="stage-select-row">
            {STAGES.map(s => (
              <button
                key={s}
                className={`stage-btn ${stage === s ? 'sel' : ''}`}
                onClick={() => setStage(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {!isNew && (
          <div className="modal-section">
            <div className="modal-label">Add Note</div>
            <textarea
              className="notes-area"
              value={note}
              onChange={e => setNote(e.target.value)}
              placeholder="Add a note about this candidate…"
            />
          </div>
        )}

        {success && (
          <p style={{ color: 'var(--success)', fontSize: 13, textAlign: 'center' }}>{success}</p>
        )}

        <div className="modal-actions">
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
            {saving ? 'Saving…' : isNew ? 'Create Lead' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
}
