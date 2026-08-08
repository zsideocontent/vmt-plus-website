import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Services from "./components/Services";
import About from "./components/About";
import Footer from "./components/Footer";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "VMT Plus LLC",
  description:
    "Box truck freight hauling across the state of Texas. Direct communication, careful handling, and on-time delivery from a dedicated single-truck operation.",
  email: "vmtpluswork@gmail.com",
  areaServed: {
    "@type": "State",
    name: "Texas",
  },
  url: "https://www.vmtplus.com",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main className="flex-1">
        <Hero />
        <Features />
        <Services />
        <About />
      </main>
      <Footer />
    </>
  );
}
