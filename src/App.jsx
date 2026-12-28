import { useEffect, useState } from 'react';
import { LandPlot, Plus, Search, Swords } from 'lucide-react';
import Aurora from './bits/Aurora.jsx';
import BlurText from './bits/BlurText.jsx';
import CountUp from './bits/CountUp.jsx';
import ClickSpark from './bits/ClickSpark.jsx';
import { GroundCard, ChallengeCard } from './components/Cards.jsx';
import Detail from './components/Detail.jsx';
import { GroundForm, ChallengeForm } from './components/AddForms.jsx';
import useStored from './useStored.js';
import { bn, defaultChallenges, defaultGrounds, types, upazilas, upazilaData } from './data.js';

const noFilter = { upazila: '', union: '', type: '', keyword: '' };
const goTo = (id) => document.getElementById(id).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });

export default function App() {
  const [grounds, setGrounds] = useStored('mathHub_grounds_v3', defaultGrounds);
  const [challenges, setChallenges] = useStored('mathHub_challenges_v3', defaultChallenges);
  const [filter, setFilter] = useState(noFilter);
  const [tab, setTab] = useState('grounds');
  const [addTab, setAddTab] = useState('ground');
  const [open, setOpen] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(''), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const set = (key) => (e) => setFilter((f) => ({ ...f, [key]: e.target.value, ...(key === 'upazila' && { union: '' }) }));
  const word = filter.keyword.trim().toLowerCase();
  const shown = grounds.filter((g) =>
    (!filter.upazila || g.upazila === filter.upazila) &&
    (!filter.union || g.union === filter.union) &&
    (!filter.type || g.type === filter.type) &&
    (!word || [g.name, g.desc, g.facilities].join(' ').toLowerCase().includes(word)));

  const show = (name) => { setTab(name); goTo('list'); };
  const add = (name) => { setAddTab(name); goTo('add'); };

  return (
    <ClickSpark sparkColor="#f97316">
      <header className="nav">
        <a className="logo" href="#top"><LandPlot aria-hidden="true" />Math Hub <span>Noakhali</span></a>
        <nav aria-label="প্রধান মেনু">
          <button onClick={() => show('grounds')}><LandPlot aria-hidden="true" />মাঠ</button>
          <button onClick={() => show('challenges')}><Swords aria-hidden="true" />চ্যালেঞ্জ</button>
          <button className="nav-add" onClick={() => add(tab === 'challenges' ? 'challenge' : 'ground')}><Plus aria-hidden="true" />যোগ করুন</button>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="aurora"><Aurora colorStops={['#059669', '#a3e635', '#0d9488']} height={0.5} speed={0.7} layers={2} /></div>
          <div className="wrap hero-inner">
            <BlurText as="h1" text="নোয়াখালীর মাঠ খুঁজুন, ম্যাচ ঠিক করুন" delay={110} distance={24} />
            <p>ক্রিকেট, ফুটবল, শর্ট ফিজ, ব্যাডমিন্টন — কাছের মাঠ দেখুন আর অন্য টিমকে চ্যালেঞ্জ করুন।</p>
            <form className="search" role="search" onSubmit={(e) => { e.preventDefault(); show('grounds'); }}>
              <label><span>উপজেলা</span><select value={filter.upazila} onChange={set('upazila')}><option value="">সব উপজেলা</option>{upazilas.map((u) => <option key={u}>{u}</option>)}</select></label>
              <label><span>ইউনিয়ন</span><select value={filter.union} onChange={set('union')} disabled={!filter.upazila}><option value="">সব ইউনিয়ন</option>{upazilaData[filter.upazila]?.map((u) => <option key={u}>{u}</option>)}</select></label>
              <label><span>খেলার ধরন</span><select value={filter.type} onChange={set('type')}><option value="">সব ধরন</option>{Object.entries(types).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
              <label><span>কীওয়ার্ড</span><input value={filter.keyword} onChange={set('keyword')} placeholder="মাঠের নাম, লাইট..." /></label>
              <button className="btn btn-accent"><Search size={18} aria-hidden="true" />খুঁজুন</button>
            </form>
            <dl className="stats">
              {[[grounds.length, 'মাঠ'], [challenges.length, 'চ্যালেঞ্জ'], [upazilas.length, 'উপজেলা']].map(([n, label]) => (
                <div key={label}><dt>{label}</dt><dd><CountUp to={n} duration={1.2} format="standard" className="num" /></dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section className="wrap section" id="list">
          <div className="segment" role="group" aria-label="তালিকা">
            <button aria-pressed={tab === 'grounds'} onClick={() => setTab('grounds')}><LandPlot size={18} aria-hidden="true" />মাঠসমূহ</button>
            <button aria-pressed={tab === 'challenges'} onClick={() => setTab('challenges')}><Swords size={18} aria-hidden="true" />টিম চ্যালেঞ্জ</button>
          </div>

          {tab === 'grounds' ? (
            <>
              <h2>খেলার মাঠ <small aria-live="polite">{bn(shown.length)}টি</small></h2>
              <div className="chips" role="group" aria-label="খেলার ধরন">
                {[['', 'সব'], ...Object.entries(types)].map(([k, v]) => <button key={k} aria-pressed={filter.type === k} onClick={() => setFilter((f) => ({ ...f, type: k }))}>{v}</button>)}
              </div>
              {shown.length ? (
                <div className="grid">{shown.map((g) => <GroundCard key={g.id} g={g} onOpen={setOpen} />)}</div>
              ) : (
                <div className="empty"><h3>কোনো মাঠ পাওয়া যায়নি</h3><button className="btn btn-ghost" onClick={() => setFilter(noFilter)}>ফিল্টার মুছুন</button></div>
              )}
            </>
          ) : (
            <>
              <h2>টিম চ্যালেঞ্জ</h2>
              <button className="btn btn-accent new" onClick={() => add('challenge')}><Plus size={18} aria-hidden="true" />নতুন চ্যালেঞ্জ</button>
              {challenges.length ? <div className="grid">{challenges.map((c) => <ChallengeCard key={c.id} c={c} />)}</div> : <div className="empty"><h3>এখনো কোনো চ্যালেঞ্জ নেই</h3></div>}
            </>
          )}
        </section>

        <section className="add-band" id="add">
          <div className="wrap section narrow">
            <h2>নতুন যোগ করুন</h2>
            <div className="segment" role="group" aria-label="কী যোগ করবেন">
              <button aria-pressed={addTab === 'ground'} onClick={() => setAddTab('ground')}>মাঠ</button>
              <button aria-pressed={addTab === 'challenge'} onClick={() => setAddTab('challenge')}>চ্যালেঞ্জ</button>
            </div>
            <div hidden={addTab !== 'ground'}>
              <GroundForm onAdd={(g) => { setGrounds((l) => [g, ...l]); setFilter(noFilter); setToast('মাঠ যোগ হয়েছে!'); show('grounds'); }} />
            </div>
            <div hidden={addTab !== 'challenge'}>
              <ChallengeForm onAdd={(c) => { setChallenges((l) => [c, ...l]); setToast('চ্যালেঞ্জ পোস্ট হয়েছে!'); show('challenges'); }} />
            </div>
          </div>
        </section>
      </main>

      <footer><strong>Math Hub Noakhali</strong><p>শুধুমাত্র নোয়াখালী জেলার ৯টি উপজেলার জন্য</p></footer>
      {open && <Detail ground={open} onClose={() => setOpen(null)} />}
      <div className="toast" role="status">{toast && <span>{toast}</span>}</div>
    </ClickSpark>
  );
}
