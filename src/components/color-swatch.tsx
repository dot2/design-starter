"use client";

import { useEffect, useRef, useState } from "react";

interface ColorSwatchProps {
  name: string;
  cssVar: string;
  className?: string;
}

export function ColorSwatch({ name, cssVar, className }: ColorSwatchProps) {
  const swatchRef = useRef<HTMLDivElement>(null);
  const [colorValue, setColorValue] = useState<string>("");

  useEffect(() => {
    if (swatchRef.current) {
      const computedStyle = getComputedStyle(swatchRef.current);
      const color = computedStyle.getPropertyValue(cssVar).trim();
      setColorValue(color || "N/A");
    }
  }, [cssVar]);

  // Determine text color based on background brightness
  const getTextColor = (bgColor: string) => {
    if (!bgColor || bgColor === "N/A") return "text-foreground";
    
    // Extract lightness from oklch format: oklch(L C H) or oklch(L C H / alpha)
    const match = bgColor.match(/oklch\(([\d.]+)/);
    if (match) {
      const lightness = parseFloat(match[1]);
      return lightness > 0.5 ? "text-foreground" : "text-primary-foreground";
    }
    return "text-foreground";
  };

  return (
    <div className={className}>
      <div
        ref={swatchRef}
        className="w-full h-32 rounded-lg border border-border shadow-sm mb-3 flex items-center justify-center"
        style={{ backgroundColor: `var(${cssVar})` }}
      >
        <span className={`text-sm font-medium px-3 py-1 rounded-md bg-background/80 backdrop-blur-sm ${getTextColor(colorValue)}`}>
          {name}
        </span>
      </div>
      <div className="space-y-1">
        <div className="text-sm font-semibold text-foreground">{name}</div>
        <div className="text-xs font-mono text-muted-foreground">{cssVar}</div>
        <div className="text-xs font-mono text-muted-foreground break-all">
          {colorValue || "Loading..."}
        </div>
      </div>
    </div>
  );
}

