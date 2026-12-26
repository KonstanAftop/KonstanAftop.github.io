// All text, links and image paths of the page live here.
// In `points`, **double stars** make text bold.

import type { IconName } from "@/components/shared/Icon";

type Picture = { src: string; alt: string };

export const meta = {
  title: "Konstan, Applied AI Product Engineer",
  description: "Building AI solutions that empower people.",
  url: "https://konstanaftop.github.io",
};

export const links = {
  resume: "/Konstan_Ndruru_CV.pdf",
  email: "konstan.aftop.work@gmail.com",
  linkedin: "https://www.linkedin.com/in/konstanaftop25/",
};

export const hero = {
  name: "Konstan",
  resumeLabel: "Resume",
  talkLabel: "Let's talk",
  rainSoundLabel: "Rain sound",
  role: "Applied AI Product Engineer",
  headline: "Building AI solutions that empower people.",
  stackLabel: "My main stack",
  // Shown in white: logos that lose their details that way have a "-white" file
  stack: [
    { name: "Python", icon: "/assets/icons/python.svg" },
    { name: "n8n", icon: "/assets/icons/n8n.svg", size: 40 },
    { name: "Go", icon: "/assets/icons/go.svg", size: 40 },
    { name: "Next.js", icon: "/assets/icons/nextjs-white.svg" },
    { name: "Amazon S3", icon: "/assets/icons/s3-white.png" },
    { name: "PostgreSQL", icon: "/assets/icons/postgresql-white.svg" },
    { name: "Claude", icon: "/assets/icons/claude.svg" },
    { name: "ChatGPT", icon: "/assets/icons/chatgpt.svg" },
    { name: "Docker", icon: "/assets/icons/docker.svg" },
    { name: "Git", icon: "/assets/icons/git.svg" },
  ] as { name: string; icon: string; size?: number }[],
  character: {
    body: "/assets/character-body.webp",
    eyes: "/assets/character-eyes.webp",
  },
};

// `desktopOnly` items are left out of the phone bar, which stays on the item before them
export const nav: { id: string; label: string; icon: IconName; desktopOnly?: boolean }[] = [
  { id: "top", label: "Home", icon: "home" },
  { id: "about", label: "About", icon: "about" },
  { id: "experience", label: "Experience", icon: "experience" },
  { id: "work", label: "Work", icon: "work" },
  { id: "teaching", label: "Teaching", icon: "teaching", desktopOnly: true },
  { id: "awards", label: "Awards", icon: "awards", desktopOnly: true },
  { id: "exposure", label: "Exposure", icon: "exposure", desktopOnly: true },
  { id: "contact", label: "Contact", icon: "contact" },
];

export const about = {
  heading: ["Hi, I'm", "Konstan."],
  photo: "/assets/portrait-center.jpg",
  diagramLabel:
    "Three overlapping circles, Applied AI, Product and Engineering, with Konstan where they meet",
  circles: {
    top: { title: "Applied AI", lines: ["Models, prompts", "and evaluation"] },
    left: { title: "Product", lines: ["Real problems,", "real users"] },
    right: { title: "Engineering", lines: ["Full stack to", "deployment"] },
  },
  facts: [
    { logo: "/assets/logos/superbank.webp", title: "AI Fullstack Engineer", lines: ["Superbank"] },
    { logo: "/assets/logos/alircita-badge.webp", title: "Project Leader", lines: ["AlirCita, flood resilience initiative"] },
    {
      logo: "/assets/logos/itb.webp",
      title: "BSc Earth Sciences and Technology",
      lines: ["ITB 2026, cum laude, GPA\u00a03.5/4.0"],
    },
  ] as { logo: string; title: string; lines: string[] }[],
};

export const experience = {
  heading: "Experience",
  // Oldest first. The last stop gets the plane icon.
  stops: [
    {
      role: "Machine Learning Engineer",
      place: "Coding Camp by DBS Foundation",
      dates: "Feb 2025 to Jul 2025",
      points: [
        "Developed a **baby cry classification model** for SuaTalk with **91% accuracy**",
        "Collaborated with product, frontend and backend in a **team of 5**",
        "Graduated in the **top 10%** of 2,500 students in the Machine Learning path",
      ],
    },
    {
      role: "AI Automation Engineer Intern",
      place: "Superbank",
      dates: "Sep 2025 to Aug 2026",
      points: [
        "Developed an **AI meeting notetaker** that cut word errors by **47%** and note-taking time by **54%**, with **255 meetings** transcribed and **4.4/5 user satisfaction**",
        "Automated **meeting invitations** with reminders 7 and 3 days ahead",
      ],
    },
    {
      role: "Project Leader",
      place: "AlirCita",
      dates: "Dec 2025 to now",
      points: [
        "Lead **10 members** across **4 countries**, setting direction from field visits",
        "Led product engineering for **ALERA-FI**, a web platform in development that combines rainfall and river level data",
        "Secured **SGD 5,000** in seed funding from NUS College, Singapore",
        "Coordinate **2 local partners** for the volunteer training pilot in January 2027",
      ],
    },
    {
      role: "AI Fullstack Engineer",
      place: "Superbank",
      dates: "Sep 2026 to now",
      points: [
        "Developing a full-stack **credit platform** that converts financial reports into spreadsheets",
        "Prototyped **2 credit use cases**, financial spreading and bank statement analysis, starting in n8n",
        "Configured **CI/CD** with GitLab pipelines, AWS ECR, Helm and Argo\u00a0CD",
        "Authored the\u00a0**Terraform staging deployment guide** for engineers",
      ],
    },
  ],
};

type Project = {
  color: string;
  title: string;
  /** Shown in place of the title. Width and height are the size on the card. */
  logos: (Picture & { width: number; height: number })[];
  description: string;
  role: string;
  link: { label: string; url: string };
  picture: Picture & {
    width: number;
    height: number;
    maxWidth: number;
    rounded?: boolean;
    /** Looping demo, path without extension (.webm and .mp4). `src` is its still picture. */
    video?: string;
  };
};

export const selectedProjects = {
  heading: "Selected projects",
  listLabel: "Projects, scroll sideways",
  previousLabel: "Previous project",
  nextLabel: "Next project",
  roleLabel: "What I did",
  logoJoiner: "by",
  projects: [
    {
      color: "#D8F2E9",
      title: "ALERA-FI by AlirCita",
      logos: [
        { src: "/assets/logos/alera-fi.webp", alt: "ALERA-FI", width: 186, height: 56 },
        { src: "/assets/logos/alircita-wordmark.webp", alt: "AlirCita", width: 140, height: 36 },
      ],
      description:
        "Flood volunteers along the Citarum rely on river, rainfall and CCTV data from separate sources. ALERA-FI puts it on one map and drafts messages with AI for them to review, so residents can prepare before the water rises.",
      role: "Set up the VPS, deployment, CI/CD and ETL data pipeline. Guided the engineers building the frontend, backend and AI, and stepped in to build when needed.",
      link: { label: "Visit website", url: "https://alircita.id/en" },
      picture: {
        src: "/assets/project-alera-fi.webp",
        video: "/assets/demo-alera-fi",
        alt: "ALERA-FI demo: open a river station on the map, draft a message for residents, then share it on WhatsApp",
        width: 960,
        height: 600,
        maxWidth: 420,
        rounded: true,
      },
    },
    {
      color: "#DCEBFD",
      title: "Teachify",
      logos: [
        { src: "/assets/logos/teachify.webp", alt: "Teachify", width: 230, height: 52 },
      ],
      description:
        "Teaching math online usually means buying a stylus or tablet, because writing formulas with a mouse is hard. With Teachify, tutors just type and formulas appear in neat LaTeX notation, with no new device needed.",
      role: "Designed and built it on my own, end to end.",
      link: { label: "View on GitHub", url: "https://github.com/KonstanAftop/Teachify" },
      picture: {
        src: "/assets/project-teachify.webp",
        video: "/assets/demo-teachify",
        alt: "Teachify demo: a typed formula turns into neat notation, then a graph is added and marked with the laser",
        width: 960,
        height: 600,
        maxWidth: 420,
        rounded: true,
      },
    },
    {
      color: "#FFF2CC",
      title: "MokiMoki.io",
      logos: [
        { src: "/assets/logos/mokimoki.webp", alt: "MokiMoki.io", width: 192, height: 104 },
      ],
      description:
        "Most digital greetings are read once and forgotten. MokiMoki turns photos and stories into a small pixel game, so a gift feels personal and stays memorable.",
      role: "As part of a team, built the Memory Adventure game template and defined the platform as a product.",
      link: { label: "Visit website", url: "https://mokimoki.io" },
      picture: {
        src: "/assets/project-mokimoki.webp",
        video: "/assets/demo-mokimoki",
        alt: "MokiMoki demo: pick a character, walk and jump through the game, then open a letter",
        width: 960,
        height: 600,
        maxWidth: 420,
        rounded: true,
      },
    },
  ] as Project[],
};

export const otherProjects = {
  heading: "Other projects",
  listLabel: "Other projects, scroll sideways",
  previousLabel: "Previous projects",
  nextLabel: "Next projects",
  linkLabel: "GitHub",
  missingPicture: "Screenshot",
  projects: [
    {
      title: "SuaTalk",
      detail: "Baby cry classifier, 91% accuracy",
      badge: "Team",
      url: "https://github.com/Sua-Talk",
      picture: { src: "/assets/other-suatalk.webp", alt: "SuaTalk app showing the reason for a cry" },
    },
    {
      title: "Data dashboard",
      detail: "Air quality in China, built with Streamlit",
      badge: "Solo",
      url: "https://github.com/KonstanAftop/proyek-analisis_data_kualitas_udara",
      picture: { src: "/assets/other-air-quality.webp", alt: "Air quality dashboard with PM 2.5 summary" },
    },
    {
      title: "Image classification",
      detail: "Sorts scientific images into six types, 96% accuracy",
      badge: "Solo",
      url: "https://github.com/KonstanAftop/proyek-klasifikasi_gambar",
      picture: { src: "/assets/other-image-classification.webp", alt: "Sample images with their labels, such as FACS and Histopathology" },
    },
    {
      title: "Time series forecasting",
      detail: "Predicts the Nino 3.4 climate index",
      badge: "Solo",
      url: "https://github.com/KonstanAftop/proyek-prediksi_regresi",
      picture: { src: "/assets/other-nino.webp", alt: "Nino 3.4 index, history and forecast" },
    },
    {
      title: "Sentiment analysis",
      detail: "Reads Gojek driver app reviews as positive, neutral or negative",
      badge: "Solo",
      url: "https://github.com/KonstanAftop/proyek-analisis_sentimen_gojek_driver",
      picture: { src: "/assets/other-sentiment.webp", alt: "Pie chart of sentiment in the reviews, mostly negative" },
    },
    {
      title: "Movie recommender",
      detail: "Suggests films from genres, tags and past ratings",
      badge: "Solo",
      url: "https://github.com/KonstanAftop/proyek-sistem_rekomendasi",
      picture: { src: "/assets/other-recommender.webp", alt: "Top 10 film recommendations for one user" },
    },
    {
      title: "Customer segmentation",
      detail: "Groups beverage orders by buying pattern",
      badge: "Solo",
      url: "https://github.com/KonstanAftop/proyek-machine_learning",
      picture: { src: "/assets/other-segmentation.webp", alt: "Scatter plots of orders split into two clusters" },
    },
    {
      title: "ETL pipeline",
      detail: "Scrapes and cleans product data, then loads it to CSV, Google Sheets and PostgreSQL",
      badge: "Solo",
      url: "https://github.com/KonstanAftop/proyek-ETL_pipeline",
      picture: { src: "/assets/other-etl.webp", alt: "Table of cleaned product data" },
    },
  ] as { title: string; detail: string; badge: "Solo" | "Team"; url: string; picture?: Picture }[],
};

export const teaching = {
  heading: "Teaching",
  listLabel: "Teaching photos",
  photoLabel: "Photo",
  pauseLabel: "Pause slideshow",
  playLabel: "Play slideshow",
  slides: [
    {
      title: "Mathematics tutor for first-year university students",
      detail: "Master TPB, 2024 to 2025",
      picture: { src: "/assets/teaching-mastertpb-2.webp", alt: "Konstan explaining a problem next to a whiteboard" },
      // Phones crop the sides: keep the left edge, where Konstan is
      position: "left",
    },
    {
      title: "Elementary Statistics lab assistant",
      detail: "Institut Teknologi Bandung, 2024",
      picture: { src: "/assets/teaching-class.webp", alt: "Lab assistants and students in a computer lab" },
    },
    {
      title: "Calculus tutor for Affirmation Scholarship students",
      detail: "Institut Teknologi Bandung, 2024",
      picture: { src: "/assets/teaching-calculus.webp", alt: "Konstan with students in a classroom" },
    },
    {
      title: "Elementary Statistics lab team",
      detail: "Institut Teknologi Bandung, 2024",
      picture: { src: "/assets/teaching-team.webp", alt: "Nine lab assistants in front of a whiteboard" },
    },
    {
      title: "Mathematics and physics tutor",
      detail: "Bimbel LOGOS, 2023 to 2024",
      picture: { src: "/assets/teaching-online-blurred.webp", alt: "Konstan teaching a student in an online session" },
      // Phones crop the sides: keep the right edge, where Konstan is
      position: "right",
    },
  ] as { title: string; detail: string; picture: Picture; position?: string }[],
};

export const awards = {
  heading: "Awards",
  missingPicture: "Certificate",
  items: [
    {
      title: "Ganesha Karya awardee",
      detail: "Institut Teknologi Bandung, 2026",
      picture: { src: "/assets/award-ganesha-karya.webp", alt: "Konstan holding the medal at the ITB award ceremony" },
    },
    {
      title: "Seed grant",
      detail: "Asian Undergraduate Symposium, 2026",
      picture: { src: "/assets/award-seed-grant.webp", alt: "Asian Undergraduate Symposium 2026 grant recipient badge" },
    },
    {
      title: "Best poster",
      detail: "ITB IGSC, 2025",
      picture: { src: "/assets/award-best-poster.webp", alt: "Best Poster certificate from the 6th ITB International Graduate School Conference" },
    },
    {
      title: "2nd place, business plan",
      detail: "Enterpower, 2025",
      picture: { src: "/assets/award-enterpower.webp", alt: "Enterpower Business Plan Competition 2025 second place certificate, awarded to Konstan" },
    },
    {
      title: "Top 7, energy optimization",
      detail: "Pertamuda Seed and Scale, 2025",
      picture: { src: "/assets/award-pertamuda.webp", alt: "Pertamuda Seed and Scale 2025 Top 7 certificate, awarded to team Terravue" },
    },
  ] as { title: string; detail: string; picture?: Picture }[],
};

export const internationalExposure = {
  heading: "International exposure",
  missingPicture: "Your photo",
  modulesLabel: "What I learned",
  items: [
    {
      title: "Asian Undergraduate Symposium, NUS",
      year: "2026",
      modules: ["Sustainability and innovation", "Inclusivity and resilience", "Heritage and culture"],
      color: "#DCEBFD",
      picture: { src: "/assets/trip-aus-team.webp", alt: "Konstan and the AlirCita team with their poster at the symposium" },
    },
    {
      title: "Regen Asia Summit, NUS",
      year: "2025",
      modules: ["Climate action", "Circular economy", "Regenerative solutions"],
      color: "#D8F2E9",
      picture: { src: "/assets/trip-regen.webp", alt: "Indonesian delegates with the national flag at the Regen Asia Summit" },
    },
    {
      title: "Life Programme, USM",
      year: "2024",
      modules: ["Sustainability", "Living labs", "Youth empowerment"],
      color: "#FFF2CC",
      picture: { src: "/assets/trip-usm-holi.webp", alt: "Programme participants covered in Holi colours on a lawn" },
    },
  ] as { title: string; year: string; modules: string[]; color: string; picture?: Picture }[],
};

export const contact = {
  heading: "Let's talk.",
  linkedinLabel: "LinkedIn",
  resumeLabel: "Resume",
};
