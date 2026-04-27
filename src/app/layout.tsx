import Navbar from "../components/NavBar";
import type { ReactNode } from "react";

export const metadata = {
  title: "My Portfolio",
  description: "Personal portfolio site",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main style={{ padding: "20px" }}>{children}</main>
      </body>
    </html>
  );
}
