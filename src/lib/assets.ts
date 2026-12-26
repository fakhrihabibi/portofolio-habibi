import type { ImageMetadata } from "astro";
import interpolDivhubinterImg from "../assets/experience/interpol-divhubinter.jpg";
import sisjarOsLab2025Img from "../assets/experience/sisjar-os-lab-2025.jpg";
import sisjarSecurityLabImg from "../assets/experience/sisjar-security-lab.jpg";
import eimTraining1Img from "../assets/organizations/eim-training-1.jpg";
import eimTraining2Img from "../assets/organizations/eim-training-2.jpg";
import hmsiGenesis1Img from "../assets/organizations/hmsi-genesis-1.jpg";
import hmsiGenesis2Img from "../assets/organizations/hmsi-genesis-2.jpg";
import nnm161Img from "../assets/organizations/nnm-16-1.jpg";
import nnm162Img from "../assets/organizations/nnm-16-2.jpg";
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

export const EXPERIENCE_MEDIA: Partial<Record<string, MediaAssetItem[]>> = {
  "interpol-divhubinter-intern": [
    {
      img: interpolDivhubinterImg,
      alt: "Fakhri Muhammad Habibi with fellow interns at the National Central Bureau INTERPOL (Divhubinter Polri) office",
      caption: "Divhubinter Polri / NCB INTERPOL · Jakarta (Jul–Sep 2026)",
    },
  ],
  "sisjar-security-lab-assistant": [
    {
      img: sisjarSecurityLabImg,
      alt: "Fakhri Muhammad Habibi in SISJAR Laboratory assistant uniform",
      caption: "SISJAR Laboratory Assistant · Telkom University (Feb–Jun 2026)",
    },
  ],
  "sisjar-os-lab-assistant-2025": [
    {
      img: sisjarOsLab2025Img,
      alt: "Fakhri Muhammad Habibi in Operating Systems Laboratory assistant uniform",
      caption:
        "Operating Systems Lab Assistant · Telkom University (Aug–Dec 2025)",
    },
  ],
  "eim-laboratory-training-staff": [
    {
      img: eimTraining1Img,
      alt: "EIM Training and Public Lectures division team photo at Telkom University",
      caption:
        "EIM Training & Public Lectures Team · Bandung (Jul 2025–Present)",
    },
    {
      img: eimTraining2Img,
      alt: "Fakhri Muhammad Habibi leading an EIM Laboratory study group session on cybersecurity and networking",
      caption: "EIM Study Group Session · Module 2",
    },
  ],
  "hmsi-genesis-2025-leader": [
    {
      img: hmsiGenesis1Img,
      alt: "HMSI GENESIS 2025 event planning team outdoor group photo",
      caption: "HMSI GENESIS 2025 Core Team · Telkom University (May–Nov 2025)",
    },
    {
      img: hmsiGenesis2Img,
      alt: "HMSI GENESIS 2025 event planning team in official committee uniforms",
      caption: "GENESIS 2025 Event Committee",
    },
  ],
  "nnm-eo-leader-event-planner": [
    {
      img: nnm161Img,
      alt: "Nihon no Matsuri 16 organizing committee group photo at Telkom University Convention Hall",
      caption: "Nihon no Matsuri 16 Committee · Bandung (Jun 2024–Jun 2025)",
    },
    {
      img: nnm162Img,
      alt: "Fakhri Muhammad Habibi as Executive Officer for Nihon no Matsuri 16",
      caption: "Executive Officer · Nihon no Matsuri 16",
    },
  ],
};
