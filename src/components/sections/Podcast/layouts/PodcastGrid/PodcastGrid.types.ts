import type { PodcastSharedContent } from '../../Podcast.types';

export interface PodcastEpisode {
  label: string;
  hook: string;
  thumbnailLabel?: string;
  thumbnailUrl?: string;
}

export interface PodcastGridContent extends PodcastSharedContent {
  viewAllLabel?: string;
  viewAllHref?: string;
  episodes: PodcastEpisode[];
  listenLabel?: string;
  platforms?: { label: string; href?: string }[];
}
