import { SharedUi, type SharedTypes } from '@shared'
import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router'

export const MobileNavbar = () => {
  const location = useLocation()
  const [isFavoriteDevVisible, setIsFavoriteDevVisible] = useState(false)
  const activeItemKey: NavItemKey | null =
    location.pathname !== '/' ? null : isFavoriteDevVisible ? 'cases' : 'home'

  useEffect(() => {
    const favoriteDevSections = Array.from(document.querySelectorAll<HTMLElement>('#favorite-dev'))

    if (!favoriteDevSections.length) {
      setIsFavoriteDevVisible(false)
      return
    }

    const updateFavoriteDevVisibility = () => {
      const viewportHeight = window.innerHeight
      const isAnySectionInFocusZone = favoriteDevSections.some((section) => {
        const sectionRect = section.getBoundingClientRect()
        return sectionRect.top < viewportHeight * 0.65 && sectionRect.bottom > viewportHeight * 0.3
      })

      setIsFavoriteDevVisible(isAnySectionInFocusZone)
    }

    updateFavoriteDevVisibility()
    window.addEventListener('scroll', updateFavoriteDevVisibility, { passive: true })
    window.addEventListener('resize', updateFavoriteDevVisibility)

    return () => {
      window.removeEventListener('scroll', updateFavoriteDevVisibility)
      window.removeEventListener('resize', updateFavoriteDevVisibility)
    }
  }, [location.pathname, location.hash])

  return (
    <nav className="bg-ubc-blue-500 fixed inset-x-2 bottom-2 z-50 grid grid-cols-3 rounded-3xl py-3 md:hidden">
      {NavLinkList.map((item) => (
        <NavLink
          key={item.label}
          to={item.to}
          className="border-teal-blue-400/80 flex flex-col items-center gap-y-0.5 not-last:border-r"
        >
          <SharedUi.Icon
            name={item.iconName}
            className={`size-5 transition-colors ${item.key === activeItemKey ? 'text-white' : 'text-white/70'}`}
          />
          <span
            className={`text-xs font-semibold transition-colors ${item.key === activeItemKey ? 'text-white' : 'text-white/70'}`}
          >
            {item.label}
          </span>
        </NavLink>
      ))}
    </nav>
  )
}

type NavLinkItem = SharedTypes.Ui.NavLinkItem & {
  key: NavItemKey
  iconName: SharedUi.IconName
}

type NavItemKey = 'cases' | 'home' | 'audit'

const NavLinkList: NavLinkItem[] = [
  { key: 'cases', label: 'Кейсы', to: '/#favorite-dev', iconName: 'case' },
  { key: 'home', label: 'Главная', to: '/', iconName: 'high-buildings' },
  { key: 'audit', label: 'Аудит', to: 'mailto:hello@ubc.one', iconName: 'code-audit' },
]
