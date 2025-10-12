'use client'

import React, { useState, useMemo } from 'react'
import ProgramCard from './ProgramCard'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useTranslations, useLocale } from 'next-intl'
import FadeContent from '@/components/ui/FadeContent'
import { Search, ArrowUpDown } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface ProgramsProps {
  projects: any[]
  categories: any[]
}

const Programs: React.FC<ProgramsProps> = ({ projects, categories }) => {
  const t = useTranslations('projects')
  const locale = useLocale()
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'name'>('newest')

  const displayProjects = projects

  const filteredProjects = useMemo(() => {
    let filtered = displayProjects

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(project =>
        project.categories?.some((cat: any) =>
          cat.id === selectedCategory || cat.slug === selectedCategory
        )
      )
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(project =>
        project.title?.toLowerCase().includes(query) ||
        project.description?.toLowerCase().includes(query)
      )
    }

    // Sort projects
    const sorted = [...filtered]
    if (sortBy === 'newest') {
      sorted.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime())
    } else if (sortBy === 'oldest') {
      sorted.sort((a, b) => new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime())
    } else if (sortBy === 'name') {
      sorted.sort((a, b) => (a.title || '').localeCompare(b.title || ''))
    }

    return sorted
  }, [displayProjects, selectedCategory, searchQuery, sortBy])

  const displayCategories = useMemo(() => {
    const allCategory = { id: 'all', name: t('categories.all'), slug: 'all' }

    if (categories.length > 0) {
      const payloadCategories = categories.map((cat: any) => ({
        id: cat.id,
        name: cat.name,
        slug: cat.slug
      }))
      return [allCategory, ...payloadCategories]
    }

    return [allCategory]
  }, [categories, t])

  return (
    <section id="projects" className="py-16 lg:py-20 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-800 mb-4">
            {t('title')}
          </h2>
          <p className="text-lg text-slate-600 mx-auto max-w-3xl">
            {t('subtitle')}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar with filters - Sticky */}
          <aside className="lg:w-80 shrink-0">
            <div className="sticky top-24 space-y-6">
              {/* Search and Sort */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                <div className="flex gap-2 mb-4">
                  <div className="relative flex-1">
                    <Search className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 ${locale === 'ar' ? 'right-3' : 'left-3'}`} />
                    <Input
                      type="text"
                      placeholder={locale === 'ar' ? 'ابحث عن برنامج...' : 'Search programs...'}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className={`${locale === 'ar' ? 'pr-10' : 'pl-10'} border-slate-300`}
                    />
                  </div>
                  <DropdownMenu dir={locale === 'ar' ? 'rtl' : 'ltr'}>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="icon" className="shrink-0">
                        <ArrowUpDown className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align={locale === 'ar' ? 'end' : 'start'}>
                      <DropdownMenuItem onClick={() => setSortBy('newest')}>
                        {locale === 'ar' ? 'الأحدث' : 'Newest'}
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setSortBy('oldest')}>
                        {locale === 'ar' ? 'الأقدم' : 'Oldest'}
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setSortBy('name')}>
                        {locale === 'ar' ? 'الاسم' : 'Name'}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                {/* Quick Filters */}
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-slate-700 mb-3">
                    {locale === 'ar' ? 'التصنيفات' : 'Categories'}
                  </h3>
                  <div className="space-y-2">
                    {displayCategories.map((category) => (
                      <button
                        key={category.id || category.slug}
                        onClick={() => setSelectedCategory(category.id || category.slug)}
                        className={`w-full text-${locale === 'ar' ? 'right' : 'left'} px-4 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                          selectedCategory === (category.id || category.slug)
                            ? 'bg-indigo-50 text-indigo-600 border border-indigo-200'
                            : 'text-slate-600 hover:bg-slate-50 border border-transparent'
                        }`}
                      >
                        {category.name || 'Unnamed Category'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {filteredProjects.length > 0 ? (
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                {/* Results count */}
                <div className={`flex items-center justify-between mb-6 ${locale === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className="text-sm font-medium text-slate-600 bg-indigo-50 px-4 py-2 rounded-lg border border-indigo-200">
                    {locale === 'ar'
                      ? `${filteredProjects.length} برنامج ${searchQuery ? 'وجد' : 'متاح'}`
                      : `${filteredProjects.length} program${filteredProjects.length !== 1 ? 's' : ''} ${searchQuery ? 'found' : 'available'}`
                    }
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProjects.map((project, index) => (
                  <ProgramCard
                    key={project.id}
                    project={project}
                    index={index}
                  />
                ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-xl border border-slate-200">
                <div className="text-slate-600 text-lg mb-4">
                  {searchQuery
                    ? (locale === 'ar' ? 'لم يتم العثور على برامج مطابقة' : 'No programs match your search')
                    : selectedCategory === 'all'
                      ? (locale === 'ar' ? 'لا توجد برامج متاحة حالياً' : 'No programs available at the moment')
                      : (locale === 'ar' ? 'لا توجد برامج في هذه الفئة' : 'No programs found in this category')
                  }
                </div>
                <div className="text-slate-500 text-sm">
                  {searchQuery
                    ? (locale === 'ar' ? 'جرب كلمات بحث مختلفة' : 'Try different search terms')
                    : (locale === 'ar' ? 'يرجى المحاولة مرة أخرى لاحقاً' : 'Please try again later')
                  }
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Programs
