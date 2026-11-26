import type { Metadata } from 'next'
import { Hero } from '@/components/home/Hero'
import { HeroSearch } from '@/components/home/HeroSearch'
import { Intro } from '@/components/home/Intro'
import { FeaturedProperties } from '@/components/home/FeaturedProperties'
import { ServicesShowcase } from '@/components/home/ServicesShowcase'
import { Experience3D } from '@/components/home/Experience3D'
import { LandFocus } from '@/components/home/LandFocus'
import { ProjectJourney } from '@/components/services/ProjectJourney'
import { RealisationsTeaser } from '@/components/home/RealisationsTeaser'
import { CtaBand } from '@/components/home/CtaBand'
import { site } from '@/config/site'

export const metadata: Metadata = {
  title: { absolute: site.defaultTitle },
  alternates: { canonical: '/' },
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <div id="recherche" className="container-site relative -mt-20 scroll-mt-28 sm:-mt-24">
        <HeroSearch />
      </div>
      <Intro />
      <FeaturedProperties />
      <ServicesShowcase />
      <Experience3D />
      <LandFocus />
      <ProjectJourney tone="light" />
      <RealisationsTeaser />
      <CtaBand />
    </>
  )
}
