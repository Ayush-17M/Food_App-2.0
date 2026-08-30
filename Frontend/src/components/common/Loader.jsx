export default function Loader({ label = 'Loading' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-char/60">
      <div className="relative h-10 w-10">
        <div className="absolute inset-0 animate-spin rounded-full border-4 border-chili/15 border-t-chili" />
      </div>
      <p className="text-sm font-medium">{label}…</p>
    </div>
  );
}
