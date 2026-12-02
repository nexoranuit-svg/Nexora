// Panneau « Pourquoi cette page ? » : rend le raisonnement du moteur visible
// (très utile pendant la démo devant le jury).
const LABELS = {
  commitment: 'Engagement (prix)',
  complexity: 'Complexité technique',
  socialProof: 'Preuve sociale',
  versatility: 'Polyvalence sportive',
  sizeCritical: 'Enjeu de taille',
  urgency: 'Urgence (promo)',
  eco: 'Données climat',
};

export default function WhyPanel({ profile, onClose }) {
  const { metrics, archetype, modules } = profile;
  return (
    <aside className="why" role="dialog" aria-label="Raisonnement du moteur">
      <button className="close" onClick={onClose} aria-label="Fermer">×</button>
      <p className="kicker">Archétype détecté</p>
      <h3>{archetype.label}</h3>
      <p>{archetype.pitch}</p>
      {Object.entries(metrics).map(([k, v]) => (
        <div key={k} className="metric">
          <span>{LABELS[k]}</span>
          <div className="w-bar"><i style={{ width: `${v * 100}%` }} /></div>
          <b>{Math.round(v * 100)}</b>
        </div>
      ))}
      <p className="kicker">Modules choisis, par pertinence</p>
      <ol>{modules.map((m) => <li key={m}>{m}</li>)}</ol>
    </aside>
  );
}
