import React from "react";

export default function Hero() {
  return (
    <section className="hero relative h-screen w-screen overflow-hidden p-12 max-[900px]:p-4">
      <div className="hero-imgs relative h-full w-full overflow-hidden">
        <img
          className="absolute inset-0 h-full w-full object-cover [clip-path:polygon(100%_0%,100%_0%,100%_100%,100%_100%)]"
          src="/images/img2.jpg"
          alt=""
        />
        <img
          className="absolute inset-0 h-full w-full object-cover [clip-path:polygon(100%_0%,100%_0%,100%_100%,100%_100%)]"
          src="/images/img6.jpg"
          alt=""
        />
        <img
          className="absolute inset-0 h-full w-full object-cover [clip-path:polygon(100%_0%,100%_0%,100%_100%,100%_100%)]"
          src="/images/img3.jpg"
          alt=""
        />
      </div>

      <div className="header absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <h1 className="font-ppNeue text-[20vw] font-extralight uppercase leading-none text-hero">Howard</h1>
      </div>
    </section>
  );
}
  