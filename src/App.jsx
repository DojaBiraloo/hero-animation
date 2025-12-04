import React from "react";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Preloader from "./components/Preloader";
export default function App() {
  return (
    <>
      <Preloader />
      <Hero />
      <Navbar />
    </>
  );
}
