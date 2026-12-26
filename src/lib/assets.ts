import type { ImageMetadata } from "astro";
import portraitImg from "../assets/profile/portrait.jpg";
import panjirMapImg from "../assets/projects/panjir/gis-map.png";
import panjirHomeImg from "../assets/projects/panjir/homepage.png";
import sipintarDashboardImg from "../assets/projects/sipintar/dashboard.png";
import sipintarHistoryImg from "../assets/projects/sipintar/history.png";
import sipintarLoginImg from "../assets/projects/sipintar/login.png";
import sipintarTellerImg from "../assets/projects/sipintar/teller.png";
import sipintarWithdrawalImg from "../assets/projects/sipintar/withdrawal.png";

export type ProjectSlug = "sipintar" | "panjir";

export interface MediaAssetItem {
  img: ImageMetadata;
  alt: string;
  caption: string;
}

export interface ProjectMediaSet {
  cover: MediaAssetItem;
  gallery: MediaAssetItem[];
}

export const RESUME_PDF_PATH = "/resume/Fakhri_Muhammad_Habibi_Resume.pdf";

export const PORTRAIT_ASSET: MediaAssetItem = {
  img: portraitImg,
  alt: "Portrait of Fakhri Muhammad Habibi",
  caption: "Fakhri Muhammad Habibi",
};

export const PROJECT_MEDIA: Record<ProjectSlug, ProjectMediaSet> = {
  sipintar: {
    cover: {
      img: sipintarDashboardImg,
      alt: "SIPINTAR Loket Teller Dashboard interface",
      caption: "Loket Teller Dashboard — sipintar.xyz",
    },
    gallery: [
      {
        img: sipintarLoginImg,
        alt: "SIPINTAR login screen",
        caption: "Authentication View",
      },
      {
        img: sipintarTellerImg,
        alt: "SIPINTAR Teller deposit form",
        caption: "Teller — Deposit Form (Setoran)",
      },
      {
        img: sipintarWithdrawalImg,
        alt: "SIPINTAR Teller withdrawal form",
        caption: "Teller — Withdrawal Form (Penarikan)",
      },
      {
        img: sipintarHistoryImg,
        alt: "SIPINTAR transaction history filter",
        caption: "Teller — Transaction History & Log",
      },
    ],
  },
  panjir: {
    cover: {
      img: panjirMapImg,
      alt: "PANJIR interactive flood-risk GIS map",
      caption: "Interactive Flood-Risk GIS Map — panjir.my.id/peta",
    },
    gallery: [
      {
        img: panjirHomeImg,
        alt: "PANJIR public homepage",
        caption: "Landing & Overview",
      },
      {
        img: panjirMapImg,
        alt: "PANJIR interactive GIS map",
        caption: "Geospatial Map View (Leaflet)",
      },
    ],
  },
};
