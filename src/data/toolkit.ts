export interface ToolkitRow {
  id: string;
  name: string;
  items: string[];
}

export const toolkit: ToolkitRow[] = [
  {
    id: "frontend",
    name: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Responsive UI",
      "Accessibility",
    ],
  },
  {
    id: "backend",
    name: "Backend",
    items: [
      "Node.js",
      "REST APIs",
      "PostgreSQL",
      "Prisma",
      "Authentication",
      "Vercel",
      "Edge Functions",
    ],
  },
  {
    id: "mobile",
    name: "Mobile",
    items: [
      "React Native",
      "Expo",
      "TypeScript",
      "Push notifications",
      "App Store publishing",
      "Google Play publishing",
    ],
  },
  {
    id: "payments",
    name: "Payments & Integrations",
    items: [
      "Paystack",
      "Flutterwave",
      "Webhooks",
      "Transactional email",
      "WhatsApp API",
      "AI APIs",
    ],
  },
  {
    id: "tools",
    name: "Tools",
    items: [
      "Git",
      "GitHub",
      "Figma",
      "VS Code",
      "Postman",
      "Linear",
      "Vercel Analytics",
    ],
  },
];
