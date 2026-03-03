import { z } from "zod";

export const villageSubmitSchema = z.object({
  name: z.string().min(2),
  short_description: z.string().min(10).max(200),
  description: z.string().min(50),
  type: z.enum(["ecovillage","intentional_community","permaculture_farm","retreat_center","cohousing","transition_town","off_grid"]),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  country: z.string().min(2),
  region: z.string().min(2),
  address: z.string().optional(),
  website: z.string().url().optional().or(z.literal("")),
  email: z.string().email().optional().or(z.literal("")),
  contact_email: z.string().email().optional().or(z.literal("")),
  phone: z.string().optional(),
  founded_year: z.number().min(1900).max(new Date().getFullYear()).optional(),
  population: z.number().min(1).optional(),
  practices: z.array(z.string()).optional(),
});

export const reviewSchema = z.object({
  rating: z.number().min(1).max(5),
  title: z.string().min(3).max(100),
  body: z.string().min(20),
  visited_at: z.string().optional(),
});

export const eventSchema = z.object({
  title: z.string().min(3).max(200),
  description: z.string().min(20),
  type: z.enum(["workshop","festival","retreat","workday","celebration","open_day","other"]),
  start_date: z.string(),
  end_date: z.string().optional(),
  is_free: z.boolean(),
  price: z.string().optional(),
  max_attendees: z.number().min(1).optional(),
});

export const resourceSchema = z.object({
  title: z.string().min(3).max(200),
  description: z.string().min(10),
  category: z.enum(["tools","seeds","materials","knowledge","transport","food","other"]),
  type: z.enum(["offering","requesting"]),
  location: z.string().min(2),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, { message: "Passwords don't match", path: ["confirmPassword"] });

export type VillageSubmitInput = z.infer<typeof villageSubmitSchema>;
export type ReviewInput = z.infer<typeof reviewSchema>;
export type EventInput = z.infer<typeof eventSchema>;
export type ResourceInput = z.infer<typeof resourceSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
