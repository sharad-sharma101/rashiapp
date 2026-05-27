import { z } from 'zod';

export const onboardingSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  birthDate: z.string().min(1, { message: "Date of birth is required." }),
  birthTime: z.string().min(1, { message: "Time of birth is required." }),
  birthPlace: z.string().min(2, { message: "Place of birth is required." }),
});

export type OnboardingInput = z.infer<typeof onboardingSchema>;
export default onboardingSchema;
