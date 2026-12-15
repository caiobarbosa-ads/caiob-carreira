import { CareerPage, careerMetadata } from '@/components/career-page'

export const metadata = careerMetadata('en')

export default function Page() {
  return <CareerPage lang="en" />
}
