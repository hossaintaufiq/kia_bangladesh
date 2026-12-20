/**
 * Which photos each product page may show. Only real photographs and renders are
 * listed; small icon files that sit in some slots are recorded as placeholders
 * so the page never stretches them.
 *
 * Names are image slots; "video:x" means the poster of video slot x.
 */
export const GALLERY: Record<string, { exterior: string[]; interior: string[] }> = {
  seltos: {
    exterior: ["hero", "closing", "detail-1", "detail-2", "detail-3", "detail-4", "spotlight-detail-1"],
    interior: ["cabin", "video:tour", "video:clip-1", "video:clip-2", "feature-1", "feature-2", "feature-3", "feature-4"],
  },
  sonet: {
    exterior: ["hero", "closing", "spotlight", "video:tour", "detail-1", "detail-2", "detail-3", "detail-4", "spotlight-detail-1", "spotlight-detail-2"],
    interior: ["cabin", "video:clip-1", "video:clip-2", "feature-1", "feature-2", "feature-3", "feature-4"],
  },
  sportage: {
    exterior: ["hero", "closing", "spotlight", "safety-1"],
    interior: ["cabin", "feature-1", "feature-2", "feature-3", "feature-4"],
  },
  sorento: {
    exterior: ["hero", "closing", "detail-1", "detail-2", "detail-3", "detail-4"],
    interior: ["cabin", "video:clip-2", "feature-2", "feature-3", "feature-4"],
  },
  carens: {
    exterior: ["hero", "detail-1", "detail-2", "detail-3"],
    interior: ["cabin", "feature-2", "feature-3", "feature-4"],
  },
  "carens-clavis": {
    exterior: ["hero", "closing", "detail-1", "detail-2", "detail-3", "detail-4", "safety-3"],
    interior: ["cabin", "feature-1", "feature-2", "feature-3", "feature-4"],
  },
  cerato: {
    exterior: ["hero", "detail-1", "detail-2", "detail-3", "safety-1", "safety-2", "safety-3"],
    interior: ["cabin", "feature-1", "feature-3", "spotlight-detail-1"],
  },
  pv5: {
    exterior: ["closing", "spotlight", "detail-2", "detail-3", "detail-4", "safety-1", "safety-2", "safety-4", "video:clip-1", "video:clip-2"],
    interior: ["cabin", "feature-1", "feature-4", "safety-3"],
  },
};

const PLACEHOLDERS: Record<string, readonly string[]> = {
  "carens-clavis": ["spotlight", "spotlight-detail-1", "spotlight-detail-2", "safety-1", "safety-2", "video:clip-1", "video:safety-clip"],
};

export const isPlaceholder = (slug: string, slot: string) =>
  PLACEHOLDERS[slug]?.includes(slot) ?? false;
