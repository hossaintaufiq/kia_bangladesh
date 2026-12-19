import type { Vehicle } from "./types.ts";
import { pv5Specs } from "./specs/pv5.ts";

export const pv5: Vehicle = {
  slug: "pv5",
  name: "PV5",
  category: "PBV",
  hasVideos: false,
  tagline: "Platform Beyond Vehicle. All-electric modular mobility shaped around you.",
  metaDescription:
    "Explore the all-electric Kia PV5 Passenger. Discover its modular PBV architecture, 412 km WLTP range, 399 mm low step-in floor and full specifications.",
  heroAlt: "All-electric Kia PV5 Passenger in Soft Mint finish",

  intro: {
    title: ["A new era of", "purpose-built electric space"],
    body: [
      "Built on Kia's dedicated E-GMP.S electric platform, the PV5 reimagines what a vehicle can be — combining a flat floor, ultra-low 399 mm step-in height and flexible modular interiors.",
      "Explore its design, interior configurations and complete trim specifications below.",
    ],
  },

  design: {
    filmLabel: "Kia PV5 design showcase",
    title: ["Geometric clarity,", "built to adapt"],
    text: "Clean architectural surfaces, high-mounted Star-Map lighting and wide dual sliding doors turn pure functionality into unmistakable modern design.",
    details: [
      {
        title: "Distinctive PBV silhouette",
        text: "Maximised interior volume inside a city-friendly 4.69 m footprint.",
        alt: "Kia PV5 exterior design silhouette",
      },
      {
        title: "Signature front lighting",
        text: "Technical Star-Map LED DRLs flow seamlessly from the A-pillar with replaceable bumper corners.",
        alt: "Kia PV5 front lighting and grille design",
      },
      {
        title: "Wide dual sliding doors",
        text: "Effortless 775 mm side openings and a 399 mm step-in height welcome every passenger.",
        alt: "Kia PV5 side profile and sliding doors",
      },
      {
        title: "Clean vertical rear tailgate",
        text: "A wide, low-threshold rear opening makes loading luggage and gear effortless.",
        alt: "Kia PV5 rear exterior design",
      },
    ],
  },

  colours: {
    title: "All-electric PBV finish",
    frames: 1,
    zoom: 0.88,
    items: [
      { key: "mint", name: "Soft Mint", swatch: "#b8d0c8" },
    ],
  },

  spotlight: {
    title: "Up to 412 km WLTP range & 30-minute fast charge",
    text: "Dedicated EV efficiency, 150 kW DC rapid charging and 3.6 kW Vehicle-to-Load (V2L) power let the PV5 power both your journey and your devices.",
    alt: "Kia PV5 all-electric range and charging capability",
    details: [
      { label: "Dedicated E-GMP.S electric architecture", alt: "Kia PV5 electric platform" },
      { label: "3.6 kW Vehicle-to-Load (V2L) power", alt: "Kia PV5 V2L power capability" },
    ],
  },

  interior: {
    title: "Modular lounge space with 1,330 l behind row two",
    text: "A completely flat floor, flexible 5- or 7-seat layouts and Kia AddGear modular accessories adapt from family transport to mobile workspace in seconds.",
    cabinAlt: "Kia PV5 spacious open-plan cockpit with 12.9-inch display",
    clips: [
      {
        title: "Effortless family & shuttle access",
        text: "Power sliding doors and a low flat floor make boarding easy for every generation.",
        label: "Kia PV5 passenger boarding and interior",
      },
      {
        title: "Flexible luggage & lifestyle cargo",
        text: "Expand from 1,330 litres up to 3,615 litres with rear seats folded flat.",
        label: "Kia PV5 flexible cargo capacity",
      },
    ],
    features: [
      {
        title: "Expansive second-row lounge",
        text: "Generous legroom, reclining backrests and panoramic glass brighten every ride.",
        alt: "Kia PV5 rear cabin passenger space",
      },
      {
        title: "Flat-floor cargo versatility",
        text: "Low loading floor and wide tailgate fit strollers, luggage or leisure equipment easily.",
        alt: "Kia PV5 rear cargo space",
      },
      {
        title: "12.9” Android Automotive cockpit",
        text: "Dedicated PBV infotainment with OTA updates, app marketplace and wireless connectivity.",
        alt: "Kia PV5 passenger lifestyle use case",
      },
      {
        title: "Kia AddGear modular storage",
        text: "Snap-in trays, cup holders and organisers customise the cabin to your day.",
        alt: "Kia PV5 modular cabin storage",
      },
    ],
  },

  safety: {
    title: "Next-generation ADAS for effortless peace of mind",
    items: [
      {
        title: "Forward Collision-Avoidance Assist",
        text: "Monitors vehicles, pedestrians and cyclists to warn and brake when needed.",
        alt: "Kia PV5 forward collision avoidance assist",
      },
      {
        title: "Highway Driving Assist 2",
        text: "Maintains lane centring and safe following distance smoothly on open roads.",
        alt: "Kia PV5 highway driving assist",
      },
      {
        title: "360° Surround View Monitor",
        text: "Bird's-eye camera views make parking and urban manoeuvres stress-free.",
        alt: "Kia PV5 surround view monitor",
      },
      {
        title: "Blind-Spot & Safe Exit Assist",
        text: "Alerts passengers to approaching traffic before opening the rear sliding doors.",
        alt: "Kia PV5 blind-spot and safe exit safety",
      },
    ],
    clip: {
      title: "Engineered to protect every occupant",
      text: "High-strength EV body protection, 7 airbags and intelligent parking sensors safeguard every trip.",
      label: "Kia PV5 safety architecture",
    },
  },

  experience: {
    label: "Living with the Kia PV5",
    title: "One electric platform, endless possibilities",
    items: [
      {
        title: "Quiet zero-emission refinement",
        text: "Instant electric torque and whisper-quiet cabin insulation make urban travel serene.",
      },
      {
        title: "Always up to date",
        text: "Over-the-air software updates and Digital Key 2.0 keep your PV5 evolving over time.",
      },
    ],
  },

  closing: {
    title: "Step into the future of mobility with PV5",
    alt: "Kia PV5 Passenger lifestyle scene",
  },

  specs: pv5Specs,
};
