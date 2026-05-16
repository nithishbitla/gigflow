import { useState } from 'react';
import { useLeads } from '../hooks/useLeads';
import LeadModal from '../components/LeadModal';

const STAGES = ['Applied', 'Screening', 'Interview', 'Offer', 'Hired', 'Rejected'];

export default function Leads() {
  const [filters, setFilters]     = useState({});
  const [selected, setSelected]   = useState(null);
  const { leads, total, loading, updateStage, addNote, createLead, deleteLead } = useLeads(filters);

  const scoreColor = (s) => s >= 85 ? '#34d399' : s >= 65 ? '#fbbf24' : '#f87171';

  return (
    <div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontFamily: 'Syne,sans-serif', fontSize: 22, fontWeight: 700 }}>All Leads</h1>
          <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 4 }}>{total} candidates total</p>
        </div>
        <button className="btn btn-primary" onClick={() => setSelected('new')}>+ Add Lead</button>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <input
          placeholder="Search name or role…"
          onChange={e => setFilters(f => ({ ...f, search: e.target.value || undefined }))}
          style={{
            background: 'var(--glass)', border: '1px solid var(--glass-border)',
            borderRadius: 8, padding: '8px 14px', color: 'var(--text)',
            fontSize: 13, outline: 'none', width: 220,
          }}
        />
        <select
          onChange={e => setFilters(f => ({ ...f, stage: e.target.value || undefined }))}
          style={{
            background: 'var(--glass)', border: '1px solid var(--glass-border)',
            borderRadius: 8, padding: '8px 14px', color: 'var(--text)', fontSize: 13, outline: 'none',
          }}
        >
          <option value="">All Stages</option>
          {STAGES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <select
          onChange={e => setFilters(f => ({ ...f, source: e.target.value || undefined }))}
          style={{
            background: 'var(--glass)', border: '1px solid var(--glass-border)',
            borderRadius: 8, padding: '8px 14px', color: 'var(--text)', fontSize: 13, outline: 'none',
          }}
        >
          <option value="">All Sources</option>
          {['LinkedIn','Referral','Indeed','Direct','Other'].map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {/* Table */}
      {loading ? (
        <p style={{ color: 'var(--muted)' }}>Loading…</p>
      ) : (
        <div style={{
          background: 'var(--glass)', border: '1px solid var(--glass-border)',
          borderRadius: 14, overflow: 'hidden',
        }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.02)' }}>
                {['Name', 'Role', 'Source', 'Stage', 'Fit Score', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '12px 16px', textAlign: 'left', color: 'var(--muted)', fontWeight: 500, fontSize: 11, textTransform: 'uppercase', letterSpacing: '.8px' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {leads.map((lead, i) => (
                <tr
                  key={lead._id}
                  style={{
                    borderBottom: i < leads.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                    transition: 'background .15s', cursor: 'pointer',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  onClick={() => setSelected(lead)}
                >
                  <td style={{ padding: '12px 16px', fontWeight: 600 }}>{lead.name}</td>
                  <td style={{ padding: '12px 16px', color: 'var(--muted)' }}>{lead.role}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={{ fontSize: 11, padding: '3px 8px', borderRadius: 20, background: 'var(--glass)', border: '1px solid var(--glass-border)' }}>
                      {lead.source}
                    </span>
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={{
                      fontSize: 11, padding: '3px 10px', borderRadius: 20, fontWeight: 600,
                      background: lead.stage === 'Hired' ? 'rgba(52,211,153,.15)' : lead.stage === 'Rejected' ? 'rgba(248,113,113,.15)' : 'rgba(108,99,255,.12)',
                      color: lead.stage === 'Hired' ? '#34d399' : lead.stage === 'Rejected' ? '#f87171' : '#a5b4fc',
                    }}>
                      {lead.stage}
                    </span>
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 60, height: 4, background: 'rgba(255,255,255,.08)', borderRadius: 2, overflow: 'hidden' }}>
                        <div style={{ width: `${lead.fitScore}%`, height: '100%', background: scoreColor(lead.fitScore), borderRadius: 2 }} />
                      </div>
                      <span style={{ color: scoreColor(lead.fitScore), fontWeight: 600 }}>{lead.fitScore}</span>
                    </div>
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <button
                      className="btn"
                      style={{ fontSize: 11, padding: '4px 12px', color: 'var(--danger)', borderColor: 'rgba(248,113,113,.3)' }}
                      onClick={e => { e.stopPropagation(); if (confirm('Archive this lead?')) deleteLead(lead._id); }}
                    >
                      Archive
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {leads.length === 0 && (
            <p style={{ padding: 32, textAlign: 'center', color: 'var(--muted)' }}>No leads found.</p>
          )}
        </div>
      )}

      {selected && (
        <LeadModal
          lead={selected === 'new' ? null : selected}
          onClose={() => setSelected(null)}
          onStageChange={updateStage}
          onAddNote={addNote}
          onCreateLead={createLead}
        />
      )}
    </div>
  );
}
