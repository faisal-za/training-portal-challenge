import { DefaultOptions } from '@tanstack/react-query'

export const queryConfig: DefaultOptions = {
  queries: {
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
    retry: 1,
  },
}

export const queryKeys = {
  trainingPrograms: {
    all: ['training-programs'] as const,
    lists: () => [...queryKeys.trainingPrograms.all, 'list'] as const,
    list: (locale?: string) => [...queryKeys.trainingPrograms.lists(), { locale }] as const,
    details: () => [...queryKeys.trainingPrograms.all, 'detail'] as const,
    detail: (id: string | number) => [...queryKeys.trainingPrograms.details(), id] as const,
  },
  courses: {
    all: ['courses'] as const,
    lists: () => [...queryKeys.courses.all, 'list'] as const,
    list: (filters?: { locale?: string; trainingProgramId?: string | number }) =>
      [...queryKeys.courses.lists(), filters] as const,
    details: () => [...queryKeys.courses.all, 'detail'] as const,
    detail: (id: string | number) => [...queryKeys.courses.details(), id] as const,
  },
  categories: {
    all: ['categories'] as const,
    lists: () => [...queryKeys.categories.all, 'list'] as const,
    list: (locale?: string) => [...queryKeys.categories.lists(), { locale }] as const,
  },
  enrollments: {
    all: ['enrollments'] as const,
    lists: () => [...queryKeys.enrollments.all, 'list'] as const,
    list: (userId: string | number) => [...queryKeys.enrollments.lists(), { userId }] as const,
    details: () => [...queryKeys.enrollments.all, 'detail'] as const,
    detail: (id: string | number) => [...queryKeys.enrollments.details(), id] as const,
  },
}
