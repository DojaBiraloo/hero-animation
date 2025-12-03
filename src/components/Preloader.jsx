import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Preloader() {
   const digit1 = useRef(null);
  const digit2 = useRef(null);
  const digit3 = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    // Prevent double execution in React StrictMode
    if (hasAnimated.current) return;
    hasAnimated.current = true;

    // Use RAF to ensure DOM is ready
    requestAnimationFrame(() => {
      // Split H1 text into spans - use fragment for better performance
      document.querySelectorAll("h1").forEach((el) => {
        const fragment = document.createDocumentFragment();
        el.textContent.split("").forEach((char) => {
          const span = document.createElement("span");
          span.textContent = char;
          fragment.appendChild(span);
        });
        el.innerHTML = "";
        el.appendChild(fragment);
      });

      // Populate digit3 numbers using fragment
      const fragment = document.createDocumentFragment();
      for (let i = 0; i < 2; i++) {
        for (let j = 0; j < 10; j++) {
          const div = document.createElement("div");
          div.className = "num";
          div.textContent = j;
          fragment.appendChild(div);
        }
      }

      const final = document.createElement("div");
      final.className = "num";
      final.textContent = "0";
      fragment.appendChild(final);
      
      digit3.current.appendChild(fragment);

      function animate(digitRef, duration, delay = 1) {
        const numHeight = digitRef.current.querySelector(".num").clientHeight;
        const total = (digitRef.current.querySelectorAll(".num").length - 1) * numHeight;

        gsap.to(digitRef.current, {
          y: -total,
          duration,
          delay,
          ease: "power2.inOut",
          force3D: true, // Force GPU acceleration
        });
      }

      // Create a timeline for better performance
      const tl = gsap.timeline();

      // Counter animations
      animate(digit3, 5, 0);
      animate(digit2, 6, 0);
      animate(digit1, 2, 5);

      // Progress bar animation
      tl.to(".progress-bar", {
        width: "30%",
        duration: 2,
        ease: "power4.inOut",
        force3D: true,
      }, 7)
      .to(".progress-bar", {
        width: "100%",
        opacity: 0,
        duration: 2,
        ease: "power3.out",
        force3D: true,
        onComplete: () => gsap.set(".pre-loader", { display: "none" }),
      }, 8.5)
      // Hero images with will-change optimization
      .to(".hero-imgs > img", {
        clipPath: "polygon(100% 0%, 0% 0%, 0% 100%, 100% 100%)",
        duration: 1,
        ease: "power4.inOut",
        stagger: 0.25,
        force3D: true,
        onStart: () => {
          document.querySelectorAll(".hero-imgs > img").forEach(img => {
            img.style.willChange = "clip-path";
          });
        },
        onComplete: () => {
          document.querySelectorAll(".hero-imgs > img").forEach(img => {
            img.style.willChange = "auto";
          });
        }
      }, 9)
      .to(".hero", {
        scale: 1.25,
        duration: 3,
        ease: "power3.inOut",
        force3D: true,
      }, 9)
      .to("nav", {
        y: 0,
        duration: 1,
        ease: "power3.out",
        force3D: true,
      }, 11)
      .to("h1 span", {
        top: "0px",
        stagger: 0.1,
        duration: 1,
        ease: "power3.out",
        force3D: true,
      }, 11);
    });
  }, []);

  return (
    <div className="pre-loader">
      <p>Loading</p>

      <div className="counter">
        <div className="digit-1" ref={digit1}>
          <div className="num">0</div>
          <div className="num offset">1</div>
        </div>

        <div className="digit-2" ref={digit2}>
          <div className="num">0</div>
          <div className="num offset">1</div>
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

        <div className="digit-3" ref={digit3}>
          <div className="num">0</div>
          <div className="num offset">1</div>
        </div>

        <div className="digit-4">%</div>
      </div>

      <div className="progress-bar"></div>
    </div>
  );
}
