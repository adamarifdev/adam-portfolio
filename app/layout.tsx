import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const title = "Adam Arif — Software Engineering Student in Doha";
const description = "I study software engineering at UDST in Doha. Explore JamesAlgo, James Admin AI, TRIO+ and my Linux desktop.";

export const viewport: Viewport = { viewportFit: "cover" };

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
          `try {
            const root=document.documentElement;
            if(localStorage.getItem("adam-theme")==="dark")root.dataset.theme="dark";
            const nav=performance.getEntriesByType("navigation")[0]?.type;
            if(location.pathname==="/" && !location.hash && nav!=="back_forward"
                && (nav==="reload" || !sessionStorage.getItem("adam-opening"))
                && matchMedia("(prefers-reduced-motion: no-preference)").matches){
              // Keep the first paint dismissible while the client bundle loads.
              const early=new AbortController();
              const dismiss=()=>{
                early.abort();
                if(root.dataset.opening==="ready")delete root.dataset.opening;
              };
              const options={capture:true,signal:early.signal};
              document.addEventListener("click",dismiss,options);
              document.addEventListener("keydown",e=>{
                if(e.key==="Escape" || e.key==="Tab")dismiss();
              },options);
              window.addEventListener("scroll",dismiss,options);
              window.setTimeout(dismiss,1500);
              root.dataset.opening="ready";
            }
          } catch {}`
        }}/>
      </head>
      <body>{children}</body>
    </html>
  );
}
