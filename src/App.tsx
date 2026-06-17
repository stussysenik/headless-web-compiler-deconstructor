import { useEffect, useState } from 'react'
import { EditorShell } from './shell/EditorShell'
import { Styleguide } from './styleguide/Styleguide'

type Theme = 'light' | 'dark'

function useHashRoute() {
  const [hash, setHash] = useState(() => window.location.hash)
  useEffect(() => {
    const on = () => setHash(window.location.hash)
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return hash.replace(/^#\/?/, '')
}

export function App() {
  const [theme, setTheme] = useState<Theme>('light')
  const route = useHashRoute()

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))
  const go = (path: string) => {
    window.location.hash = path
  }

  if (route === 'styleguide') {
    return <Styleguide theme={theme} onTheme={toggleTheme} onBack={() => go('/')} />
  }
  return (
    <EditorShell
      theme={theme}
      onTheme={toggleTheme}
      onStyleguide={() => go('/styleguide')}
    />
  )
}
