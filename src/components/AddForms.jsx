import { useState } from 'react';
import { Plus } from 'lucide-react';
import Map from './Map.jsx';
import { types, upazilas, upazilaData } from '../data.js';

const Field = ({ label, full, children }) => (
  <label className={full ? 'field full' : 'field'}><span>{label}</span>{children}</label>
);
const TypeOptions = ({ skip }) => Object.entries(types).filter(([k]) => k !== skip).map(([k, v]) => <option key={k} value={k}>{v}</option>);
const UpazilaOptions = () => (<><option value="">উপজেলা বাছাই করুন</option>{upazilas.map((u) => <option key={u}>{u}</option>)}</>);
const read = (form) => Object.fromEntries([...new FormData(form)].filter(([k]) => k !== 'photo').map(([k, v]) => [k, v.trim()]));

export function GroundForm({ onAdd }) {
  const [upazila, setUpazila] = useState('');
  const [position, setPosition] = useState(null);
  const [photoCount, setPhotoCount] = useState(1);

  const submit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = read(form);
    if (!data.name) return;
    const photos = new FormData(form).getAll('photo').map((p) => p.trim()).filter(Boolean);
    onAdd({ id: Date.now(), ...data, lat: position?.[0] ?? null, lng: position?.[1] ?? null, photos });
    form.reset();
    setUpazila(''); setPosition(null); setPhotoCount(1);
  };

  return (
    <form className="form" onSubmit={submit}>
      <Field label="মাঠের নাম *"><input name="name" required placeholder="যেমন: মাইজদী ক্রিকেট গ্রাউন্ড" /></Field>
      <Field label="মাঠের ধরন *"><select name="type" required><TypeOptions /></select></Field>
      <Field label="উপজেলা *"><select name="upazila" required value={upazila} onChange={(e) => setUpazila(e.target.value)}><UpazilaOptions /></select></Field>
      <Field label="ইউনিয়ন"><select name="union" key={upazila}><option value="">ইউনিয়ন বাছাই করুন</option>{upazilaData[upazila]?.map((u) => <option key={u}>{u}</option>)}</select></Field>
      <Field label="ভাড়া / চার্জ"><input name="price" placeholder="৫০০ টাকা/ঘণ্টা" /></Field>
      <Field label="ফোন নম্বর"><input name="phone" type="tel" autoComplete="tel" placeholder="01XXXXXXXXX" /></Field>
      <Field label="সুবিধা (কমা দিয়ে)" full><input name="facilities" placeholder="লাইট, চেঞ্জিং রুম, পানি, পার্কিং" /></Field>
      <Field label="বিবরণ" full><textarea name="desc" rows="3" placeholder="মাঠ সম্পর্কে লিখুন..." /></Field>
      <fieldset className="field full">
        <legend>ছবির লিংক (সর্বোচ্চ ৬টা)</legend>
        {Array.from({ length: photoCount }, (_, i) => <input key={i} name="photo" type="url" aria-label={`ছবির লিংক ${i + 1}`} placeholder="https://i.ibb.co/example.jpg" />)}
        {photoCount < 6 && <button type="button" className="btn btn-ghost" onClick={() => setPhotoCount(photoCount + 1)}><Plus size={16} aria-hidden="true" />আরও ছবি</button>}
      </fieldset>
      <div className="field full">
        <span>লোকেশন (ম্যাপে ক্লিক করুন)</span>
        <Map position={position} onPick={setPosition} />
        {position && <small>বাছাই হয়েছে: {position.join(', ')}</small>}
      </div>
      <button className="btn btn-accent full">মাঠ অ্যাড করুন</button>
    </form>
  );
}

export function ChallengeForm({ onAdd }) {
  const submit = (e) => {
    e.preventDefault();
    const data = read(e.currentTarget);
    if (!data.teamName || !data.phone) return;
    onAdd({ id: Date.now(), ...data, status: 'open' });
    e.currentTarget.reset();
  };
  return (
    <form className="form" onSubmit={submit}>
      <Field label="আপনার টিমের নাম *"><input name="teamName" required placeholder="যেমন: মাইজদী স্ট্রাইকার্স" /></Field>
      <Field label="খেলার ধরন *"><select name="type" required><TypeOptions skip="other" /></select></Field>
      <Field label="উপজেলা *"><select name="upazila" required><UpazilaOptions /></select></Field>
      <Field label="ম্যাচের তারিখ"><input name="date" type="date" /></Field>
      <Field label="যোগাযোগ নম্বর *"><input name="phone" type="tel" autoComplete="tel" required placeholder="01XXXXXXXXX" /></Field>
      <Field label="মাঠের নাম (ঐচ্ছিক)"><input name="ground" placeholder="কোন মাঠে খেলতে চান" /></Field>
      <Field label="চ্যালেঞ্জ মেসেজ" full><textarea name="msg" rows="3" placeholder="আমরা শনিবার বিকেলে ম্যাচ খেলতে চাই..." /></Field>
      <button className="btn btn-accent full">চ্যালেঞ্জ পোস্ট করুন</button>
    </form>
  );
}
