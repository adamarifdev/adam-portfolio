import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const title = "Adam Arif — Software Engineering Student in Doha";
const description = "I study software engineering at UDST in Doha. Try my pixel editor, explore my Linux desktop, or get in touch about internships.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/dm-700.woff" as="font" type="font/woff" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html:
          'try{if(localStorage.getItem("adam-theme")==="dark")document.documentElement.dataset.theme="dark"}catch{}'
        }}/>
      </head>
      <body>{children}</body>
    </html>
  );
}
