import type { Vehicle } from "./types.ts";
import { sorentoSpecs } from "./specs/sorento.ts";

export const sorento: Vehicle = {
  slug: "sorento",
  name: "Sorento",
  category: "SUV",
  hasVideos: false,
  tagline: "Commanding three-row luxury. Hybrid and diesel sophistication.",
  metaDescription:
    "Explore the Kia Sorento in 360°. Discover its flagship three-row interior, hybrid and diesel powertrains, 10 airbags, ADAS and full trim specifications.",
  heroAlt: "Kia Sorento flagship SUV in bold dark finish",

  intro: {
    title: ["Flagship presence,", "three-row refinement"],
    body: [
      "The Kia Sorento pairs bold, architectural SUV styling with flagship craftsmanship, available in six- and seven-seat layouts with both turbo-hybrid and diesel powertrains.",
      "Explore it in 360° below, preview every exterior colour and inspect full trim-by-trim specifications.",
    ],
  },

  design: {
    filmLabel: "Kia Sorento exterior design",
    title: ["Architectural stature,", "signature lighting"],
    text: "Vertical Star-Map LED headlamps, a sculpted radiator grille and crystal-cut alloy wheels give the Sorento unmistakable authority from every perspective.",
    details: [
      {
        title: "Sculpted tiger-nose grille",
        text: "A broad geometric grille mesh anchors the Sorento's confident front face.",
        alt: "Kia Sorento radiator grille close-up",
      },
      {
        title: "Vertical rear combination lamps",
        text: "Distinctive vertical LED tail lamps frame the tailgate with crisp precision.",
        alt: "Kia Sorento rear combination tail lamps",
      },
      {
        title: "Crystal-cut alloy wheels",
        text: "Bold 18- and 19-inch alloy wheels balance luxury with athletic poise.",
        alt: "Kia Sorento crystal-cut alloy wheel",
      },
      {
        title: "Bridge-type roof rails",
        text: "Finished in gloss black for sleek utility and timeless SUV proportions.",
        alt: "Kia Sorento black bridge-type roof rails",
      },
    ],
  },

  colours: {
    title: "Four colours, every angle",
    frames: 36,
    zoom: 0.85,
    items: [
      { key: "white", name: "Glacier White Pearl", swatch: "#eceeef" },
      { key: "blue", name: "Imperial Blue", swatch: "#1c2a6b" },
      { key: "grey", name: "Gravity Gray", swatch: "#3d4348" },
      { key: "black", name: "Aurora Black Pearl", swatch: "#15181a" },
    ],
  },

  spotlight: {
    title: "Connected intelligence, seamlessly integrated",
    text: "Digital Key 2.0, over-the-air updates and a 360° surround-view monitor keep your Sorento effortlessly connected to your world.",
    alt: "Kia Sorento Digital Key connectivity",
    details: [
      { label: "Surround View Monitor", alt: "Kia Sorento surround view monitor" },
      { label: "Over-the-Air software updates", alt: "Kia Sorento OTA software updates" },
    ],
  },

  interior: {
    title: "Crafted as a quiet sanctuary for up to seven",
    text: "A sweeping curved panoramic cockpit, relaxation seating and Bose surround sound turn every drive into a calm, first-class retreat.",
    cabinAlt: "Kia Sorento flagship panoramic dashboard and leatherette interior",
    clips: [
      {
        title: "Dual-pane panoramic sunroof",
        text: "Expansive overhead glass illuminates all three rows with natural light.",
        label: "Kia Sorento dual-pane panoramic sunroof",
      },
      {
        title: "Ventilated 1st & 2nd row seats",
        text: "Three-step seat ventilation keeps front and second-row passengers comfortable year-round.",
        label: "Kia Sorento ventilated seating",
      },
    ],
    features: [
      {
        title: "Bose 12-speaker premium audio",
        text: "Immersive, concert-grade acoustics tailored for the Sorento's quiet cabin.",
        alt: "Kia Sorento Bose speaker system",
      },
      {
        title: "Relaxation row seating",
        text: "Power-adjustable captain and relaxation seating crafted for effortless highway comfort.",
        alt: "Kia Sorento relaxation row seating",
      },
      {
        title: "Switchable infotainment & climate bar",
        text: "Clean minimalist controls keep climate and media effortlessly within reach.",
        alt: "Kia Sorento infotainment and temperature control",
      },
      {
        title: "Flexible 6 & 7-seater layouts",
        text: "Generous three-row configurations adapt smoothly between executive travel and cargo.",
        alt: "Kia Sorento 6 and 7-seater cabin layouts",
      },
    ],
  },

  safety: {
    title: "Flagship protection built around every seat",
    items: [
      {
        title: "Forward Collision-Avoidance Assist",
        text: "Intelligent sensors monitor vehicles, pedestrians and junctions ahead.",
        alt: "Kia Sorento forward collision warning",
      },
      {
        title: "Up to 10 airbags & rigid chassis",
        text: "Comprehensive airbag coverage including knee and curtain protection across rows.",
        alt: "Kia Sorento 10-airbag safety system",
      },
      {
        title: "Lane Keeping & Highway Assist",
        text: "Gentle steering support keeps you centred and relaxed on long highway stretches.",
        alt: "Kia Sorento lane keeping assist",
      },
      {
        title: "360° camera & parking sensors",
        text: "Crisp surround-view guidance makes manoeuvring a flagship SUV effortless.",
        alt: "Kia Sorento 360 degree camera system",
      },
    ],
    clip: {
      title: "Blind-Spot View Monitor",
      text: "Live camera feeds appear right in the digital cluster the moment you signal a lane change.",
      label: "Kia Sorento blind-spot view monitor",
    },
  },

  experience: {
    label: "Inside the Kia Sorento",
    title: "Presence that moves with quiet authority",
    items: [
      {
        title: "Hybrid efficiency or diesel torque",
        text: "Choose between a smooth 1.6L turbo-petrol hybrid or a commanding 2.2L CRDi diesel with available AWD.",
      },
      {
        title: "Designed for long-distance serenity",
        text: "Solar acoustic glass, ergonomic memory seats and quiet ride tuning turn long drives into time well spent.",
      },
    ],
  },

  closing: {
    title: "Experience flagship SUV luxury with Sorento",
    alt: "Kia Sorento panoramic sunroof exterior",
  },

  specs: sorentoSpecs,
};
