import { useEffect } from 'react'
import { pageMeta } from './site'

// Ommaviy sahifa ochiq turganda: sarlavha, oltin rangli brauzer paneli va sahifa foni.
// Sarlavha build paytida HTML'ga ham yoziladi; bu yerdagi qiymat panel sahifasidan qaytilganda kerak.
export function useSiteChrome(path: string) {
  useEffect(() => {
    const previous = document.title
    const theme = document.querySelector('meta[name="theme-color"]')
    const previousTheme = theme?.getAttribute('content')
    document.title = pageMeta(path).title
    theme?.setAttribute('content', '#FFC21F')
    document.documentElement.classList.add('landing-open')
    return () => {
      document.title = previous
      if (previousTheme && previousTheme !== '#FFC21F') theme?.setAttribute('content', previousTheme)
      else theme?.setAttribute('content', '#121210')
      document.documentElement.classList.remove('landing-open')
    }
  }, [path])
}
