import type { Vehicle } from "./types.ts";
import { sportageSpecs } from "./specs/sportage.ts";

export const sportage: Vehicle = {
  slug: "sportage",
  name: "Sportage",
  category: "SUV",
  hasVideos: false,
  tagline: "Movement that inspires. Bold design meets everyday versatility.",
  metaDescription:
    "Explore the Kia Sportage in 360°. Discover its Star-Map lighting, curved panoramic display, hybrid and turbo powertrains, and complete trim specifications.",
  heroAlt: "Kia Sportage SUV on a scenic road",

  intro: {
    title: ["Sharp athletic form,", "built for the modern city"],
    body: [
      "The Kia Sportage unites muscular SUV proportions with crisp Star-Map lighting, a driver-focused curved panoramic display and responsive petrol, diesel and hybrid powertrains.",
      "Spin it 360° below, choose your exterior finish and compare specifications across every trim.",
    ],
  },

  design: {
    filmLabel: "Kia Sportage exterior design",
    title: ["Opposites United,", "sculpted in motion"],
    text: "Crisp character lines, a dramatic front grille and sculpted alloy wheels give the Sportage unmistakable athletic energy from every angle.",
    details: [
      {
        title: "GT-Line presence",
        text: "Sport-sculpted bumpers, gloss black accents and 19-inch alloys define the flagship trim.",
        alt: "Kia Sportage GT-Line exterior",
      },
      {
        title: "Refined SX+ styling",
        text: "Balanced proportions with satin chrome detailing and machined alloy wheels.",
        alt: "Kia Sportage SX+ exterior",
      },
      {
        title: "Dynamic SX silhouette",
        text: "Bridge-type roof rails and Star-Map LED lighting create a confident urban stance.",
        alt: "Kia Sportage SX exterior",
      },
      {
        title: "Clean S foundation",
        text: "Signature LED DRLs and sculpted body surfacing right from the entry grade.",
        alt: "Kia Sportage S exterior",
      },
    ],
  },

  colours: {
    title: "Four colours, every angle",
    frames: 36,
    zoom: 0.85,
    items: [
      { key: "white", name: "Clear White", swatch: "#f4f5f6" },
      { key: "blue", name: "Heritage Blue", swatch: "#29466e" },
      { key: "silver", name: "Steel Grey", swatch: "#7e858c" },
      { key: "grey", name: "Gravity Grey", swatch: "#3d4348" },
    ],
  },

  spotlight: {
    title: "Connected control wherever you go",
    text: "Kia Connect telematics, windshield Head-Up Display and Remote Smart Parking Assist bring flagship convenience to daily driving.",
    alt: "Kia Sportage Kia Connect smartphone connectivity",
    details: [
      { label: "Windshield Head-Up Display", alt: "Kia Sportage head-up display projection" },
      { label: "Remote Smart Parking Assist", alt: "Kia Sportage remote smart parking assist" },
    ],
  },

  interior: {
    title: "A curved panoramic cockpit shaped around you",
    text: "Dual 12.3-inch seamless displays, shift-by-wire precision and Harman Kardon sound elevate every journey.",
    cabinAlt: "Kia Sportage panoramic curved cockpit interior",
    clips: [
      {
        title: "Dual 12.3” curved panoramic display",
        text: "Driver information and navigation flow across one high-definition curved glass panel.",
        label: "Kia Sportage curved panoramic display",
      },
      {
        title: "Hands-free smart power tailgate",
        text: "Step up with your smart key and load 543 litres of luggage effortlessly.",
        label: "Kia Sportage smart power tailgate",
      },
    ],
    features: [
      {
        title: "Panoramic infotainment cockpit",
        text: "Intuitive touch controls with seamless smartphone projection and navigation.",
        alt: "Kia Sportage infotainment display",
      },
      {
        title: "Harman Kardon 8-speaker sound",
        text: "Rich, immersive audio engineered for crystal-clear clarity at any speed.",
        alt: "Kia Sportage Harman Kardon speaker",
      },
      {
        title: "15W wireless smartphone charging",
        text: "High-speed cable-free charging integrated cleanly into the centre console.",
        alt: "Kia Sportage wireless smartphone charger",
      },
      {
        title: "Shift-by-Wire rotary dial",
        text: "Effortless electronic gear selection that frees up space across the console.",
        alt: "Kia Sportage shift-by-wire dial",
      },
    ],
  },

  safety: {
    title: "Advanced Kia Drive Wise protection",
    items: [
      {
        title: "Forward Collision-Avoidance Assist",
        text: "Detects vehicles, pedestrians, cyclists and oncoming junction traffic to help prevent collisions.",
        alt: "Kia Sportage forward collision safety system",
      },
      {
        title: "Remote Smart Parking Assist",
        text: "Move your Sportage smoothly in and out of tight bays using the smart key.",
        alt: "Kia Sportage remote smart parking",
      },
      {
        title: "Smart Power Tailgate & Rear Assist",
        text: "Rear cross-traffic avoidance and parking collision braking watch behind you.",
        alt: "Kia Sportage rear tailgate and safety",
      },
      {
        title: "Eyes-forward Head-Up Display",
        text: "Speed, navigation and safety alerts project directly onto the windshield.",
        alt: "Kia Sportage head-up display safety alerts",
      },
    ],
    clip: {
      title: "360° awareness on every road",
      text: "Surround View Monitor and Blind-Spot View Monitor give you total clarity in busy city traffic.",
      label: "Kia Sportage safety assistance overview",
    },
  },

  experience: {
    label: "Driving the Kia Sportage",
    title: "Engineered for confident control in every condition",
    items: [
      {
        title: "Multi-terrain AWD capability",
        text: "Active all-wheel drive with Snow, Mud and Sand terrain modes adapts seamlessly as surfaces change.",
      },
      {
        title: "Space for weekday routines and weekend escapes",
        text: "Generous rear legroom, reclining rear seats and 543 litres of boot capacity keep every plan effortless.",
      },
    ],
  },

  closing: {
    title: "Discover the Kia Sportage in person",
    alt: "Kia Sportage driving on open road",
  },

  specs: sportageSpecs,
};
