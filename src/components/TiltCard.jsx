import { useState } from "react";
import { calculateCardTilt } from "../utils/validation";
function TiltCard({
  as: CardElement = "div",
  children,
  className = "",
  maxDegrees = 4
}) {
  const [transform, setTransform] = useState("translateY(0px) rotateX(0deg) rotateY(0deg)");
  const [isHovered, setIsHovered] = useState(false);
  const handleMouseMove = (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const relativeX = (event.clientX - rect.left) / rect.width * 2 - 1;
    const relativeY = (event.clientY - rect.top) / rect.height * 2 - 1;
    const { rotateX, rotateY } = calculateCardTilt(relativeX, relativeY, maxDegrees);
    setTransform(`translateY(-4px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`);
  };
  const handleMouseEnter = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setIsHovered(true);
  };
  const handleMouseLeave = () => {
    setIsHovered(false);
    setTransform("translateY(0px) rotateX(0deg) rotateY(0deg)");
  };
  return <div className="perspective-1000 h-full">
      <CardElement
    onMouseMove={handleMouseMove}
    onMouseEnter={handleMouseEnter}
    onMouseLeave={handleMouseLeave}
    style={{ transform }}
    className={`tilt-card h-full ${isHovered ? "shadow-lg shadow-[#16222B]/8 border-[#D49A87]" : ""} ${className}`}
  >
        {children}
      </CardElement>
    </div>;
}
export {
  TiltCard
};
