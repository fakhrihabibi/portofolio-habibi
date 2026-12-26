import { getCollection, type CollectionEntry } from "astro:content";
import certificationsRaw from "../data/certifications.json";
import educationRaw from "../data/education.json";
import experienceRaw from "../data/experience.json";
import organizationsRaw from "../data/organizations.json";
import profileRaw from "../data/profile.json";
import skillsRaw from "../data/skills.json";
import {
  certificationsListSchema,
  educationListSchema,
  experienceListSchema,
  organizationsListSchema,
  profileSchema,
  skillsListSchema,
  type ProfileData,
} from "../schemas/portfolio";
export { getCredentialStatus, getCurrentYearMonthJakarta } from "./credentials";

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function compareDatesDesc(
  a: { startDate: string; endDate?: string | null },
  b: { startDate: string; endDate?: string | null },
): number {
  if (a.startDate !== b.startDate) {
    return b.startDate.localeCompare(a.startDate);
  }
  const aEnd = a.endDate ?? "9999-99";
  const bEnd = b.endDate ?? "9999-99";
  return bEnd.localeCompare(aEnd);
}

export interface OrganizationGroup<T> {
  organization: string;
  location?: string;
  positions: T[];
}

export function groupByOrganization<
  T extends {
    organization: string;
    location?: string;
    startDate: string;
    endDate?: string | null;
  },
>(records: T[]): OrganizationGroup<T>[] {
  const sorted = [...records].sort(compareDatesDesc);
  const groups: OrganizationGroup<T>[] = [];
  const byOrg = new Map<string, OrganizationGroup<T>>();

  for (const rec of sorted) {
    const existing = byOrg.get(rec.organization);
    if (existing) {
      existing.positions.push(rec);
      if (!existing.location && rec.location) {
        existing.location = rec.location;
      }
    } else {
      const group: OrganizationGroup<T> = {
        organization: rec.organization,
        location: rec.location,
        positions: [rec],
      };
      byOrg.set(rec.organization, group);
      groups.push(group);
    }
  }

  return groups;
}

export function formatSingleDate(dateStr: string): string {
  const parts = dateStr.split("-");
  if (parts.length >= 2) {
    const m = Number(parts[1]);
    if (m >= 1 && m <= 12) {
      return `${MONTH_NAMES[m - 1]} ${parts[0]}`;
    }
  }
  return dateStr;
}

export function formatDateRange(
  startDate: string,
  endDate?: string | null,
): string {
  const start = formatSingleDate(startDate);
  const end = endDate ? formatSingleDate(endDate) : "Present";
  return `${start} – ${end}`;
}

export function formatCredentialType(
  type:
    "professional-certification" | "training-certificate" | "course-completion",
): string {
  if (type === "professional-certification")
    return "Professional Certification";
  if (type === "training-certificate") return "Training Certificate";
  return "Course Completion";
}

export function getPublishedProfile(): ProfileData | null {
  const parsed = profileSchema.parse(profileRaw);
  return parsed.publicationStatus === "published" ? parsed : null;
}

export function getPublishedEducation() {
  return educationListSchema
    .parse(educationRaw)
    .filter((item) => item.publicationStatus === "published")
    .sort(compareDatesDesc);
}

export function getPublishedExperience() {
  return experienceListSchema
    .parse(experienceRaw)
    .filter((item) => item.publicationStatus === "published")
    .sort(compareDatesDesc);
}

export function getPublishedOrganizations() {
  return organizationsListSchema
    .parse(organizationsRaw)
    .filter((item) => item.publicationStatus === "published")
    .sort(compareDatesDesc);
}

export function getPublishedSkills() {
  return skillsListSchema
    .parse(skillsRaw)
    .filter((cat) => cat.publicationStatus === "published")
    .map((cat) => ({
      ...cat,
      items: cat.items.filter((item) => item.publicationStatus === "published"),
    }))
    .filter((cat) => cat.items.length > 0);
}

export function getPublishedCertifications() {
  return certificationsListSchema
    .parse(certificationsRaw)
    .filter(
      (item) =>
        item.publicationStatus === "published" &&
        !/coursera/i.test(item.issuer) &&
        !/coursera/i.test(item.trainingProvider ?? ""),
    )
    .sort((a, b) => b.issueDate.localeCompare(a.issueDate));
}

export async function getPublishedProjects(): Promise<
  CollectionEntry<"projects">[]
> {
  const items = await getCollection(
    "projects",
    ({ data }) => data.publicationStatus === "published",
  );
  return items.sort((a, b) => a.data.order - b.data.order);
}
