'use client'

import { useTranslations, useLocale } from 'next-intl'
import FadeContent from '@/components/ui/FadeContent'

interface HeroProps {
  stats?: Array<{
    title: string
    number: string
  }>
}

const Hero = ({ stats = [] }: HeroProps) => {
  const t = useTranslations('hero')
  const locale = useLocale()

  return (
    <FadeContent blur={true} duration={300} easing="ease-out" initialOpacity={0}>
      <section id="hero" className="relative bg-gradient-to-br from-indigo-50 via-white to-indigo-50/30 mt-18 overflow-hidden min-h-[70vh] flex items-center">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-indigo-400"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="container mx-auto w-full px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col justify-center space-y-8">
              <div className="space-y-6">
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-slate-800 leading-tight">
                  {t('title')}
                  <span className="block text-indigo-500 mt-2">{t('subtitle')}</span>
                </h1>
                <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl">
                  {t('description')}
                </p>
              </div>
            </div>

            <div className="hidden xl:flex items-center justify-center relative">
              <div className="relative w-full max-w-lg h-[400px]">
                <div className="absolute top-8 left-8 w-64 h-64 bg-indigo-100 rounded-3xl transform rotate-6 opacity-60"></div>
                <div className="absolute bottom-8 right-8 w-64 h-64 bg-indigo-200 rounded-3xl transform -rotate-12 opacity-40"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-br from-indigo-400 to-indigo-500 rounded-3xl shadow-2xl flex items-center justify-center">
                  <div className="text-center text-white p-8">
                    <div className="text-5xl font-bold mb-2">{t('brandName', { default: 'منصة التعلم' })}</div>
                    <div className="text-xl opacity-90">{t('brandTagline', { default: 'استثمر في مستقبلك' })}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </FadeContent>
  )
}

export default Hero
