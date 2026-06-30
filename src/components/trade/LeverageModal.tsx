import { X } from 'lucide-react';
import { useState } from 'react';

interface LeverageModalProps {
  symbol: string;
  current: string;
  onClose: () => void;
  onSelect: (value: string) => void;
}

const LEVERAGE_OPTIONS = ['1x', '2x', '3x', '5x', '10x', '20x', '40x', '50x'];

export default function LeverageModal({ symbol, current, onClose, onSelect }: LeverageModalProps) {
  const [selected, setSelected] = useState(current);
  const [sliderVal, setSliderVal] = useState(LEVERAGE_OPTIONS.indexOf(current) >= 0 ? LEVERAGE_OPTIONS.indexOf(current) : 4);

  const handleSlider = (e: React.ChangeEvent<HTMLInputElement>) => {
    const idx = parseInt(e.target.value);
    setSliderVal(idx);
    setSelected(LEVERAGE_OPTIONS[idx]);
  };

  return (
    <div
      className="fixed inset-0 flex items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)', zIndex: 100 }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[400px] rounded-xl p-5 flex flex-col gap-4"
        style={{ background: '#151A20', border: '1px solid #1E2329', boxShadow: '0 24px 64px rgba(0,0,0,0.6)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 transition-colors duration-75" style={{ color: '#6B7280' }}>
          <X size={16} />
        </button>

        <h2 className="text-[15px] font-medium text-white text-center">{symbol}-USDC Leverage</h2>

        {/* Slider */}
        <div className="px-2">
          <div className="flex justify-between text-[11px] mb-2" style={{ color: '#6B7280' }}>
            <span>1x</span><span>50x</span>
          </div>
          <input
            type="range"
            min={0}
            max={LEVERAGE_OPTIONS.length - 1}
            step={1}
            value={sliderVal}
            onChange={handleSlider}
            className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
            style={{ background: '#1E2329', accentColor: '#3DDBB3' }}
          />
          <div className="flex justify-between mt-1">
            {LEVERAGE_OPTIONS.map((opt, i) => (
              <button
                key={opt}
                onClick={() => { setSliderVal(i); setSelected(opt); }}
                className="text-[10px] px-1 py-0.5 rounded transition-colors duration-75"
                style={{ color: selected === opt ? '#3DDBB3' : '#6B7280', background: selected === opt ? '#232B35' : 'transparent' }}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Selected value */}
        <div className="text-center">
          <span className="text-2xl font-semibold text-white font-mono-data">{selected}</span>
        </div>

        {/* Confirm */}
        <button
          onClick={() => { onSelect(selected); onClose(); }}
          className="w-full h-[40px] rounded-lg text-[13px] font-medium transition-all duration-75"
          style={{ background: '#3DDBB3', color: '#0B0E11' }}
          onMouseEnter={(e) => { e.currentTarget.style.filter = 'brightness(1.08)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.filter = 'none'; }}
        >
          Confirm
        </button>
      </div>
    </div>
  );
}
