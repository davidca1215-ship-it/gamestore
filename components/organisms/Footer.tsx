// ─────────────────────────────────────────────
// Organism — Footer
// ─────────────────────────────────────────────

import Link from 'next/link'

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/5 bg-[#0D0D0F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center">
            <svg className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17 4H7C5.9 4 5 4.9 5 6v12c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-5 14c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-8H9V7h6v3z" />
            </svg>
          </div>
          <span className="font-semibold text-gray-400">GameStore</span>
          <span>·</span>
          <span>© {new Date().getFullYear()}</span>
        </div>

        <nav className="flex items-center gap-4">
          <Link href="/catalog" className="hover:text-gray-400 transition-colors">
            Catálogo
          </Link>
          <span>·</span>
          <span className="hover:text-gray-400 transition-colors cursor-pointer">Políticas</span>
          <span>·</span>
          <span className="hover:text-gray-400 transition-colors cursor-pointer">Contacto</span>
        </nav>
      </div>
    </footer>
  )
}
