import type { AboutStoryContent } from './AboutStory.types';

const STORY_PARAGRAPH =
  '[THIS IS A PARAGRAPH OF THE STORY. IT EXPLAINS THE BACKGROUND, THE PIVOTAL MOMENT OF CHANGE, AND THE LESSONS LEARNED ALONG THE WAY TO BUILDING THIS PERSONAL BRAND.]';

export const AboutStoryDefaults: AboutStoryContent = {
  heading: '',
  body: [STORY_PARAGRAPH, STORY_PARAGRAPH, STORY_PARAGRAPH].join('\n\n'),
  imageLabel: 'Personal photo',
  trackRecord: {
    heading: 'The Track Record',
    items: [
      '[KEY CREDIBILITY POINT OR MILESTONE ACHIEVED]',
      '[KEY CREDIBILITY POINT OR MILESTONE ACHIEVED]',
      '[KEY CREDIBILITY POINT OR MILESTONE ACHIEVED]',
      '[KEY CREDIBILITY POINT OR MILESTONE ACHIEVED]',
    ],
  },
  humanFacts: {
    heading: 'A few human facts:',
    items: ['[HUMAN FACT 1]', '[HUMAN FACT 2]', '[HUMAN FACT 3]'],
  },
};
