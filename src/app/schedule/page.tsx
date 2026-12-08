import type { Metadata } from 'next';
import Image from 'next/image';
import { Button, Marquee, PageHero, SectionHeading } from '@/components/UI';
import { RouteCarousel, type RouteSlide } from '@/components/RouteCarousel';
import { Reveal, Stagger, StaggerItem } from '@/components/Motion';
import { CTABand } from '@/components/CTABand';
import { IMG, ux } from '@/lib/images';
import { SCHEDULE } from '@/lib/content';

export const metadata: Metadata = {
  title: 'The Weekly Rhythm',
  description:
    'An intentional weekly schedule for movement, growth, recovery, and connection at Élan Forge.',
};

const WALKS: RouteSlide[] = [
  {
    src: '/walks/walk-1.webp',
    alt: 'Map of a walking route looping around the Capitol Reflecting Pool, showing 6.21 miles in 1:50:34',
    title: 'Capitol Reflecting Pool Loop',
    meta: 'A steady loop around the Capitol Reflecting Pool and Union Square before heading north along the Mall.',
    stats: [
      { label: 'Miles', value: '6.21' },
      { label: 'Time', value: '1:50' },
      { label: 'Avg mph', value: '3.4' },
    ],
  },
  {
    src: '/walks/walk-2.webp',
    alt: 'Full route map from the Capitol to the Lincoln Memorial Reflecting Pool and around President\'s Park',
    title: 'The Full Mall Circuit',
    meta: 'From the Capitol to the Lincoln Memorial Reflecting Pool, around President\'s Park, and back down the National Mall.',
  },
  {
    src: '/walks/walk-3.webp',
    alt: 'Map of an out-and-back walk from the Capitol to the Lincoln Memorial, showing 5.36 miles in 1:36:26',
    title: 'Capitol to Lincoln',
    meta: 'An out-and-back along the length of the National Mall, end to end, at a conversational pace.',
    stats: [
      { label: 'Miles', value: '5.36' },
      { label: 'Time', value: '1:36' },
      { label: 'Avg mph', value: '3.3' },
    ],
  },
];

export default function SchedulePage() {
  return (
    <>
      <PageHero
        eyebrow="The Weekly Rhythm"
        title="An intentional schedule for movement, growth, recovery, and connection."
        lede="Six touchpoints a week. Train hard, recover well, talk honestly, and reset with intention."
        image={IMG.schedule}
      />

      <Marquee
        words={SCHEDULE.map((s) => `${s.day} ${s.time} — ${s.title}`)}
      />

      <section className="bg-cream-200 py-24 md:py-32">
        <div className="container-x">
          <Stagger className="space-y-5">
            {SCHEDULE.map((s) => (
              <StaggerItem key={s.day}>
                <article className="group grid items-center gap-6 border border-forest-700/10 bg-cream-100 p-6 transition-colors duration-500 hover:bg-white md:grid-cols-[200px_1fr_220px] md:p-8">
                  <div>
                    <p className="h-display text-3xl text-forest-800">{s.day}</p>
                    <p className="mt-2 text-[11px] uppercase tracking-widest2 text-gold-600">
                      {s.time}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl text-forest-800">{s.title}</h3>
                    <span className="mt-4 block h-px w-8 bg-gold-400 transition-all duration-500 group-hover:w-20" />
                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-forest-700/75">
                      {s.body}
                    </p>
                  </div>

                  <div className="relative aspect-[16/10] overflow-hidden md:aspect-[4/3]">
                    <Image
                      src={ux(s.image, 700)}
                      alt={s.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 220px"
                      className="object-cover transition-transform duration-[1400ms] group-hover:scale-105"
                    />
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.15}>
            <div className="mt-14 flex flex-col items-center gap-5 text-center">
              <p className="max-w-xl body-lg">
                Sessions are small by design. Reserve your place and we&apos;ll confirm your
                first week by email.
              </p>
              <Button href="/join" variant="cream">
                Reserve Your Spot
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Community walks carousel */}
      <section className="relative isolate overflow-hidden bg-forest-950 py-24 md:py-36 grain">
        <div className="container-x">
          <SectionHeading
            eyebrow="On The Move"
            title="Miles logged on the National Mall."
            lede="Community walks are part of the rhythm. Here are a few of the routes we've covered together, from the Capitol to the Lincoln Memorial."
            dark
          />
          <Reveal delay={0.15}>
            <div className="mt-16">
              <RouteCarousel slides={WALKS} />
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand
        eyebrow="Élan Community Meetup"
        title="Train together. Build relationships."
        lede="Saturdays at 9:00 AM — connect over coffee, a smoothie, or simply a glass of water."
        image={IMG.meetup}
      />
    </>
  );
}
