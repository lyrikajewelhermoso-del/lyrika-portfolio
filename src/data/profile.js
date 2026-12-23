import aboutPhotoImg from "../assets/images/profile-about.jpg";

// ✏️ EDIT ME: personal details shown across the site.
// Any value that is empty ("") or starts with "[Add" is displayed as a muted placeholder.

export const profile = {
  name: "Lyrika Jewel Hermoso",
  initials: "LH",
  degree: "Bachelor of Science in Information Technology Student",
  school: "Pamantasan ng Lungsod ng Pasig",
  tagline:
    "Exploring technology, solving problems, and turning ideas into meaningful digital experiences.",

  // Animated text under your name on the Home page.
  roles: [
    "Aspiring QA Engineer",
    "Software Developer",
    "Software Quality Enthusiast",
    "IT Professional",
  ],

  // Photo (About page): import an image and assign it here, e.g.
  //   import photo from '../assets/images/profile.webp'  ->  photo,
  aboutPhoto: aboutPhotoImg, // About page half-body picture (transparent PNG/WebP works best)
  aboutPhotoAlt:
    "Lyrika Jewel Hermoso holding the printed TUKLAS capstone book",

  about: {
    bio: [
      "I believe that growth comes from curiosity, experience, and the willingness to try something new. I'm someone who enjoys learning at my own pace, exploring different ideas, and taking on challenges that help me discover what I'm capable of. I'm still finding my direction, but every experience gives me something new to learn and room to grow.",
    ],
    focusAreas: [
      {
        title: "Software Quality Assurance",
        icon: "ShieldCheck",
        accent: "purple",
        description:
          "Writing test cases, finding edge cases, and verifying that features work reliably before release.",
      },
      {
        title: "Software Development",
        icon: "Code2",
        accent: "blue",
        description:
          "Building responsive web applications, connecting databases, and translating requirements into clean code.",
      },
      {
        title: "UI/UX Design",
        icon: "Palette",
        accent: "purple",
        description:
          "Designing clean, intuitive, and accessible interfaces that make software pleasant to use.",
      },
    ],
  },

  // Shown in the About page "Education" column.
  education: [
    {
      school: "Pamantasan ng Lungsod ng Pasig",
      program: "Bachelor of Science in Information Technology",
      years: "2023–2027", // taken from your design mockup; edit if needed
      honors: ["President's Lister", "Dean's Lister"],
    },
  ],
};
