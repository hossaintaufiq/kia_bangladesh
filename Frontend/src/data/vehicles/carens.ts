import type { Vehicle } from "./types.ts";
import { carensSpecs } from "./specs/carens.ts";

export const carens: Vehicle = {
  slug: "carens",
  name: "Carens",
  category: "MPV",
  hasVideos: false,
  tagline: "From a different world. Space reimagined for modern families.",
  metaDescription:
    "Explore the Kia Carens in 360°. Discover its three-row comfort, colours, specifications, safety and family versatility.",
  heroAlt: "Kia Carens three-row recreational vehicle on an open road",

  intro: {
    title: ["Three rows of comfort,", "zero compromise"],
    body: [
      "The Kia Carens blends SUV-inspired stance with effortless three-row practicality, offering generous space for six or seven passengers and everything they bring along.",
      "Spin it through a full circle below, choose your colour and explore every trim specification in detail.",
    ],
  },

  design: {
    filmLabel: "Kia Carens design overview",
    title: ["Bold SUV presence,", "MPV versatility"],
    text: "Star-map LED lighting, sculpted body lines and a confident roofline give the Carens a commanding look that stands out on every family journey.",
    details: [
      {
        title: "Digital Tiger Face front",
        text: "Crisp horizontal accents and sharp headlamps create a distinctive signature.",
        alt: "Front design of the Kia Carens",
      },
      {
        title: "Sculpted side profile",
        text: "A long wheelbase and clean chrome beltline highlight its spacious cabin.",
        alt: "Side silhouette of the Kia Carens",
      },
      {
        title: "Star-map LED tail lamps",
        text: "Connected rear lighting adds width and unmistakable road presence.",
        alt: "Rear tail lamps of the Kia Carens",
      },
      {
        title: "Dual-tone crystal-cut alloys",
        text: "Refined 16-inch alloy wheels complete the Carens stance.",
        alt: "Alloy wheel on the Kia Carens",
      },
    ],
  },

  colours: {
    title: "Four colours, every angle",
    frames: 36,
    zoom: 0.85,
    items: [
      { key: "blue", name: "Imperial Blue", swatch: "#1c2a6b" },
      { key: "silver", name: "Sparkling Silver", swatch: "#bfc4c7" },
      { key: "grey", name: "Gravity Grey", swatch: "#3d4348" },
      { key: "black", name: "Aurora Black Pearl", swatch: "#15181a" },
    ],
  },

  spotlight: {
    title: "Effortless performance for every road",
    text: "Responsive petrol and diesel powertrains paired with smooth transmissions make city commutes and highway getaways equally relaxed.",
    alt: "Kia Carens Smartstream powertrain spotlight",
    details: [
      { label: "Refined multi-powertrain lineup", alt: "Kia Carens engine and transmission" },
      { label: "One-touch easy electric tumble", alt: "Kia Carens second row easy tumble access" },
    ],
  },

  interior: {
    title: "A cabin designed around every passenger",
    text: "Wraparound architecture, roof-flushed AC vents across all three rows and thoughtful storage make every seat the best seat.",
    cabinAlt: "Kia Carens spacious wraparound dashboard and three-row interior",
    clips: [
      {
        title: "Skylight sunroof",
        text: "Let natural light fill the cabin and open up every journey.",
        label: "Kia Carens sunroof and open interior",
      },
      {
        title: "Ambient mood lighting",
        text: "64-colour cabin illumination sets the tone for evening drives.",
        label: "Kia Carens interior mood lighting",
      },
    ],
    features: [
      {
        title: "Panoramic infotainment display",
        text: "A crisp 26.03 cm touchscreen brings navigation, media and smartphone connectivity together.",
        alt: "Kia Carens central touchscreen infotainment",
      },
      {
        title: "Ventilated front seats",
        text: "Stay cool and comfortable through warm summer traffic.",
        alt: "Kia Carens ventilated front seating",
      },
      {
        title: "Smart pure air purifier",
        text: "Built-in air purification keeps cabin air fresh for the whole family.",
        alt: "Kia Carens smart pure air purifier",
      },
      {
        title: "Flexible three-row seating",
        text: "Reclining, sliding and folding seats adapt instantly from passengers to luggage.",
        alt: "Kia Carens flexible rear seating layout",
      },
    ],
  },

  safety: {
    title: "Standard Hi-Secure safety for everyone on board",
    items: [
      {
        title: "Six airbags standard",
        text: "Front, side and curtain airbags protect passengers across all three rows.",
        alt: "Kia Carens six-airbag safety system",
      },
      {
        title: "All-wheel disc brakes & ESC",
        text: "Electronic Stability Control, Vehicle Stability Management and all-wheel disc brakes keep you composed.",
        alt: "Kia Carens braking and stability control",
      },
      {
        title: "Hill-start & downhill control",
        text: "Confident launches on steep inclines and controlled descents on uneven roads.",
        alt: "Kia Carens cabin and hill assist technology",
      },
      {
        title: "Highline tyre pressure monitor",
        text: "Live tyre pressure readouts alert you before small issues become stops.",
        alt: "Kia Carens wheel and TPMS monitoring",
      },
    ],
    clip: {
      title: "360° confidence in tight spaces",
      text: "Front and rear parking sensors paired with a rear camera make city parking effortless.",
      label: "Kia Carens safety and parking assistance",
    },
  },

  experience: {
    label: "Inside the Kia Carens",
    title: "Built for every chapter of family life",
    items: [
      {
        title: "Calm on the daily commute",
        text: "Plush suspension, quiet insulation and intuitive controls turn busy mornings into smooth drives.",
      },
      {
        title: "Ready for long weekends",
        text: "Generous three-row space, USB-C ports in every row and flexible cargo room make getting away simple.",
      },
    ],
  },

  closing: {
    title: "Step inside a bigger world with Carens",
    alt: "Kia Carens exterior view",
  },

  specs: carensSpecs,
};
