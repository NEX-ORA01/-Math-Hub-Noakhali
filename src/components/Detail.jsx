import { useEffect, useRef } from 'react';
import { ExternalLink, Phone, X } from 'lucide-react';
import Map from './Map.jsx';
import { types } from '../data.js';

export default function Detail({ ground: g, onClose }) {
  const ref = useRef(null);
  useEffect(() => { if (!ref.current.open) ref.current.showModal(); }, []);
  const hasLocation = g.lat && g.lng;
  return (
    <dialog ref={ref} className="detail" onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()} aria-labelledby="detail-title">
      <div className="detail-inner">
        <button className="icon-btn close" onClick={() => ref.current.close()} aria-label="বন্ধ করুন"><X /></button>
        <h2 id="detail-title">{g.name}</h2>
        {g.photos?.length > 0 && (
          <div className="photos">{g.photos.map((p, i) => <img key={i} src={p} alt={`${g.name} ছবি ${i + 1}`} onError={(e) => { e.currentTarget.style.display = 'none'; }} />)}</div>
        )}
        <dl>
          <dt>ধরন</dt><dd>{types[g.type] || g.type}</dd>
          <dt>ঠিকানা</dt><dd>{g.upazila}{g.union && `, ${g.union}`}</dd>
          <dt>ভাড়া</dt><dd>{g.price || 'যোগাযোগ করুন'}</dd>
          <dt>সুবিধা</dt><dd>{g.facilities || 'নেই'}</dd>
          <dt>বিবরণ</dt><dd>{g.desc || 'নেই'}</dd>
        </dl>
        {hasLocation && (
          <>
            <Map position={[g.lat, g.lng]} className="map map-sm" />
            <a className="text-link" href={`https://www.google.com/maps?q=${g.lat},${g.lng}`} target="_blank" rel="noreferrer">Google Maps-এ খুলুন <ExternalLink size={14} aria-hidden="true" /></a>
          </>
        )}
        {g.phone && <a className="btn btn-accent wide" href={`tel:${g.phone}`}><Phone size={18} aria-hidden="true" />{g.phone}</a>}
      </div>
    </dialog>
  );
}
