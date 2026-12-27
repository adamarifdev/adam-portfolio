import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Adam Arif — Software Engineering",
  description: "Software engineering student building practical web applications, tools and thoughtful digital experiences.",
  openGraph: {
    title: "Adam Arif — Software Engineering",
    description: "Selected work, technical interests and software engineering portfolio.",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
