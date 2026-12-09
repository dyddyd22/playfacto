import { useEffect } from "react";
import { BRANCH } from "./config/branch.js";
import { Nav, Hero } from "./components/Header.jsx";
import { Top3, Why, How, Roadmap, BranchPromise, Timeline } from "./components/Sections.jsx";
import Age4 from "./components/Age4.jsx";
import Gallery from "./components/Gallery.jsx";
import SpecialPopup from "./components/SpecialPopup.jsx";
import Faq from "./components/Faq.jsx";
import { Contact, Footer, StickyCta } from "./components/Contact.jsx";

export default function App() {
  useEffect(() => {
    document.title = `${BRANCH.name} | 놀면서 생각하는 사고력수학`;
  }, []);
  return (
    <>
      <SpecialPopup />
      <Nav />
      <Hero />
      <Top3 />
      <Why />
      <How />
      <Age4 />
      <Roadmap />
      <BranchPromise />
      <Timeline />
      <Gallery />
      <Faq />
      <Contact />
      <Footer />
      <StickyCta />
    </>
  );
}
