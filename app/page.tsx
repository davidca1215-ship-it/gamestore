import { redirect } from 'next/navigation'

// Redirect root to catalog
export default function HomePage() {
  redirect('/catalog')
}
