// Illustrative contract only: there is no backend behind this starter.
export interface Label { en: string; fr: string }
export interface DemoMenuResponse {
  currency: string;
  venues: { id: string; name: string; tagline: Label; sections: { title: Label; items: { name: Label; price: number }[] }[] }[];
}

export function isDemoMenuResponse(value: unknown): value is DemoMenuResponse {
  const data = value as DemoMenuResponse;
  return typeof data?.currency === 'string' && Array.isArray(data.venues) && data.venues.every((venue) =>
    typeof venue.id === 'string' && Array.isArray(venue.sections) && venue.sections.every((section) =>
      Array.isArray(section.items) && section.items.every((item) => Number.isFinite(item.price))));
}
