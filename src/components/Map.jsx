import { useEffect, useRef } from 'react';
import L from 'leaflet';

const pin = L.divIcon({ className: 'pin', html: '<span></span>', iconSize: [28, 28], iconAnchor: [14, 28] });

// Pass onPick to let the user choose a location.
export default function Map({ position, onPick, className = 'map' }) {
  const box = useRef(null);
  const map = useRef(null);
  const marker = useRef(null);
  const pick = useRef(onPick);
  pick.current = onPick;

  useEffect(() => {
    const m = L.map(box.current, { scrollWheelZoom: false }).setView(position || [22.8245, 91.1015], position ? 14 : 11);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap' }).addTo(m);
    m.on('click', (e) => pick.current?.([+e.latlng.lat.toFixed(6), +e.latlng.lng.toFixed(6)]));
    map.current = m;
    const ro = new ResizeObserver(() => m.invalidateSize());
    ro.observe(box.current);
    return () => { ro.disconnect(); m.remove(); map.current = null; marker.current = null; };
  }, []);

  useEffect(() => {
    marker.current?.remove();
    marker.current = position ? L.marker(position, { icon: pin }).addTo(map.current) : null;
  }, [position]);

  return <div ref={box} className={className} />;
}
