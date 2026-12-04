import { Poppins } from "next/font/google";
import type { ReactNode } from "react";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export default function BioLayout({ children }: { children: ReactNode }) {
  return <div className={poppins.className}>{children}</div>;
}
