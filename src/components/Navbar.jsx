import React from "react";

export default function Navbar() {
  return (
    <div className="website-content absolute inset-0 z-10">
      <nav className="fixed top-0 flex w-full gap-4 p-8 font-timmons text-[36px] font-light uppercase text-hero max-[900px]:p-4">
        <div className="logo flex-1">Logo</div>
        <div className="site-info flex-1 text-center">Photographer, Director, Filmmaker</div>
        <div className="menu flex-1 text-right">Menu</div>
      </nav>
    </div>
  );
}
