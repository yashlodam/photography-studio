import React from 'react';
import { MessageSquare, CalendarHeart, Camera, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';

const steps = [
  {
    number: '01',
    title: "Let's Connect",
    description:
      'Share your occasion date, venue, and vision via our booking form or WhatsApp so we can check availability.',
    icon: MessageSquare,
  },
  {
    number: '02',
    title: 'Plan Your Experience',
    description:
      'Together we shape your timeline, lighting windows, portrait locations, and storytelling priorities.',
    icon: CalendarHeart,
  },
  {
    number: '03',
    title: 'Capture the Moments',
    description:
      'We photograph and film calmly and unobtrusively, letting real emotions unfold naturally.',
    icon: Camera,
  },
  {
    number: '04',
    title: 'Relive Your Memories',
    description:
      'Receive your thoughtfully curated photograph gallery, cinematic films, and optional heirloom keepsakes.',
    icon: BookOpen,
  },
];

export default function PhotographyProcess() {
  return (
    <section className="py-16 sm:py-24 lg:py-28 bg-editorial-dots">
      <Container wide>
        <SectionHeading
          eyebrow="How We Work"
          title="From Your Story to Your Memories."
          description="A calm, collaborative process designed to let you stay fully present while we preserve every meaningful detail."
          align="center"
          className="mb-10 sm:mb-12 lg:mb-14"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 items-stretch">
          {steps.map(({ number, title, description, icon: Icon }, idx) => (
            <motion.div
              key={number}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.65, delay: idx * 0.08 }}
              className="group relative h-full bg-[#F7F4EF]/90 hover:bg-[#FFFFFF] border border-[#292522]/10 hover:border-[#9A8170]/45 p-7 xl:p-9 flex flex-col gap-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-26px_rgba(41,37,34,0.3)]"
            >
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-[2px] bg-[#9A8170] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out"
              />
              <div className="flex items-center justify-between">
                <span className="font-serif text-3xl text-[#9A8170] font-light tabular-nums">
                  {number}
                </span>
                <Icon className="w-5 h-5 text-[#292522]/70" strokeWidth={1.35} />
              </div>

              <div className="space-y-2.5 pt-2 border-t border-[#292522]/10">
                <h3 className="font-serif text-2xl text-[#292522] font-light">{title}</h3>
                <p className="text-sm leading-[1.75] text-[#766B63] font-light">{description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
