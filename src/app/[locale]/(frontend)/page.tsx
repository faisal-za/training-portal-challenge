import React from 'react'
import Hero from './components/Hero'
import Programs from './components/Programs'
import Footer from './components/Footer'
import { getCachedTrainingPrograms, getCachedCategories } from '@/lib/actions'
import type { Metadata } from 'next'

export const revalidate = 3600 // Revalidate every hour

interface HomePageProps {
  params: Promise<{
    locale: string
  }>
}

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { locale } = await params

  return {
    title: locale === 'ar' ? 'منصة التعلم - برامج تدريبية احترافية' : 'Learning Platform - Professional Training Programs',
    description: locale === 'ar'
      ? 'منصة تعليمية متقدمة تقدم برامج تدريبية احترافية لتطوير مهاراتك وتعزيز مسيرتك المهنية'
      : 'Advanced learning platform offering professional training programs to develop your skills and boost your career',
  }
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params
  const trainingPrograms = await getCachedTrainingPrograms(locale)
  const categories = await getCachedCategories(locale)

  return (
    <>
      <main className="bg-white">
        <Hero />
        <Programs projects={trainingPrograms} categories={categories} />
      </main>
      <Footer contact={undefined} socialLinks={undefined} />
    </>
  )
}
