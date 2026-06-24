import type { PodcastGridContent } from './PodcastGrid.types';

const HOOK = 'One line hook explaining why this episode matters to the listener.';

export const PodcastGridDefaults: PodcastGridContent = {
  heading: 'The [BRAND] Podcast',
  subheading: 'Interviews with experts and deep dives into [TOPIC].',
  viewAllLabel: 'See all episodes',
  viewAllHref: '/podcast',
  episodes: [
    { label: 'Episode 1: [EPISODE TITLE]', hook: HOOK, thumbnailLabel: 'Thumbnail' },
    { label: 'Episode 2: [EPISODE TITLE]', hook: HOOK, thumbnailLabel: 'Thumbnail' },
    { label: 'Episode 3: [EPISODE TITLE]', hook: HOOK, thumbnailLabel: 'Thumbnail' },
  ],
  listenLabel: 'Listen on:',
  platforms: [{ label: 'Apple' }, { label: 'Spotify' }, { label: 'Overcast' }],
};
