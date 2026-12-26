import { z } from "astro/zod";

export const publicationStatusSchema = z.enum(["draft", "published"]);
export const projectStatusSchema = z.enum([
  "planned",
  "in-progress",
  "completed",
  "deployed",
]);
export const localeSchema = z.enum(["en", "id"]);

export const safeHttpsUrlSchema = z.url().refine(
  (value) => {
    try {
      return new URL(value).protocol === "https:";
    } catch {
      return false;
    }
  },
  { message: "Only HTTPS URLs are allowed." },
);

export const dateStringSchema = z
  .string()
  .regex(/^\d{4}(-\d{2}(-\d{2})?)?$/, "Expected YYYY, YYYY-MM, or YYYY-MM-DD")
  .refine((val) => {
    const parts = val.split("-");
    if (parts[1]) {
      const m = Number(parts[1]);
      if (m < 1 || m > 12) return false;
    }
    if (parts[2]) {
      const d = Number(parts[2]);
      if (d < 1 || d > 31) return false;
    }
    return true;
  }, "Invalid calendar month or day");

export const localizedTextSchema = z.object({
  en: z.string().min(1),
  id: z.string().min(1).optional(),
});

export const profileSchema = z.object({
  id: z.string().min(1),
  fullName: z.string().min(1),
  headline: localizedTextSchema,
  summary: localizedTextSchema,
  focusAreas: z.array(z.string().min(1)).min(1),
  publicReferences: z.object({
    github: safeHttpsUrlSchema.optional(),
    linkedin: safeHttpsUrlSchema.optional(),
  }),
  languages: z
    .array(
      z.object({
        name: z.string().min(1),
        proficiency: z.string().min(1),
      }),
    )
    .optional(),
  publicationStatus: publicationStatusSchema,
  notes: z.string().optional(),
});

export const educationItemSchema = z.object({
  id: z.string().min(1),
  institution: z.string().min(1),
  degree: z.string().min(1),
  fieldOfStudy: z.string().min(1),
  startDate: dateStringSchema,
  endDate: dateStringSchema.nullable().optional(),
  highlights: z.array(z.string().min(1)).default([]),
  publicationStatus: publicationStatusSchema,
});

export const experienceItemSchema = z.object({
  id: z.string().min(1),
  role: z.string().min(1),
  organization: z.string().min(1),
  category: z.enum(["employment", "internship", "laboratory", "freelance"]),
  employmentType: z.string().min(1).optional(),
  workMode: z.enum(["On-site", "Hybrid", "Remote"]).optional(),
  location: z.string().min(1).optional(),
  startDate: dateStringSchema,
  endDate: dateStringSchema.nullable().optional(),
  responsibilities: z.array(z.string().min(1)).default([]),
  technicalCompetencies: z.array(z.string().min(1)).default([]),
  evidenceLinks: z.array(safeHttpsUrlSchema).default([]),
  publicationStatus: publicationStatusSchema,
});

export const organizationItemSchema = z.object({
  id: z.string().min(1),
  organization: z.string().min(1),
  role: z.string().min(1),
  employmentType: z.string().min(1).optional(),
  workMode: z.enum(["On-site", "Hybrid", "Remote"]).optional(),
  location: z.string().min(1).optional(),
  startDate: dateStringSchema,
  endDate: dateStringSchema.nullable().optional(),
  responsibilities: z.array(z.string().min(1)).default([]),
  technicalCompetencies: z.array(z.string().min(1)).default([]),
  evidenceLinks: z.array(safeHttpsUrlSchema).default([]),
  publicationStatus: publicationStatusSchema,
});

export const skillCategorySchema = z.object({
  id: z.string().min(1),
  category: z.enum([
    "network-engineering",
    "cybersecurity",
    "it-infrastructure",
    "enterprise-systems",
  ]),
  label: localizedTextSchema,
  items: z.array(
    z.object({
      id: z.string().min(1),
      name: z.string().min(1),
      context: z.string().min(1).optional(),
      evidenceRef: z.string().min(1).optional(),
      publicationStatus: publicationStatusSchema,
    }),
  ),
  publicationStatus: publicationStatusSchema,
});

export const certificationItemSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  issuer: z.string().min(1),
  trainingProvider: z.string().min(1).optional(),
  credentialType: z
    .enum([
      "professional-certification",
      "training-certificate",
      "course-completion",
    ])
    .default("professional-certification"),
  issueDate: dateStringSchema,
  expiryDate: dateStringSchema.nullable().optional(),
  verificationUrl: safeHttpsUrlSchema.optional(),
  competencies: z.array(z.string().min(1)).default([]),
  notes: z.string().optional(),
  publicationStatus: publicationStatusSchema,
});

export const educationListSchema = z.array(educationItemSchema);
export const experienceListSchema = z.array(experienceItemSchema);
export const organizationsListSchema = z.array(organizationItemSchema);
export const skillsListSchema = z.array(skillCategorySchema);
export const certificationsListSchema = z.array(certificationItemSchema);

export const projectFrontmatterSchema = z.object({
  title: z.string().min(1),
  slug: z.enum(["sipintar", "panjir"]),
  subtitle: z.string().min(1),
  summary: z.string().min(1),
  category: z.string().min(1),
  projectType: z.string().min(1),
  projectStatus: projectStatusSchema,
  publicationStatus: publicationStatusSchema,
  personalRole: z.string().min(1),
  institution: z.string().min(1).optional(),
  techStack: z.array(z.string().min(1)).min(1),
  order: z.number().int().positive(),
  locale: localeSchema.default("en"),
  links: z
    .object({
      repository: safeHttpsUrlSchema.optional(),
      demo: safeHttpsUrlSchema.optional(),
    })
    .optional(),
  images: z
    .array(
      z.object({
        src: z.string().min(1),
        alt: z.string().min(1),
        caption: z.string().min(1).optional(),
      }),
    )
    .optional(),
});

export type ProfileData = z.infer<typeof profileSchema>;
export type ProjectFrontmatter = z.infer<typeof projectFrontmatterSchema>;
