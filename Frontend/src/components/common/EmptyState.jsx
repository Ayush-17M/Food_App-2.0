export default function EmptyState({ icon: Icon, title, message, action }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-char/10 px-6 py-16 text-center">
      {Icon && (
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-chili-50 text-chili">
          <Icon size={26} />
        </div>
      )}
      <h3 className="font-display text-lg font-semibold text-char">{title}</h3>
      {message && <p className="max-w-sm text-sm text-char/60">{message}</p>}
      {action}
    </div>
  );
}
