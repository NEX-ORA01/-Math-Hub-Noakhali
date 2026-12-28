import { CalendarDays, MapPin, Phone, Trophy } from 'lucide-react';
import SpotlightCard from '../bits/SpotlightCard.jsx';
import { types } from '../data.js';

const facilitiesOf = (g) => (g.facilities || '').split(',').map((f) => f.trim()).filter(Boolean);

export function GroundCard({ g, onOpen }) {
  return (
    <SpotlightCard theme="light" spotlightColor="#10b981" className="card">
      <div className={`pitch pitch-${g.type}`}>
        {g.photos?.[0] && <img src={g.photos[0]} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none'; }} />}
        <span className="badge">{types[g.type] || g.type}</span>
      </div>
      <div className="card-body">
        <h3><button className="card-link" onClick={() => onOpen(g)}>{g.name}</button></h3>
        <p className="meta"><MapPin size={16} aria-hidden="true" />{g.upazila}{g.union && ` • ${g.union}`}</p>
        <ul className="tags">{facilitiesOf(g).slice(0, 3).map((f, i) => <li key={i}>{f}</li>)}</ul>
        {g.desc && <p className="desc">{g.desc}</p>}
        <div className="card-foot">
          <strong>{g.price || 'যোগাযোগ করুন'}</strong>
          {g.phone && <a className="btn btn-ghost" href={`tel:${g.phone}`}><Phone size={16} aria-hidden="true" />কল</a>}
        </div>
      </div>
    </SpotlightCard>
  );
}

export function ChallengeCard({ c }) {
  const past = c.date && new Date(`${c.date}T23:59:59`) < new Date();
  return (
    <SpotlightCard theme="light" spotlightColor="#f97316" className="card">
      <div className="card-body">
        <span className={past ? 'open past' : 'open'}><Trophy size={14} aria-hidden="true" />{past ? 'তারিখ পার হয়েছে' : 'খোলা চ্যালেঞ্জ'}</span>
        <h3>{c.teamName}</h3>
        <p className="meta">{types[c.type] || c.type}</p>
        <p className="meta"><MapPin size={16} aria-hidden="true" />{c.upazila}{c.ground && ` • ${c.ground}`}</p>
        {c.date && <p className="meta"><CalendarDays size={16} aria-hidden="true" />{new Date(`${c.date}T00:00`).toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' })}</p>}
        {c.msg && <p className="msg">{c.msg}</p>}
        <a className="btn btn-accent" href={`tel:${c.phone}`}><Phone size={18} aria-hidden="true" />{c.phone}</a>
      </div>
    </SpotlightCard>
  );
}
