import type { FAQAccordionContent } from './FAQAccordion.types';

const QUESTION = '[QUESTION ABOUT THE SERVICES OR LOGISTICS?]';
const ANSWER =
  '[A clear, concise answer that handles the objection and sets expectations about how this works, what is included, and what happens next.]';

export const FAQAccordionDefaults: FAQAccordionContent = {
  heading: 'Frequently Asked Questions',
  items: [
    { question: QUESTION, answer: ANSWER },
    { question: QUESTION, answer: ANSWER },
    { question: QUESTION, answer: ANSWER },
    { question: QUESTION, answer: ANSWER },
  ],
};
