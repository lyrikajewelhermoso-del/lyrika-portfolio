// ✏️ EDIT ME: Creative Works / Graphic Design gallery.
// The 4 entries below are placeholders. Replace them with your real work,
// copy an entry to add more, or delete the ones you don't need.
//
//   title        name of the piece
//   category     'Brochure', 'Poster', 'Publication', 'Other' (or any label you like;
//                filter buttons are created automatically from the categories used)
//   description  one short sentence
//   tools        e.g. ['Canva', 'Figma'] (only list tools you really used)
//   image        import from ../assets/images, e.g.
//                  import posterImg from '../assets/images/poster.webp'
//                then set image: posterImg   (null shows a placeholder)
//   ratio        'portrait' | 'landscape' | 'square' (shape of the placeholder only;
//                real images keep their own proportions)

import bcpcBrochureFront from "../assets/images/BCPC-Brochure.png";
import bcpcBrochureBack from "../assets/images/BCPC-Brochure2.png";
import craftsNiKangCover from "../assets/images/crafts-ni-kang-cover.png";
import craftsNiKangInside from "../assets/images/crafts-ni-kang-inside.png";
import piDayPoster from "../assets/images/pi-day-poster.jpg";
import saolaPoster from "../assets/images/saola-conservation-poster.jpg";

export const creativeWorks = [
  {
    id: "creative-1",
    title: "Barangay Council for the Protection of Children (BCPC) Brochure",
    category: "Brochure",
    description:
      "Two-sided informational brochure for Barangay Sta. Lucia's BCPC.",
    tools: ["Canva"],
    image: bcpcBrochureFront,
    images: [bcpcBrochureFront, bcpcBrochureBack],
    imageAlt: "Barangay Sta. Lucia BCPC brochure",
    ratio: "portrait",
  },
  {
    id: "creative-4",
    title: "Crafts ni Kang — Handcrafted Crochet Brochure",
    category: "Brochure",
    description:
      "Two-sided tri-fold brochure showcasing handmade crochet pieces and custom orders.",
    tools: ["Photoshop"],
    image: craftsNiKangCover,
    images: [craftsNiKangCover, craftsNiKangInside],
    imageAlt: "Crafts ni Kang handcrafted crochet brochure",
    ratio: "landscape",
  },
  {
    id: "creative-2",
    title: "Mathematics and Hope — Pi Day Poster",
    category: "Poster",
    description:
      "Pi Day (3.14) poster forming the pi symbol out of mathematical formulas.",
    tools: ["Canva"],
    image: piDayPoster,
    imageAlt: "Mathematics and Hope Celebrating Pi Day 3.14 poster",
    ratio: "portrait",
  },
  {
    id: "creative-3",
    title: "Saola — Asian Unicorn Conservation Poster",
    category: "Poster",
    description:
      "Conservation poster spotlighting the critically endangered Saola of Vietnam and Laos.",
    tools: ["Photoshop"],
    image: saolaPoster,
    imageAlt: "Saola Asian Unicorn wildlife conservation poster",
    ratio: "landscape",
  },
];
