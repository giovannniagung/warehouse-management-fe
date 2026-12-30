import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router";
import { ReactNode } from "react";
import appCss from "../index.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      { title: "Warehouse" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/vite.svg" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Lexend+Deca:wght@100..900&display=swap" },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  shellComponent: Document,
  notFoundComponent: () => null,
});

function Document({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {/* id dan class sama dengan index.html lama. */}
        <div id="root" className="flex flex-1">
          {children}
        </div>
        <Scripts />
      </body>
    </html>
  );
}
