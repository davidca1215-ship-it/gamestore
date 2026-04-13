import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { GoogleAnalytics, GoogleTagManager } from '@next/third-parties/google'
import { CartProvider } from '@/context/CartContext'
import { Header } from '@/components/organisms/Header'
import { CartSidebar } from '@/components/organisms/CartSidebar'
import { Footer } from '@/components/organisms/Footer'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? ''
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? ''

export const metadata: Metadata = {
  title: {
    default: 'GameStore — Los mejores videojuegos',
    template: '%s | GameStore',
  },
  description:
    'Descubre y compra los mejores videojuegos para PS5, Xbox, PC y Nintendo Switch. Precios increíbles y descarga inmediata.',
  keywords: ['videojuegos', 'gaming', 'PS5', 'Xbox', 'PC', 'Nintendo Switch', 'comprar juegos'],
  openGraph: {
    type: 'website',
    siteName: 'GameStore',
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={inter.variable}>
      {/* Google Tag Manager — loaded via @next/third-parties */}
      {GTM_ID && <GoogleTagManager gtmId={GTM_ID} />}
      <body className="bg-[#0D0D0F] text-gray-100 min-h-screen flex flex-col antialiased">
        <CartProvider>
          <Header />
          {children}
          <CartSidebar />
          <Footer />
        </CartProvider>
      </body>
      {/* Google Analytics 4 — loaded after hydration via @next/third-parties */}
      {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
    </html>
  )
}
