import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: {
    default: "Form Fit Gym",               
    template: "%s | Form Fit",
  },
  description:
    "Become a Warrior with Form Fit - Your Ultimate Fitness Hub.",
  icons: {
    icon: "/images/logo.png",           
  },
  openGraph: {
    title: "Form Fit",
    description:
      "Become a Warrior with Form Fit - Your Ultimate Fitness Hub.",
    url: "https://form-fit.vercel.app/",
    siteName: "Form Fit",
    images: [
      {
        url: "/images/hero.webp",
        width: 1200,
        height: 630,
        alt: "Form Fit preview",
      },
    ],
    type: "website",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="antialiased"
      >
        <Header />
        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
