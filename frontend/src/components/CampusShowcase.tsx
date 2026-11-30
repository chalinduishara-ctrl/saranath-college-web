import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react'
import { CAMPUS_LANDMARKS } from '../lib/campusMedia'
import Img from './Img'
import { Reveal, SectionHeading } from './Reveal'

export default function CampusShowcase({ bg = 'bg-paper' }: { bg?: string }) {
  const [activeId, setActiveId] = useState(CAMPUS_LANDMARKS[0].id)
  const touchStartX = useRef<number | null>(null)
  const foundIndex = CAMPUS_LANDMARKS.findIndex((item) => item.id === activeId)
  const currentIndex = foundIndex >= 0 ? foundIndex : 0
  const current = CAMPUS_LANDMARKS[currentIndex]

  const step = (delta: number) => {
    const nextIdx = (currentIndex + delta + CAMPUS_LANDMARKS.length) % CAMPUS_LANDMARKS.length
    setActiveId(CAMPUS_LANDMARKS[nextIdx].id)
  }

  return (
    <section className={`${bg} py-16 sm:py-24 lg:py-28`}>
      <div className="wrap">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Life Across Campus"
            title="Inside Saranath"
            lead="Explore the halls, academic wings, playing fields and shaded courtyards where our community learns and grows each day."
          />
          <Reveal className="mb-8 md:mb-12">
            <Link to="/gallery" className="btn-outline w-full sm:w-auto">
              Full campus gallery <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr] lg:items-stretch lg:gap-8">
          {/* Interactive Framed Photography Viewport */}
          <div
            className="overflow-hidden rounded-3xl border border-line bg-white shadow-[0_24px_54px_-28px_rgba(6,23,61,.4)] sm:bg-navy-950"
            onTouchStart={(e) => { touchStartX.current = e.touches[0]?.clientX ?? null }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return
              const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current
              touchStartX.current = null
              if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1)
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0.5, scale: 1.01 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.5 }}
                transition={{ duration: 0.28 }}
                className="relative aspect-[4/3] w-full overflow-hidden bg-navy-950 sm:aspect-[16/10]"
              >
                {current.orientation === 'portrait' ? (
                  <>
                    <img
                      src={current.image}
                      alt=""
                      aria-hidden="true"
                      loading="eager"
                      decoding="async"
                      className="absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-xl"
                    />
                    <div className="absolute inset-0 bg-navy-950/35" />
                    <Img
                      src={current.image}
                      alt={current.title}
                      loading="eager"
                      className="relative z-10 mx-auto h-full w-auto object-contain"
                    />
                  </>
                ) : (
                  <Img
                    src={current.image}
                    alt={current.title}
                    loading="eager"
                    className="h-full w-full object-cover"
                  />
                )}

                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-navy-950 via-navy-950/75 to-transparent p-4 pt-16 text-white sm:p-8 sm:pt-20">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-300">
                    <span className="tabular-nums">{String(currentIndex + 1).padStart(2, '0')} / {String(CAMPUS_LANDMARKS.length).padStart(2, '0')}</span>
                    <span aria-hidden="true" className="text-white/40">·</span>
                    <span className="truncate">{current.subtitle}</span>
                  </div>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-white sm:mt-1.5 sm:text-3xl">
                    {current.title}
                  </h3>
                  <p className="mt-2 hidden max-w-xl text-sm leading-6 text-white/85 sm:block">
                    {current.description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Mobile caption & touch controls underneath photo so photography remains unobstructed */}
            <div className="flex flex-col gap-3 border-t border-line bg-white p-4 sm:hidden">
              <p className="text-sm leading-6 text-muted">
                {current.description}
              </p>
              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-navy-900/60 tabular-nums">
                  Swipe or tap arrows · {currentIndex + 1} of {CAMPUS_LANDMARKS.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className="grid h-10 w-10 place-items-center rounded-full border border-line bg-paper text-navy-900 active:scale-95"
                    aria-label="Previous landmark"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className="grid h-10 w-10 place-items-center rounded-full bg-navy-900 text-white active:scale-95"
                    aria-label="Next landmark"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Landmark Selector List */}
          <div className="flex flex-col justify-between gap-4">
            <div
              className="-mx-4 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-4 pb-1 no-scrollbar lg:mx-0 lg:grid lg:grid-cols-1 lg:gap-2.5 lg:overflow-visible lg:px-0 lg:pb-0"
              role="tablist"
              aria-label="Campus landmarks"
            >
              {CAMPUS_LANDMARKS.map((item, idx) => {
                const active = item.id === current.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveId(item.id)}
                    className={`group flex min-w-[195px] shrink-0 snap-start items-center gap-3 rounded-2xl border p-2.5 text-left transition duration-200 sm:p-3 lg:min-w-0 ${
                      active
                        ? 'border-navy-900 bg-navy-900 text-white shadow-sm'
                        : 'border-line bg-white text-navy-900 hover:border-navy-900/30 hover:bg-white'
                    }`}
                  >
                    <div className="h-12 w-14 shrink-0 overflow-hidden rounded-xl bg-navy-950 sm:h-14 sm:w-16">
                      <Img src={item.image} alt="" className="h-full w-full object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className={`text-[10px] font-semibold uppercase tracking-[0.16em] tabular-nums sm:text-[11px] ${active ? 'text-gold-300' : 'text-gold-600'}`}>
                        {String(idx + 1).padStart(2, '0')} · Landmark
                      </div>
                      <div className="truncate font-serif text-base font-semibold sm:text-lg">
                        {item.title}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="hidden items-center justify-between rounded-2xl border border-line bg-white px-5 py-4 text-xs text-muted lg:flex">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gold-600" />
                Kuliyapitiya Campus · North Western Province
              </span>
              <Link to="/contact" className="font-semibold text-navy-900 hover:text-gold-600">
                Visit campus →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
