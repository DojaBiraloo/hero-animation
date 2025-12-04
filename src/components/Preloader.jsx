import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Preloader() {
  const digit1 = useRef(null);
  const digit2 = useRef(null);
  const digit3 = useRef(null);

  useEffect(() => {
    // Split H1 text into spans
    document.querySelectorAll("h1").forEach((el) => {
      el.innerHTML = el.textContent
        .split("")
        .map((char) => `<span>${char}</span>`)
        .join("");
    });

    // Populate digit3 numbers dynamically
    for (let i = 0; i < 2; i++) {
      for (let j = 0; j < 10; j++) {
        const div = document.createElement("div");
        div.className = "num";
        div.textContent = j;
        digit3.current.appendChild(div);
      }
    }

    const final = document.createElement("div");
    final.className = "num";
    final.textContent = "0";
    digit3.current.appendChild(final);

    function animate(digitRef, duration, delay = 1) {
      const numHeight = digitRef.current.querySelector(".num").clientHeight;
      const total = (digitRef.current.querySelectorAll(".num").length - 1) * numHeight;

      gsap.to(digitRef.current, {
        y: -total,
        duration,
        delay,
        ease: "power2.inOut",
      });
    }

    animate(digit3, 5);
    animate(digit2, 6);
    animate(digit1, 2, 5);

    // progress bar animation
    gsap.to(".progress-bar", {
      width: "30%",
      duration: 2,
      ease: "power4.inOut",
      delay: 7,
    });

    gsap.to(".progress-bar", {
      width: "100%",
      opacity: 0,
      duration: 2,
      ease: "power3.out",
      delay: 8.5,
      onComplete: () => gsap.set(".pre-loader", { display: "none" }),
    });

    // hero images
    gsap.to(".hero-imgs > img", {
      clipPath: "polygon(100% 0%, 0% 0%, 0% 100%, 100% 100%)",
      duration: 1,
      ease: "power4.inOut",
      stagger: 0.25,
      delay: 9,
    });

    gsap.to(".hero", {
      scale: 1.25,
      duration: 3,
      ease: "power3.inOut",
      delay: 9,
    });

    // gsap.to("nav", {
    //   y: 0,
    //   duration: 1,
    //   ease: "power3.out",
    //   delay: 11,
    // });




    gsap.to("h1 span", {
      top: "0px",
      stagger: 0.1,
      duration: 1,
      ease: "power3.out",
      delay: 11,
    });
  }, []);

  return (
    <div className="pre-loader fixed inset-y-0 right-0 z-20 flex h-full w-[200%] items-end justify-end gap-2 overflow-hidden p-8 max-[900px]:p-4">
      <p className="font-timmons text-[60px] uppercase leading-[60px] max-[900px]:text-[40px] max-[900px]:leading-[64px]">
        Loading
      </p>

      <div className="counter flex h-[100px] font-timmons text-[100px] font-normal leading-[150px] text-black [clip-path:polygon(0%_0%,100%_0%,100%_100%,0%_100px)] max-[900px]:text-[70px]">
        <div className="digit-1 relative -top-[15px]" ref={digit1}>
          <div className="num">0</div>
          <div className="num offset relative -right-[7.5px]">1</div>
        </div>

        <div className="digit-2 relative -top-[15px]" ref={digit2}>
          <div className="num">0</div>
          <div className="num offset relative -right-[7.5px]">1</div>
          <div className="num">2</div>
          <div className="num">3</div>
          <div className="num">4</div>
          <div className="num">5</div>
          <div className="num">6</div>
          <div className="num">7</div>
          <div className="num">8</div>
          <div className="num">9</div>
          <div className="num">0</div>
        </div>

        <div className="digit-3 relative -top-[15px]" ref={digit3}>
          <div className="num">0</div>
          <div className="num offset relative -right-[7.5px]">1</div>
        </div>

        <div className="digit-4 relative -top-[15px]">%</div>
      </div>

      <div className="progress-bar relative -top-[15px] h-1 w-0 bg-black"></div>
    </div>
  );
}
