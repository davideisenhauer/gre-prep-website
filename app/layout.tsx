import type { Metadata } from "next";
import "./globals.css";
import Nav from "../components/Nav";

export const metadata: Metadata = {
  title: "Acuity — GRE Preparation",
  description:
    "A focused GRE prep environment with accurate, ETS-aligned structure: full-length and section-based practice, custom drills, learning modules, and detailed analytics.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main className="relative z-10 max-w-6xl mx-auto px-6 pb-24">
          {children}
        </main>
        <footer className="relative z-10 max-w-6xl mx-auto px-6 py-12 border-t border-ink-100 mt-16">
          <div className="flex flex-col md:flex-row justify-between items-start gap-4 text-sm text-ink-500">
            <div>
              <div className="display text-lg text-ink-800 mb-1">Acuity</div>
              <p className="text-xs">
                A study tool. Not affiliated with or endorsed by ETS.
                <br />
                GRE® is a registered trademark of the Educational Testing Service.
              </p>
            </div>
            <div className="text-xs max-w-md">
              All test structure, scoring scales, and percentile data shown in
              this app are sourced from official ETS publications. Verify
              current details at{" "}
              <a
                href="https://www.ets.org/gre"
                className="underline decoration-dotted"
                target="_blank"
                rel="noopener noreferrer"
              >
                ets.org/gre
              </a>{" "}
              before your test.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
