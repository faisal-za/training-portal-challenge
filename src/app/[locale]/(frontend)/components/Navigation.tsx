'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Menu, X, Globe } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { Link, usePathname, useRouter } from '@/i18n/routing'

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const locale = useLocale()
  const t = useTranslations('navigation')
  const pathname = usePathname()
  const router = useRouter()

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 20)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(prev => !prev)
  }, [])

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false)
  }, [])

  const handleLanguageSwitch = useCallback(() => {
    const newLocale = locale === 'ar' ? 'en' : 'ar'
    router.replace(pathname, { locale: newLocale })
  }, [locale, pathname, router])

  const currentLanguageText = locale === 'ar' ? 'العربية' : 'English'

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
          ? 'bg-white shadow-lg py-3'
          : 'bg-white py-4'
          }`}
        style={{
          position: 'fixed',
          top: 0,
          zIndex: 50,
          width: '100%',
        }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center">
              <Image
                src="/logo-icon.svg"
                alt="LearnHub Logo"
                width={48}
                height={48}
                priority
              />
            </Link>

            <div className="hidden lg:flex items-center gap-2">
              <Button
                variant="ghost"
                onClick={handleLanguageSwitch}
                className="text-slate-700 hover:text-indigo-500 hover:bg-indigo-50 flex items-center gap-2"
                aria-label="Switch language"
              >
                <Globe className="w-5 h-5" />
                <span className="text-sm font-medium">{currentLanguageText}</span>
              </Button>
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={toggleMobileMenu}
              aria-label={isMobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-slate-700" />
              ) : (
                <Menu className="w-6 h-6 text-slate-700" />
              )}
            </Button>
          </div>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={closeMobileMenu}
        />
      )}

      <div
        className={`fixed top-22 left-4 right-4 bg-white rounded-2xl shadow-2xl z-50 transition-all duration-300 lg:hidden ${isMobileMenuOpen
          ? 'opacity-100 scale-100 translate-y-0'
          : 'opacity-0 scale-95 -translate-y-4 pointer-events-none'
          }`}
      >
        <div className="p-6">
          <div className="flex flex-col gap-4">
            <Button
              variant="outline"
              className="border-slate-300 text-slate-700 hover:bg-indigo-500 hover:text-white hover:border-indigo-500 w-full py-3 flex items-center justify-center gap-2"
              onClick={() => {
                handleLanguageSwitch()
                setIsMobileMenuOpen(false)
              }}
            >
              <Globe className="w-4 h-4" />
              <span>{currentLanguageText}</span>
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Navigation
