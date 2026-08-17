import { useEffect, useState } from 'react'
import { Acervo } from './pages/Acervo'
import { Home } from './pages/Home'

function currentPath() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  if (path === '/acervo' || path === '/acervo.html') return '/acervo'
  return '/'
}

export default function App() {
  const [path, setPath] = useState(currentPath)

  useEffect(() => {
    if (window.location.pathname === '/acervo.html') {
      window.history.replaceState(null, '', '/acervo')
    }
    const onPop = () => setPath(currentPath())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  function go(to: '/' | '/acervo') {
    if (window.location.pathname !== to) {
      window.history.pushState(null, '', to)
    }
    window.scrollTo(0, 0)
    setPath(to)
  }

  if (path === '/acervo') return <Acervo onHome={() => go('/')} />
  return <Home onAcervo={() => go('/acervo')} />
}
