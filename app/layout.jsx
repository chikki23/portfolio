export const metadata = {
  title: "Pragya Singh — AI Systems & Backend Engineering",
  description:
    "B.Tech CSE @ KIIT · Intern @ Dell Technologies. Building production-grade AI systems — RAG pipelines, ML classifiers, API-driven microservices.",
  keywords: [
    "Pragya Singh",
    "AI Engineer",
    "Backend Engineer",
    "RAG Pipeline",
    "LLM",
    "KIIT",
    "Dell Technologies",
    "Software Engineer",
    "Full Stack",
  ],
  authors: [{ name: "Pragya Singh" }],
  openGraph: {
    title: "Pragya Singh — AI Systems & Backend Engineering",
    description:
      "Portfolio of Pragya Singh — AI/ML systems, backend engineering, and full-stack development.",
    url: "https://pragya.in",
    siteName: "Pragya Singh",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pragya Singh — AI Systems & Backend Engineering",
    description:
      "Portfolio of Pragya Singh — AI/ML systems, backend engineering, and full-stack development.",
  },
  metadataBase: new URL("https://pragya.in"),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body style={{ margin: 0, padding: 0, background: "#09090b" }}>
        {children}
      </body>
    </html>
  );
}
