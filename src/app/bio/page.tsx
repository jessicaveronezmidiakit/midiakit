import type { Metadata } from "next";
import { Bio } from "./Bio";

export const metadata: Metadata = {
  title: "Bio",
  description: "Links, cupons e contato comercial de Jéssica Veronez.",
  alternates: { canonical: "/bio" },
  openGraph: {
    title: "Jéssica Veronez",
    description: "Links, cupons e contato comercial de Jéssica Veronez.",
    url: "/bio",
    images: [{ url: "/bio/perfil.webp", width: 1280, height: 1920, alt: "Jéssica Veronez" }],
  },
};

export default function BioPage() {
  return <Bio />;
}
