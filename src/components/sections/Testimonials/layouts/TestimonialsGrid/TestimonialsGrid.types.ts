import type { TestimonialsSharedContent } from '../../Testimonials.types';

export interface TestimonialItem {
  quote: string;
  author: string;
  role?: string;
  photoUrl?: string;
}

export interface TestimonialsGridContent extends TestimonialsSharedContent {
  logos?: { label: string }[];
  items: TestimonialItem[];
}
