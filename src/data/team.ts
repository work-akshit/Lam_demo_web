export interface TeamMember {
  name: string;
  role: string;
  bio?: string;
  photo: string;
}

export const FOUNDERS: TeamMember[] = [
  {
    name: "Dr. James Lee",
    role: "CEO",
    bio: "BEng in Electrical Engineering, Plastic & Reconstructive surgeon, Assistant professor of Surgery at McGill University Faculty of Medicine.",
    photo: "/images/team/james-lee.jpg",
  },
  {
    name: "Matthew Toews",
    role: "CTO",
    bio: "PhD in Engineering, Research experience at Harvard University in Medical Image Analysis, Professor of Engineering at ETS University.",
    photo: "/images/team/matthew-toews.jpg",
  },
  {
    name: "Chirag Rakholiya",
    role: "Head of Development",
    bio: "BEng in Computer Engineering, MEng in Information Systems Security, Full Stack Developer.",
    photo: "/images/team/chirag-rakholiya.jpg",
  },
  {
    name: "Chad Bitar",
    role: "Head of Product",
    bio: "BEng in Electrical Engineering, Expertise in project management.",
    photo: "/images/team/chad-bitar.jpg",
  },
  {
    name: "Dominic Lalli",
    role: "Research Lead",
    bio: "BEng in Electrical Engineering, MEng in Control Systems, Expertise in Automation and Machine Vision.",
    photo: "/images/team/dominic-lalli.png",
  },
  {
    name: "Jillian Tracey",
    role: "Brand & Communications Lead",
    bio: "BA in Communications, Expertise in PR and Marketing.",
    photo: "/images/team/jillian-tracey.jpg",
  },
];

export const ADVISORY_BOARD: TeamMember[] = [
  {
    name: "Dr. Youssef Tahiri",
    role: "Pediatric Craniofacial Surgeon",
    photo: "/images/team/youssef-tahiri.jpg",
  },
  {
    name: "Piotr Duma",
    role: "Cranial Orthotist",
    photo: "/images/team/piotr-duma.jpg",
  },
  {
    name: "Dr. Catherine Charpentier",
    role: "General Practitioner",
    photo: "/images/team/catherine-charpentier.jpg",
  },
];
