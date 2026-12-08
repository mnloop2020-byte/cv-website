import { useEffect } from "react";
import { LangProvider } from "./i18n/LangContext.tsx";
import { useRoute } from "./router/useRoute.ts";
import Navbar from "./components/Navbar.tsx";
import Footer from "./components/Footer.tsx";
import BackToTop from "./components/BackToTop.tsx";
import Effects from "./components/Effects.tsx";
import HomePage from "./pages/HomePage.tsx";
import ProjectPage from "./pages/ProjectPage.tsx";

function Shell() {
  const route = useRoute();

  // After the page changes: project pages start at the top; "#skills" etc. scroll to that section.
  useEffect(() => {
    if (route.name === "project") window.scrollTo(0, 0);
    else if (route.section) document.getElementById(route.section)?.scrollIntoView();
  }, [route]);

  return (
    <>
      <div className="ambient" aria-hidden="true"><i /><i /></div>
      <div className="progress" aria-hidden="true" />
      <div className="wrap">
        <Navbar onHome={route.name === "home"} />
        {route.name === "project" ? <ProjectPage slug={route.slug} /> : <HomePage />}
        <Footer />
        <BackToTop />
        <Effects page={route.name === "project" ? route.slug : "home"} />
      </div>
    </>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Shell />
    </LangProvider>
  );
}
