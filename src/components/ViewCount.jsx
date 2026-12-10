import { useEffect, useState } from 'react'
import { Eye } from 'lucide-react'
import { useT } from '../i18n.js'

const API = 'https://abacus.jasoncameron.dev'
const KEY = 'suiiihab007-portfolio/views'

export default function ViewCount() {
  const t = useT()
  const [views, setViews] = useState(null)

  useEffect(() => {
    // Count once per browser tab session, and never while developing locally.
    let counted = location.hostname === 'localhost'
    try {
      counted = counted || sessionStorage.getItem('counted') === 'yes'
      sessionStorage.setItem('counted', 'yes')
    } catch {}
    fetch(`${API}/${counted ? 'get' : 'hit'}/${KEY}`)
      .then(r => (r.ok ? r.json() : Promise.reject()))
      .then(d => setViews(d.value))
      .catch(() => {})
  }, [])

  if (views === null) return null
  return <span className="views"><Eye size={15} /> {views.toLocaleString()} {t('views')}</span>
}
