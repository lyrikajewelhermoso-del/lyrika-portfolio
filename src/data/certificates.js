// ✏️ EDIT ME: certificates shown in Portfolio → Certificates.
// Add images in public/ or src/assets/images/, then replace the null values below.
// `images` makes all certificates appear as slides inside one card/frame.

const placeholder = (n) => ({
  id: `cert-${n}`,
  title: "[Add certificate title]",
  issuer: "[Add issuer]",
  date: "[Add date]",
  image: "null",
  link: "",
});

export const certificates = [
  {
    id: "sessions-1-3",
    title: "SHE++: Empowerment Program for Women in Tech",
    issuer: "PhilDev S&T Development Foundation",
    date: "June 2025",
    images: [
      "/certificates/session1-she++.png",
      "/certificates/session2-she++.png",
      "/certificates/session3-she++.png",
    ],
    link: "",
  },
  {
    id: "isite-certificate",
    title: "iSite: The Future of Digital Era",
    issuer:
      "Integrated Society of Information Technology Enthusiasts (iSITE) inc.",
    date: "June 2025",
    image: "/certificates/iSite-certificate.jpg",
    link: "",
  },
  {
    id: "css-ncii",
    title: "NCII: Computer Systems Servicing",
    issuer: "Technical Education and Skills Development Authority (TESDA)",
    date: "July 2023",
    image: "/certificates/css-ncii.png",
    link: "",
  },
];
