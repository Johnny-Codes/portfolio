import PropTypes from "prop-types";
import { FaYoutube } from "react-icons/fa";
import NavBar from "./components/nav/NavBar";
import ContactForm from "./components/contact/ContactForm";
import ProjectComponent from "./components/projects/ProjectComponent";
import AboutMe from "./components/about/AboutMe";
import Research from "./components/research/Research";
import Footer from "./components/footer/Footer";
import WebsitesPage from "./components/websites/WebsitesPage";
import AiIntegrationPage from "./components/ai/AiIntegrationPage";
import AiGuidePage from "./components/guides/AiGuidePage";
import NorthAlabamaPage from "./components/local/NorthAlabamaPage";
import { PAGE_IDS } from "./pages";

const HomePage = () => (
  <>
    <AboutMe />

    <section aria-labelledby="projects" className="py-10">
      <div className="text-center mb-8">
        <h2
          id="projects"
          className="scroll-mt-24 text-3xl sm:text-4xl font-bold text-white border-b-4 border-professional-yellow inline-block pb-2"
        >
          Portfolio &amp; Client Work
        </h2>
        <p className="text-professional-silver mt-3 text-lg">
          Business AI Integration, Workflow Automation &amp; Custom Web Development
        </p>
      </div>

      <ProjectComponent />

      <div className="mt-8 text-center">
        <a
          href="https://www.youtube.com/@johnnysmakerspace"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-professional-darkgrey border border-professional-midgrey text-professional-offwhite hover:border-professional-yellow hover:text-professional-yellow transition-colors text-base font-medium"
        >
          <FaYoutube className="text-professional-yellow text-xl" aria-hidden="true" />
          Watch builds &amp; tutorials on YouTube
        </a>
      </div>
    </section>

    <Research />

    <ContactForm />
  </>
);

const pages = {
  home: HomePage,
  websites: WebsitesPage,
  "ai-integration": AiIntegrationPage,
  "ai-guide": AiGuidePage,
  "north-alabama": NorthAlabamaPage,
};

function App({ page = "home" }) {
  const Page = pages[page] ?? HomePage;

  return (
    <div className="min-h-screen bg-professional-black text-professional-offwhite relative overflow-x-clip">
      {/* Subtle Geometric & Ambient Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <div className="absolute inset-0 bg-subtle-grid opacity-60" />
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-professional-yellow/10 blur-3xl" />
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full border-4 border-professional-yellow opacity-10" />
        <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-professional-darkyellow opacity-5" />
        <div className="absolute top-1/2 right-16 w-32 h-32 rounded-full border-2 border-professional-yellow opacity-10" />
        <div className="absolute bottom-1/4 left-12 w-24 h-24 rounded-full border border-professional-yellow opacity-10" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <NavBar page={page} />
        <main className="flex-1 max-w-screen-lg w-full mx-auto px-4 sm:px-6 py-4">
          <Page />
        </main>
        <Footer page={page} />
      </div>
    </div>
  );
}

App.propTypes = { page: PropTypes.oneOf(PAGE_IDS) };

export default App;
