import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { User, X } from 'lucide-react'
import PageHero from '../components/PageHero'
import { SectionHeading } from '../components/Reveal'
import Img from '../components/Img'
import { Skeletons } from '../components/Cards'
import { CAMPUS_PHOTOS } from '../lib/campusMedia'
import { useClubs } from '../lib/hooks'
import type { Club } from '../lib/types'

export default function StudentLife() {
  const { data } = useClubs()
  const [kind, setKind] = useState<'all' | 'club' | 'sport'>('all')
  const [cat, setCat] = useState('all')
  const [open, setOpen] = useState<Club | null>(null)

  const byKind = (data ?? []).filter((c) => kind === 'all' || c.kind === kind)
  const cats = useMemo(() => ['all', ...Array.from(new Set(byKind.map((c) => c.category).filter(Boolean)))], [byKind])
  const list = byKind.filter((c) => cat === 'all' || c.category === cat)

  return (
    <>
      <PageHero eyebrow="Clubs, Societies & Sports" title="Student Life" lead="From the first practice to the final whistle, from the stage to the science lab: there is a place for every Saranathian." image={CAMPUS_PHOTOS.muralWorldMap} />
      <section className="bg-paper py-14 sm:py-20">
        <div className="wrap">
          <SectionHeading eyebrow="Find your community" title="Grow through shared interests" />
          <div className="mb-4 inline-flex w-full rounded-full bg-white p-1 ring-1 ring-line sm:w-auto">
            {(['all', 'club', 'sport'] as const).map((k) => (
              <button key={k} onClick={() => { setKind(k); setCat('all') }} className={`relative min-h-[44px] flex-1 rounded-full px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition sm:flex-initial sm:px-5 sm:text-sm ${kind === k ? 'text-white' : 'text-navy-900/70 hover:text-navy-900'}`}>
                {kind === k && <motion.span layoutId="kind-pill" className="absolute inset-0 rounded-full bg-navy-900" />}
                <span className="relative">{k === 'all' ? 'Everything' : k === 'club' ? 'Clubs & Societies' : 'Sports'}</span>
              </button>
            ))}
          </div>
          <div className="mb-8 flex flex-wrap gap-2 sm:mb-10">
            {cats.map((c) => (
              <button key={c} onClick={() => setCat(c)} className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition ${cat === c ? 'bg-gold-500 text-navy-900' : 'bg-white text-muted ring-1 ring-line hover:text-navy-900'}`}>{c === 'all' ? 'All' : c}</button>
            ))}
          </div>
          <motion.div layout className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {!data && <Skeletons n={6} className="h-80" />}
            <AnimatePresence mode="popLayout">
              {list.map((c) => (
                <motion.button
                  layout key={c.id} onClick={() => setOpen(c)}
                  initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.25 }}
                  className="group overflow-hidden rounded-2xl bg-white text-left ring-1 ring-line transition hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgba(6,23,61,.35)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-navy-950">
                    {c.image === CAMPUS_PHOTOS.dramaSociety ||
                    c.image === CAMPUS_PHOTOS.volleyballTeam ||
                    c.image === CAMPUS_PHOTOS.cricketTeam ||
                    c.image === CAMPUS_PHOTOS.mediaUnit ? (
                      <>
                        <img src={c.image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-xl" />
                        <Img src={c.image} alt={c.name} className="relative z-10 mx-auto h-full w-full object-contain transition duration-700 group-hover:scale-105" />
                      </>
                    ) : (
                      <Img
                        src={c.image}
                        alt={c.name}
                        className={`h-full w-full object-cover transition duration-700 group-hover:scale-105 ${
                          c.image === CAMPUS_PHOTOS.athleticsRace ||
                          c.image === CAMPUS_PHOTOS.danceSociety ||
                          c.image === CAMPUS_PHOTOS.musicSociety
                            ? 'object-bottom'
                            : c.image === CAMPUS_PHOTOS.prefectBoard
                              ? 'object-top'
                              : 'object-center'
                        }`}
                      />
                    )}
                  </div>
                  <div className="p-5 sm:p-6">
                    <div className="text-xs font-semibold uppercase tracking-wider text-gold-600">
                      {c.kind === 'sport' ? 'Sport' : 'Club'}{c.category ? ` · ${c.category}` : ''}
                    </div>
                    <h3 className="mt-1.5 font-serif text-xl font-semibold text-navy-900 sm:text-2xl">{c.name}</h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted sm:leading-7">{c.description}</p>
                    <span className="mt-4 inline-block text-sm font-semibold text-navy-700">Learn more →</span>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[80] grid place-items-end bg-navy-950/60 p-0 backdrop-blur-sm sm:place-items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} onClick={() => setOpen(null)}>
            <motion.div
              role="dialog" aria-modal="true" aria-label={open.name}
              onClick={(e) => e.stopPropagation()}
              initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 60, opacity: 0 }} transition={{ type: 'spring', stiffness: 340, damping: 32 }}
              className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-white pb-safe sm:rounded-3xl"
            >
              <div className="relative overflow-hidden bg-navy-950">
                <div className="pointer-events-none absolute left-1/2 top-2.5 z-20 h-1.5 w-10 -translate-x-1/2 rounded-full bg-white/70 sm:hidden" />
                {open.image === CAMPUS_PHOTOS.dramaSociety ||
                open.image === CAMPUS_PHOTOS.volleyballTeam ||
                open.image === CAMPUS_PHOTOS.mediaUnit ? (
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <img src={open.image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-xl" />
                    <Img src={open.image} alt={open.name} className="relative z-10 h-full w-full object-contain" />
                  </div>
                ) : (
                  <Img
                    src={open.image}
                    alt={open.name}
                    className={`${
                      open.image === CAMPUS_PHOTOS.environmentClub
                        ? 'aspect-[16/9]'
                        : open.image === CAMPUS_PHOTOS.prefectBoard ||
                            open.image === CAMPUS_PHOTOS.danceSociety ||
                            open.image === CAMPUS_PHOTOS.musicSociety
                          ? 'aspect-[3/2]'
                          : 'aspect-[4/3]'
                    } w-full object-cover`}
                  />
                )}
                <button onClick={() => setOpen(null)} className="absolute right-4 top-4 z-20 grid h-11 w-11 place-items-center rounded-full bg-white/95 text-navy-900 shadow" aria-label="Close"><X className="h-5 w-5" /></button>
              </div>
              <div className="p-6 pb-8 sm:p-7">
                <div className="eyebrow">{open.kind === 'sport' ? 'Sport' : 'Club'}{open.category ? ` · ${open.category}` : ''}</div>
                <h3 className="mt-2 font-serif text-3xl font-semibold text-navy-900 sm:text-4xl">{open.name}</h3>
                <p className="mt-4 leading-7 text-muted sm:leading-8">{open.description}</p>
                {open.details && <p className="mt-3 leading-7 text-muted sm:leading-8">{open.details}</p>}
                {open.teacher_in_charge && <div className="mt-5 flex items-center gap-2 text-sm"><User className="h-4 w-4 text-gold-600" /><b>Teacher in charge:</b> {open.teacher_in_charge}</div>}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
