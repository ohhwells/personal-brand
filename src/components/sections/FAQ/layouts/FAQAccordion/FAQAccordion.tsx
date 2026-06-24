'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Container } from '@/components/layout/Container';
import { Plus } from '@/components/ui/Icons';
import { cn } from '@/lib/utils';
import type { FAQAccordionContent } from './FAQAccordion.types';
import './FAQAccordion.styles.css';

export function FAQAccordion({ content }: { content: FAQAccordionContent }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="section faq">
      <Container>
        <h2 className="section-heading faq__heading">{content.heading}</h2>
        {content.subheading && <p className="lead faq__sub">{content.subheading}</p>}

        <ul className="faq__list">
          {content.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={i} className="faq__item">
                <button
                  className="faq__q"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span>{item.question}</span>
                  <Plus className={cn('faq__icon', isOpen && 'is-open')} size={20} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="faq__a-wrap"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="faq__a">{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
