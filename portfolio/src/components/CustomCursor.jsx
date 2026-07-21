import { useEffect, useRef, useState } from "react";

function CustomCursor() {
  const cursorDotRef = useRef(null);
  const cursorOutlineRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {

    const dot = cursorDotRef.current;
    const outline = cursorOutlineRef.current;
    if (!dot || !outline) return;

    let mouseX = 0;
    let mouseY = 0;
    let outlineX = 0;
    let outlineY = 0;

    const onMouseMove = (e) => {
      if (!isVisible) setIsVisible(true);
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Instantly move the dot
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    const checkHover = (e) => {
      const target = e.target;
      const isClickable = 
        target.tagName.toLowerCase() === "button" ||
        target.tagName.toLowerCase() === "a" ||
        target.closest("button") ||
        target.closest("a") ||
        target.classList.contains("interactive");
        
      setIsHovering(!!isClickable);
    };

    // Smooth physics loop for the outline
    const render = () => {
      // Lerp (Linear Interpolation) for smooth trailing
      outlineX += (mouseX - outlineX) * 0.15;
      outlineY += (mouseY - outlineY) * 0.15;
      
      outline.style.transform = `translate3d(${outlineX}px, ${outlineY}px, 0)`;
      requestAnimationFrame(render);
    };

    let animId = requestAnimationFrame(render);

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseover", checkHover);
    window.addEventListener("mouseout", checkHover);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", checkHover);
      window.removeEventListener("mouseout", checkHover);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      cancelAnimationFrame(animId);
    };
  }, [isVisible]);

  return (
    <>
      <div 
        ref={cursorDotRef} 
        className={`custom-cursor-dot ${isVisible ? "visible" : ""}`} 
      />
      <div 
        ref={cursorOutlineRef} 
        className={`custom-cursor-outline ${isVisible ? "visible" : ""} ${isHovering ? "hovering" : ""}`} 
      />
    </>
  );
}

export default CustomCursor;
