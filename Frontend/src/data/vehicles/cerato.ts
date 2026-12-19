import type { Vehicle } from "./types.ts";
import { ceratoSpecs } from "./specs/cerato.ts";

export const cerato: Vehicle = {
  slug: "cerato",
  name: "Cerato",
  category: "Sedan",
  hasVideos: false,
  tagline: "Dynamic fastback elegance. Sharp design built for every drive.",
  metaDescription:
    "Explore the Kia Cerato sedan. Discover its athletic fastback silhouette, 10.25-inch panoramic cockpit, Drive Wise safety and complete trim specifications.",
  heroAlt: "Kia Cerato fastback sedan in sleek metallic finish",

  intro: {
    title: ["Fastback poise,", "everyday refinement"],
    body: [
      "The Kia Cerato combines sculpted fastback proportions with a spacious, driver-focused cabin, responsive Smartstream engines and a class-leading 544-litre boot.",
      "Explore its design highlights and full trim-by-trim specifications below.",
    ],
  },

  design: {
    filmLabel: "Kia Cerato exterior showcase",
    title: ["Athletic stance,", "razor-sharp details"],
    text: "Sleek LED headlamps, a bold tiger-nose grille and a flowing roofline give the Cerato unmistakable sports-sedan energy.",
    details: [
      {
        title: "Signature LED headlamps",
        text: "Sharp Star-Map daytime running lights flow seamlessly into the front grille.",
        alt: "Kia Cerato LED headlights close-up",
      },
      {
        title: "Connected LED tail lamps",
        text: "A sleek full-width rear light signature accentuates the fastback rear.",
        alt: "Kia Cerato LED tail lights",
      },
      {
        title: "17-inch machined alloy wheels",
        text: "Geometric two-tone alloys sharpen the Cerato's dynamic road presence.",
        alt: "Kia Cerato 17-inch alloy wheel",
      },
      {
        title: "Aerodynamic fastback profile",
        text: "Clean character lines deliver both poise and highway efficiency.",
        alt: "Kia Cerato side and exterior styling",
      },
    ],
  },

  colours: {
    title: "Sculpted sedan finish",
    frames: 1,
    zoom: 0.88,
    items: [
      { key: "grey", name: "Steel Grey", swatch: "#6c737a" },
    ],
  },

  spotlight: {
    title: "Smart technology that moves with you",
    text: "Wireless smartphone projection, dual-zone climate control and Kia Drive Wise assistance keep every commute effortless.",
    alt: "Kia Cerato advanced cockpit technology",
    details: [
      { label: "Smart Key & remote start", alt: "Kia Cerato smart connectivity feature" },
      { label: "Drive Mode Select dynamics", alt: "Kia Cerato drive modes" },
    ],
  },

  interior: {
    title: "A clean, modern cockpit built around the driver",
    text: "Integrated panoramic displays, 64-colour ambient lighting and generous rear legroom create a refined atmosphere for every passenger.",
    cabinAlt: "Kia Cerato 10.25-inch touchscreen cockpit",
    clips: [
      {
        title: "Panoramic 10.25” touchscreen",
        text: "Crisp navigation, wireless Apple CarPlay and Android Auto within effortless reach.",
        label: "Kia Cerato 10.25-inch touchscreen display",
      },
      {
        title: "Dual-zone automatic climate",
        text: "Independent driver and passenger temperatures paired with dedicated rear AC vents.",
        label: "Kia Cerato dual-zone climate control",
      },
    ],
    features: [
      {
        title: "Supervision digital cluster",
        text: "Clear 4.2-inch TFT driver information display flanked by crisp digital gauges.",
        alt: "Kia Cerato instrument cluster display",
      },
      {
        title: "10.25-inch HD infotainment",
        text: "Seamless touch interface with multi-device Bluetooth and voice recognition.",
        alt: "Kia Cerato 10.25-inch touchscreen",
      },
      {
        title: "Dual-zone climate control",
        text: "Tailored cabin comfort with clean intuitive touch controls.",
        alt: "Kia Cerato dual-zone automatic climate control",
      },
      {
        title: "64-colour ambient mood lighting",
        text: "Subtle architectural illumination elevates night drives.",
        alt: "Kia Cerato refined interior lighting",
      },
    ],
  },

  safety: {
    title: "Confidence engineered into every kilometre",
    items: [
      {
        title: "Hill-Start Assist Control (HAC)",
        text: "Prevents rollback on steep inclines for smooth, confident launches.",
        alt: "Kia Cerato hill-start assist control",
      },
      {
        title: "Electronic Stability Control (ESC)",
        text: "Continuously balances braking and power delivery for composed handling.",
        alt: "Kia Cerato electronic stability control",
      },
      {
        title: "Rear Cross-Traffic Collision Avoidance",
        text: "Watches for approaching vehicles as you reverse out of busy parking bays.",
        alt: "Kia Cerato rear cross-traffic collision avoidance assist",
      },
      {
        title: "Six airbags & high-strength body",
        text: "Comprehensive occupant protection paired with Forward Collision and Lane Keeping Assist.",
        alt: "Kia Cerato safety technology",
      },
    ],
    clip: {
      title: "Composed stability in every turn",
      text: "Responsive chassis tuning and active safety systems work quietly in the background.",
      label: "Kia Cerato active stability control",
    },
  },

  experience: {
    label: "Driving the Kia Cerato",
    title: "Balanced poise for city streets and open highways",
    items: [
      {
        title: "Smooth Smartstream efficiency",
        text: "Refined 1.6L and 2.0L petrol engines paired with a 6-speed automatic deliver effortless response.",
      },
      {
        title: "Generous 544-litre luggage space",
        text: "Smart hands-free trunk access and 60:40 folding rear seats make business trips and family runs simple.",
      },
    ],
  },

  closing: {
    title: "Experience dynamic sedan refinement with Cerato",
    alt: "Kia Cerato exterior view",
  },

  specs: ceratoSpecs,
};
