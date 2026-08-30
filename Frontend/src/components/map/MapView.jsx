import { FiMapPin } from 'react-icons/fi';

// Purely decorative mock map — no external map API, per the spec. Swap this
// component out later if a real map provider is ever introduced; every
// screen that needs a "map" already imports from here.
export default function MapView({ label = 'Map preview', height = 220, animated = false }) {
  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl bg-[linear-gradient(135deg,#EFE7DA_25%,#E7DCC9_25%,#E7DCC9_50%,#EFE7DA_50%,#EFE7DA_75%,#E7DCC9_75%,#E7DCC9_100%)] bg-[length:24px_24px]"
      style={{ height }}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-char/5">
        <span className={`flex h-10 w-10 items-center justify-center rounded-full bg-chili text-white shadow-pop ${animated ? 'animate-bounce' : ''}`}>
          <FiMapPin size={18} />
        </span>
        <p className="text-xs font-medium text-char/50">{label}</p>
        <p className="text-[10px] text-char/30">Map preview (mock)</p>
      </div>
    </div>
  );
}
