import type { ReactNode } from "react";

export default function RedirectRootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <meta httpEquiv="refresh" content="0;url=/en/" />
      </head>
      <body className="bg-[#050508] text-white">{children}</body>
    </html>
  );
}
