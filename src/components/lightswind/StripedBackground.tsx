// components/ui/StripesBackground.tsx - Rock Theme
import React from "react";
import clsx from "clsx";

interface StripesBackgroundProps {
  className?: string;
  position?: "left" | "right" | "top" | "bottom" | "full";
  width?: string;
  height?: string;
  opacity?: string;
}

const StripesBackground: React.FC<StripesBackgroundProps> = ({
  className,
  position = "right",
  width = "w-full",
  height = "h-full",
}) => {
  const positionStyles = {
    right: "absolute top-0 right-0",
    left: "absolute top-0 left-0",
    top: "absolute top-0 left-0 w-full h-32",
    bottom: "absolute bottom-0 left-0 w-full h-32",
    full: "absolute inset-0",
  };

  return (
    <div
      className={clsx(
        "pointer-events-none",
        // Rock theme stripes - subtle red accents
        "bg-[repeating-linear-gradient(45deg,_#dc262610_0px,_#dc262610_1px,_transparent_1px,_transparent_8px)] opacity-40",
        "dark:bg-[repeating-linear-gradient(45deg,_#dc262620_0px,_#dc262620_1px,_transparent_1px,_transparent_8px)]",
        positionStyles[position],
        width,
        height,
        className
      )}
    />
  );
};

export default StripesBackground;
