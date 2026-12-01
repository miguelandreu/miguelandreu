import { useCallback, useEffect, useRef, useState } from 'react'
import { ProjectCard } from '../components/ProjectCard'
import { Section } from '../components/Section'
import { projects } from '../data/projects'
import { useLocale } from '../i18n/LocaleContext'
import styles from './Projects.module.css'

function Arrow({ direction }: { direction: 'previous' | 'next' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={direction === 'previous' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
    </svg>
  )
}

export function Projects() {
  const { t } = useLocale()
  const trackRef = useRef<HTMLUListElement>(null)
  const [canPrevious, setCanPrevious] = useState(false)
  const [canNext, setCanNext] = useState(true)

  const updateState = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    // A small tolerance absorbs fractional pixel widths.
    setCanPrevious(track.scrollLeft > 1)
    setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 1)
  }, [])

  useEffect(() => {
    updateState()
    window.addEventListener('resize', updateState)
    return () => window.removeEventListener('resize', updateState)
  }, [updateState])

  const scrollByCard = (direction: -1 | 1) => {
    const track = trackRef.current
    const card = track?.firstElementChild
    if (!track || !card) return
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <Section id="projects" title={t.projects.title}>
      <div className={styles.carousel}>
        <button
          type="button"
          className={`${styles.button} ${styles.previous}`}
          aria-label={t.projects.previous}
          disabled={!canPrevious}
          onClick={() => scrollByCard(-1)}
        >
          <Arrow direction="previous" />
        </button>
        <ul
          ref={trackRef}
          className={styles.track}
          role="region"
          aria-label={t.projects.carousel}
          tabIndex={0}
          onScroll={updateState}
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </ul>
        <button
          type="button"
          className={`${styles.button} ${styles.next}`}
          aria-label={t.projects.next}
          disabled={!canNext}
          onClick={() => scrollByCard(1)}
        >
          <Arrow direction="next" />
        </button>
      </div>
    </Section>
  )
}
