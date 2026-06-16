import React from "react";
import "./assets/styles/variables.css";
import "./assets/styles/global.css";
import "./assets/styles/animations.css";
import "./assets/styles/components.css";
import "./assets/styles/sections.css";
import Header from "./sections/Header";
import Hero from "./sections/Hero";
import Problems from "./sections/Problems";
import Solution from "./sections/Solution";
import AgentsOverview from "./sections/AgentsOverview";
import DaniloIA from "./sections/DaniloIA";
import MagnusIA from "./sections/MagnusIA";
import Performance from "./sections/Performance";
import Differentials from "./sections/Differentials";
import Ecosystem from "./sections/Ecosystem";
import Audience from "./sections/Audience";
import HowItWorks from "./sections/HowItWorks";
import CustomProjects from "./sections/CustomProjects";
import Testimonials from "./sections/Testimonials";
import FinalCTA from "./sections/FinalCTA";
import Footer from "./sections/Footer";

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <Performance />
        <AgentsOverview />
        <Problems />
        <Solution />
        <DaniloIA />
        <MagnusIA />
        <Differentials />
        <Ecosystem />
        <Audience />
        <HowItWorks />
        <CustomProjects />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
