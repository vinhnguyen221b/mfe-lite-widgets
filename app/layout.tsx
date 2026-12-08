import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "MFE Lite widgets", template: "%s · MFE Lite widgets" },
  description: "A separate project on its own domain that serves remote components to the MFE Lite shell.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
