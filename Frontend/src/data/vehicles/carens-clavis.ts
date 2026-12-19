import type { Vehicle } from "./types.ts";
import { carensClavisSpecs } from "./specs/carens-clavis.ts";

export const carensClavis: Vehicle = {
  slug: "carens-clavis",
  name: "Carens Clavis",
  category: "MPV",
  hasVideos: false,
  tagline: "For epic journeys. Elevated design, ADAS Level 2 and panoramic comfort.",
  metaDescription:
    "Explore the Kia Carens Clavis in 360°. See its Star-Map lighting, dual panoramic display, Level 2 ADAS, colours and full trim specifications.",
  heroAlt: "Kia Carens Clavis parked with signature Star-Map LED lighting",

  intro: {
    title: ["Elevated luxury,", "engineered for every row"],
    body: [
      "The Kia Carens Clavis takes family mobility to a bold new level with sharp Opposites United styling, a sweeping dual panoramic display and Level 2 ADAS intelligence.",
      "Rotate it 360° below, switch colours and compare every trim specification.",
    ],
  },

  design: {
    filmLabel: "Kia Carens Clavis exterior showcase",
    title: ["Sharp geometry,", "commanding presence"],
    text: "Ice-cube MFR LED headlamps, Star-Map DRLs and a bold sculpted bonnet give the Carens Clavis an unmistakable modern SUV-inspired character.",
    details: [
      {
        title: "Ice-cube LED headlamps & Star-Map DRLs",
        text: "Precision lighting framed by Kia's Digital Tiger Face creates instant road presence.",
        alt: "Kia Carens Clavis front lighting signature",
      },
      {
        title: "Connected Star-Map tail lamps",
        text: "A sleek full-width rear light bar defines its wide, planted stance.",
        alt: "Kia Carens Clavis rear tail lamps",
      },
      {
        title: "Crystal-cut 17-inch alloys",
        text: "Geometric dual-tone alloy wheels elevate the side silhouette.",
        alt: "Kia Carens Clavis alloy wheels",
      },
      {
        title: "Refined exterior detailing",
        text: "Satin metal skid plates and roof rails bring rugged sophistication.",
        alt: "Kia Carens Clavis exterior details",
      },
    ],
  },

  colours: {
    title: "Five colours, every angle",
    frames: 36,
    zoom: 0.85,
    items: [
      { key: "silver", name: "Ivory Silver Gloss", swatch: "#b4b7ba" },
      { key: "white", name: "Glacier White Pearl", swatch: "#eceeef" },
      { key: "blue", name: "Imperial Blue", swatch: "#1c2a6b" },
      { key: "grey", name: "Gravity Gray", swatch: "#3d4348" },
      { key: "black", name: "Aurora Black Pearl", swatch: "#15181a" },
    ],
  },

  spotlight: {
    title: "Level 2 ADAS with 20 autonomous features",
    text: "Smart cruise control, lane keeping assist and forward collision avoidance work seamlessly to protect every passenger.",
    alt: "Kia Carens Clavis Level 2 ADAS technology",
    details: [
      { label: "Dual-pane panoramic sunroof", alt: "Kia Carens Clavis panoramic sunroof" },
      { label: "Robust 18 Hi-Safety package", alt: "Kia Carens Clavis safety architecture" },
    ],
  },

  interior: {
    title: "A panoramic lounge across all three rows",
    text: "Step into a serene, tech-forward cabin featuring a 67.62 cm dual panoramic display, Bose 8-speaker audio and effortless electric tumble access.",
    cabinAlt: "Kia Carens Clavis dual panoramic cockpit and refined interior",
    clips: [
      {
        title: "Dual-pane panoramic sunroof",
        text: "Open the sky across the cabin for an airy, first-class atmosphere.",
        label: "Kia Carens Clavis dual-pane panoramic sunroof",
      },
      {
        title: "Switchable infotainment & climate panel",
        text: "Seamlessly toggle between media and climate controls with a single touch.",
        label: "Kia Carens Clavis interior controls",
      },
    ],
    features: [
      {
        title: "Dual panoramic display",
        text: "Instrument cluster and navigation unite in one crisp, uninterrupted panel.",
        alt: "Kia Carens Clavis dual panoramic display",
      },
      {
        title: "Bose 8-speaker premium sound",
        text: "Rich, balanced acoustics crafted for every seat in the cabin.",
        alt: "Kia Carens Clavis premium interior audio",
      },
      {
        title: "Ventilated front seats & Boss mode",
        text: "Power-adjustable comfort with cooling airflow and generous second-row legroom.",
        alt: "Kia Carens Clavis ventilated seating",
      },
      {
        title: "Smart air purification & ambient light",
        text: "Fresh cabin air and 64-colour ambient lighting refine every kilometre.",
        alt: "Kia Carens Clavis cabin comfort features",
      },
    ],
  },

  safety: {
    title: "Intelligent safety that thinks ahead",
    items: [
      {
        title: "ADAS Level 2 assistance",
        text: "Radar and camera sensors monitor traffic ahead, beside and behind you.",
        alt: "Kia Carens Clavis ADAS sensors in action",
      },
      {
        title: "Robust 18 Hi-Safety standard",
        text: "Six airbags, ESC, VSM, HAC, DBC and all-wheel disc brakes come standard across trims.",
        alt: "Kia Carens Clavis structural safety features",
      },
      {
        title: "360° camera with blind-view monitor",
        text: "Live side feeds in the cluster and surround view remove guesswork in tight lanes.",
        alt: "Kia Carens Clavis exterior camera coverage",
      },
      {
        title: "Confident multi-powertrain dynamics",
        text: "Responsive petrol, turbo-petrol and diesel options tuned for smooth highway stability.",
        alt: "Kia Carens Clavis performance and chassis",
      },
    ],
    clip: {
      title: "Protected from every angle",
      text: "Smart alerts and autonomous braking help keep every journey calm and predictable.",
      label: "Kia Carens Clavis ADAS safety overview",
    },
  },

  experience: {
    label: "Inside the Kia Carens Clavis",
    title: "Designed for journeys that bring everyone closer",
    items: [
      {
        title: "First-class comfort in every row",
        text: "Roof-mounted AC vents, reclining second-row captain seats and USB-C charging keep every passenger refreshed.",
      },
      {
        title: "Effortless technology at your fingertips",
        text: "Connected telematics, OTA updates and intuitive controls simplify every drive.",
      },
    ],
  },

  closing: {
    title: "Make every journey epic with Carens Clavis",
    alt: "Kia Carens Clavis hero view",
  },

  specs: carensClavisSpecs,
};
