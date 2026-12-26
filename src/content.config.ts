import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import certificationsRaw from "./data/certifications.json";
import educationRaw from "./data/education.json";
import experienceRaw from "./data/experience.json";
import organizationsRaw from "./data/organizations.json";
import profileRaw from "./data/profile.json";
import skillsRaw from "./data/skills.json";
import {
  certificationsListSchema,
  educationListSchema,
  experienceListSchema,
  organizationsListSchema,
  profileSchema,
  projectFrontmatterSchema,
  skillsListSchema,
} from "./schemas/portfolio";

// Validate all structured data files against Zod schemas during sync/check/build.
profileSchema.parse(profileRaw);
educationListSchema.parse(educationRaw);
experienceListSchema.parse(experienceRaw);
organizationsListSchema.parse(organizationsRaw);
skillsListSchema.parse(skillsRaw);
certificationsListSchema.parse(certificationsRaw);

const projects = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/projects" }),
  schema: projectFrontmatterSchema,
});

export const collections = { projects };
