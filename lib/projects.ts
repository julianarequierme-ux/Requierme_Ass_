export type Project = {
  slug: string;
  name: string;
  description: string;
};

export const projects: Project[] = [
  {
    slug: "tripease",
    name: "TripEase",
    description:
      "A travel management website that helps users ofganize trips, itineraries, and travel details.",
  },
  {
    slug: "senior-citizen-management-system",
    name: "Senior Citizen Management System",
    description:
      "A system for managing senior citizen information and assistance requests.",
  },
  {
    slug: "personal-portfolio-website",
    name: "Personal Portfolio Website",
    description:
      "A personal website showcasing my information, skills, and projects.",
  },
];

