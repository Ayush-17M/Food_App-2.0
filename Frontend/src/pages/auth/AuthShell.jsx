import { Link } from 'react-router-dom';

export default function AuthShell({ eyebrow, title, subtitle, children, footer }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-char lg:block">
        <img
          src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1000&q=80"
          alt="Food spread"
          className="h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-char via-char/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-12">
          <Link to="/" className="mb-6 flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-blob bg-chili font-display text-lg font-bold text-white">
              F
            </span>
            <span className="font-display text-2xl font-bold text-cream">Forkline</span>
          </Link>
          <h2 className="max-w-md font-display text-3xl font-bold leading-tight text-cream">
            Your city's best kitchens, delivered while it's still hot.
          </h2>
          <p className="mt-3 max-w-sm text-sm text-cream/60">Track every order live, from the pan to your doorstep.</p>
        </div>
      </div>

      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <Link to="/" className="mb-8 flex items-center gap-2 lg:hidden">
            <span className="flex h-9 w-9 items-center justify-center rounded-blob bg-chili font-display text-base font-bold text-white">
              F
            </span>
            <span className="font-display text-xl font-bold">Forkline</span>
          </Link>
          {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
          <h1 className="mt-1 font-display text-2xl font-bold">{title}</h1>
          {subtitle && <p className="mt-1.5 text-sm text-char/50">{subtitle}</p>}
          <div className="mt-7">{children}</div>
          {footer && <div className="mt-6 text-center text-sm text-char/60">{footer}</div>}
        </div>
      </div>
    </div>
  );
}
