import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';

export function PinEntry({ pin, title, onSuccess }: { pin: string; title: string; onSuccess: () => void }) {
  const [val, setVal] = useState('');
  const [shake, setShake] = useState(false);

  const handle = (digit: string) => {
    if (val.length >= 4) return;
    const next = val + digit;
    setVal(next);
    if (next.length === 4) {
      setTimeout(() => {
        if (next === pin) onSuccess();
        else {
          setShake(true);
          setTimeout(() => { setShake(false); setVal(''); }, 500);
        }
      }, 150);
    }
  };

  const back = () => setVal((v) => v.slice(0, -1));

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ background: 'var(--bordeaux)' }}>
      <motion.div
        animate={shake ? { x: [-10, 10, -10, 10, 0] } : {}}
        transition={{ duration: 0.4 }}
        className="w-full max-w-sm rounded-3xl p-8"
        style={{ background: 'var(--cream)' }}
      >
        <div className="flex flex-col items-center mb-6">
          <div className="w-14 h-14 rounded-full flex items-center justify-center mb-3" style={{ background: 'var(--gold)' }}>
            <Lock size={26} style={{ color: 'var(--bordeaux)' }} />
          </div>
          <h2 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)', color: 'var(--bordeaux)' }}>{title}</h2>
          <p className="text-sm opacity-70 mt-1">Code à 4 chiffres</p>
        </div>
        <div className="flex justify-center gap-3 mb-6">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="w-12 h-14 rounded-lg border-2 flex items-center justify-center text-2xl font-bold"
              style={{ borderColor: 'var(--gold)', color: 'var(--bordeaux)' }}>
              {val[i] ? '•' : ''}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-3">
          {['1','2','3','4','5','6','7','8','9'].map((d) => (
            <button key={d} onClick={() => handle(d)} className="h-14 rounded-xl text-xl font-bold transition-colors hover:opacity-80"
              style={{ background: 'white', color: 'var(--bordeaux)' }}>{d}</button>
          ))}
          <button onClick={back} className="h-14 rounded-xl font-semibold" style={{ background: 'transparent', color: 'var(--bordeaux)' }}>←</button>
          <button onClick={() => handle('0')} className="h-14 rounded-xl text-xl font-bold" style={{ background: 'white', color: 'var(--bordeaux)' }}>0</button>
          <button onClick={() => setVal('')} className="h-14 rounded-xl text-sm font-semibold" style={{ background: 'transparent', color: 'var(--bordeaux)' }}>C</button>
        </div>
      </motion.div>
    </div>
  );
}
