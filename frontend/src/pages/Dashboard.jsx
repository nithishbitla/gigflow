import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useLeads } from '../hooks/useLeads';
import LeadCard   from '../components/LeadCard';
import StatsCard  from '../components/StatsCard';
import LeadModal  from '../components/LeadModal';

const STAGES = ['Applied', 'Screening', 'Interview', 'Offer', 'Hired'];

export default function Dashboard() {
  const [stats, setStats]         = useState(null);
  const [selectedLead, setSelect] = useState(null);
  const { leads, loading, updateStage, addNote, createLead } = useLeads();

  useEffect(() => {
    api.get('/stats').then(r => setStats(r.data)).catch(console.error);
  }, []);

  const byStage = (stage) => leads.filter(l => l.stage === stage);

  return (
    <div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontFamily: 'Syne,sans-serif', fontSize: 22, fontWeight: 700 }}>
          Smart Leads Dashboard
        </h1>
        <button className="btn btn-primary" onClick={() => setSelect('new')}>+ Add Lead</button>
      </div>

      {/* Stats Row */}
      {stats && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
          <StatsCard label="Total Leads"     value={stats.totalLeads}      sub={`↑ Growing`}          color="#6C63FF" />
          <StatsCard label="In Pipeline"     value={stats.pipelineCount}   sub="Active candidates"    color="#22d3ee" />
          <StatsCard label="Interviews"      value={stats.interviewCount}  sub="This stage"           color="#f472b6" />
          <StatsCard label="Hired"           value={stats.hiredThisMonth}  sub={`Avg fit: ${stats.avgFitScore}`} color="#f59e0b" />
        </div>
      )}

      {/* Kanban Pipeline */}
      <div>
        <h2 style={{ fontFamily: 'Syne,sans-serif', fontSize: 15, fontWeight: 700, marginBottom: 14 }}>
          Hiring Pipeline
        </h2>
        {loading ? (
          <p style={{ color: 'var(--muted)' }}>Loading…</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 12 }}>
            {STAGES.map((stage, i) => (
              <div key={stage} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div className={`col-header col-${i}`}>
                  <span className="col-title">{stage}</span>
                  <span className="col-count">{byStage(stage).length}</span>
                </div>
                {byStage(stage).map(lead => (
                  <LeadCard key={lead._id} lead={lead} onClick={() => setSelect(lead)} />
                ))}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lead Modal */}
      {selectedLead && (
        <LeadModal
          lead={selectedLead === 'new' ? null : selectedLead}
          onClose={() => setSelect(null)}
          onStageChange={updateStage}
          onAddNote={addNote}
          onCreateLead={createLead}
        />
      )}
    </div>
  );
}
