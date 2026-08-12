import { z } from 'zod';

export const OWMGeocodeItemSchema = z.object({
  name: z.string().catch('Unknown'),

  local_names: z
    .record(z.string(), z.string())
    .optional(),

  lat: z.number().min(-90).max(90),
  lon: z.number().min(-180).max(180),

  country: z.string().catch('??'),

  state: z.string().optional(),
});

export const OWMGeocodeResponseSchema = z.array(OWMGeocodeItemSchema);

export type OWMGeocodeRawList = z.infer<typeof OWMGeocodeResponseSchema>;
export type OWMGeocodeRawItem = z.infer<typeof OWMGeocodeItemSchema>;

export interface AppLocation {
  id: string;
  name: string;
  country: string;
  state?: string;
  lat: number;
  lon: number;
}
