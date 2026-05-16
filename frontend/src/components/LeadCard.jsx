const scoreColor = (s) => s >= 85 ? '#34d399' : s >= 65 ? '#fbbf24' : '#f87171';

const TAG_COLOR = {
  React: 'tag-blue', 'Node.js': 'tag-blue', Python: 'tag-teal', MongoDB: 'tag-teal',
  Figma: 'tag-pink', CSS: 'tag-pink', AWS: 'tag-blue', Docker: 'tag-teal', 'CI/CD': 'tag-teal',
  Vue: 'tag-blue', TypeScript: 'tag-blue', Go: 'tag-green', PostgreSQL: 'tag-green',
  TensorFlow: 'tag-yellow', Selenium: 'tag-gray',
};

export default function LeadCard({ lead, onClick }) {
  return (
    <div className="lead-card" onClick={onClick} style={{ cursor: 'pointer' }}>
      <div className="lead-name">{lead.name}</div>
      <div className="lead-meta">{lead.role}</div>
      {lead.tags?.length > 0 && (
        <div className="lead-tags">
          {lead.tags.map(t => (
            <span key={t} className={`tag ${TAG_COLOR[t] || 'tag-gray'}`}>{t}</span>
          ))}
        </div>
      )}
      <div className="lead-score">
        <span style={{ fontSize: 10, color: 'var(--muted)' }}>Fit</span>
        <div className="score-bar-wrap">
          <div
            className="score-bar"
            style={{ width: `${lead.fitScore}%`, background: scoreColor(lead.fitScore) }}
          />
        </div>
        <span className="score-label" style={{ color: scoreColor(lead.fitScore) }}>
          {lead.fitScore}
        </span>
      </div>
    </div>
  );
}
