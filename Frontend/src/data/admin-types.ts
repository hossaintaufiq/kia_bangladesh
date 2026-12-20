import type {
  Captioned,
  SpecColorSwatch,
  SpecDimension,
  VehicleClip,
  VehicleColour,
} from "@/data/vehicles/types";

export type UserRole =
  | "super_admin"
  | "marketing_editor"
  | "sales_desk"
  | "service_advisor";

export type ContentStatus = "draft" | "published";

export type VehicleContentJson = {
  intro: { title: [string, string]; body: string[] };
  design: {
    filmLabel: string;
    title: [string, string];
    text: string;
    details: Captioned[];
  };
  colours: {
    title: string;
    frames: number;
    zoom: number;
    items: VehicleColour[];
  };
  spotlight: {
    title: string;
    text: string;
    alt: string;
    details: { label: string; alt: string }[];
  };
  interior: {
    title: string;
    text: string;
    cabinAlt: string;
    clips: [VehicleClip, VehicleClip];
    features: Captioned[];
  };
  safety: {
    title: string;
    items: Captioned[];
    clip: { title: string; text: string; label: string };
  };
  experience: {
    label: string;
    title: string;
    items: { title: string; text: string }[];
  };
  closing: { title: string; alt: string };
};

export type VehicleMediaOverrides = {
  hero?: string;
  closing?: string;
  cabin?: string;
  spotlight?: string;
  nav?: string;
};

export type TrimSpecsJson = {
  highlights: string[];
  exteriorColors: SpecColorSwatch[];
  interiorColors: SpecColorSwatch[];
  dimensions: SpecDimension[];
  powertrain: string[];
  exterior: string[];
  interior: string[];
  safety: string[];
  convenience: string[];
  infotainment: string[];
};
