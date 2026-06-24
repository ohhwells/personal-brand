/** Shared fields across all About layouts — see layout-archetypes.md */
export interface AboutSharedContent {
  heading: string;
  /** Body copy. Split on blank lines into paragraphs. */
  body: string;
}
