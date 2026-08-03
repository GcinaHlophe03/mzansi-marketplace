import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import Navbar from "@/components/layout/Navbar/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MzansiMarketplace | Discover Local South African Businesses",
  description:
    "Find and support trusted local businesses across South Africa. Book services, buy products, and connect with your community.",
  keywords:
    "South Africa, local businesses, marketplace, services, Mzansi, marketplace",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        <AuthProvider>
          <Navbar />
          <div style={{ minHeight: "100vh" }}>{children}</div>
          <footer
            style={{
              background: "var(--green-950)",
              color: "rgba(255,255,255,0.7)",
              padding: "3rem 1.5rem 2rem",
              marginTop: "auto",
            }}
          >
            <div className="container">
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                  gap: "2rem",
                  paddingBottom: "2rem",
                  borderBottom: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: "1.25rem",
                      fontWeight: 800,
                      color: "#ffffff",
                      marginBottom: "0.75rem",
                    }}
                  >
                    🌿 MzansiMarketplace
                  </div>
                  <p style={{ fontSize: "0.875rem", lineHeight: "1.7" }}>
                    South Africa&apos;s trusted local business marketplace.
                    Connecting communities, one business at a time.
                  </p>
                </div>

                <div>
                  <h4
                    style={{
                      color: "#ffffff",
                      fontWeight: 600,
                      marginBottom: "0.75rem",
                      fontSize: "0.9rem",
                    }}
                  >
                    Explore
                  </h4>
                  <div
                    style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}
                  >
                    {["Businesses", "Categories", "Search", "Pricing"].map((link) => (
                      <a
                        key={link}
                        href={`/${link.toLowerCase()}`}
                        style={{
                          color: "rgba(255,255,255,0.6)",
                          textDecoration: "none",
                          fontSize: "0.875rem",
                          transition: "color 0.2s",
                        }}
                      >
                        {link}
                      </a>
                    ))}
                  </div>
                </div>

                <div>
                  <h4
                    style={{
                      color: "#ffffff",
                      fontWeight: 600,
                      marginBottom: "0.75rem",
                      fontSize: "0.9rem",
                    }}
                  >
                    Business Owners
                  </h4>
                  <div
                    style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}
                  >
                    {[
                      "List Your Business",
                      "Pricing Plans",
                      "Business Dashboard",
                    ].map((link) => (
                      <a
                        key={link}
                        href="/register"
                        style={{
                          color: "rgba(255,255,255,0.6)",
                          textDecoration: "none",
                          fontSize: "0.875rem",
                        }}
                      >
                        {link}
                      </a>
                    ))}
                  </div>
                </div>

                <div>
                  <h4
                    style={{
                      color: "#ffffff",
                      fontWeight: 600,
                      marginBottom: "0.75rem",
                      fontSize: "0.9rem",
                    }}
                  >
                    Contact
                  </h4>
                  <p style={{ fontSize: "0.875rem", lineHeight: "1.7" }}>
                    info@mzansimarketplace.co.za
                    <br />
                    +27 (0) 11 000 0000
                    <br />
                    Johannesburg, South Africa
                  </p>
                </div>
              </div>

              <div
                style={{
                  paddingTop: "1.5rem",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "1rem",
                  fontSize: "0.8rem",
                }}
              >
                <p>© 2026 MzansiMarketplace. All rights reserved.</p>
                <p>Built with ❤️ for South Africa</p>
              </div>
            </div>
          </footer>
        </AuthProvider>
      </body>
    </html>
  );
}