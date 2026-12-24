import { FiCheck } from 'react-icons/fi';

export const trackingSteps = [
  'Order Placed',
  'Restaurant Accepted',
  'Preparing',
  'Ready',
  'Picked Up',
  'Out for Delivery',
  'Delivered',
];

export default function StatusTimeline({ currentStatus }) {
  const currentIndex = Math.max(trackingSteps.indexOf(currentStatus), 0);
  const cancelled = currentStatus === 'Cancelled';

  if (cancelled) {
    return (
      <div className="flex items-center gap-3 rounded-2xl bg-chili-50 p-4 text-chili">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-chili text-white">✕</span>
        <p className="text-sm font-semibold">This order was cancelled.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-0">
      {trackingSteps.map((step, idx) => {
        const done = idx <= currentIndex;
        const isLast = idx === trackingSteps.length - 1;
        return (
          <div key={step} className="flex gap-4">
            <div className="flex flex-col items-center">
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  done ? 'bg-chili text-white' : 'bg-char/10 text-char/40'
                }`}
              >
                {done ? <FiCheck size={14} /> : idx + 1}
              </span>
              {!isLast && <span className={`w-0.5 flex-1 ${idx < currentIndex ? 'bg-chili' : 'bg-char/10'}`} style={{ minHeight: 28 }} />}
            </div>
            <div className={`pb-7 ${done ? 'text-char' : 'text-char/40'}`}>
              <p className="text-sm font-semibold">{step}</p>
              {idx === currentIndex && <p className="text-xs text-chili">In progress</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
