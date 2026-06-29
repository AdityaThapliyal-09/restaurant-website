import { z } from "zod";

export const reservationSchema = z.object({
  firstName: z
    .string()
    .min(2, "First name must be at least 2 characters")
    .max(50),
  lastName: z
    .string()
    .min(2, "Last name must be at least 2 characters")
    .max(50),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .min(10, "Please enter a valid phone number")
    .max(20),
  guests: z
    .string()
    .min(1, "Please select number of guests"),
  date: z
    .string()
    .min(1, "Please select a date"),
  time: z
    .string()
    .min(1, "Please select a time"),
  occasion: z.string().optional(),
  specialRequests: z.string().max(500).optional(),
});

export type ReservationFormData = z.infer<typeof reservationSchema>;

export const timeSlots = [
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
  "9:00 PM",
  "9:30 PM",
  "10:00 PM",
];

export const occasions = [
  "Birthday",
  "Anniversary",
  "Business Dinner",
  "Date Night",
  "Celebration",
  "Just Dining",
  "Other",
];

export const guestOptions = [
  "1 Guest",
  "2 Guests",
  "3 Guests",
  "4 Guests",
  "5 Guests",
  "6 Guests",
  "7 Guests",
  "8 Guests",
  "9 Guests",
  "10 Guests",
  "11 Guests",
  "12 Guests",
];
