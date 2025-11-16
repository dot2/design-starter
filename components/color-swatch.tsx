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
        className="w-full h-32 rounded-lg border-2 border-border shadow-md mb-3 flex items-center justify-center relative overflow-hidden"
        style={{ backgroundColor: `var(${cssVar})` }}
      >
        {/* Checkerboard pattern for transparency visualization */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              linear-gradient(45deg, #000 25%, transparent 25%),
              linear-gradient(-45deg, #000 25%, transparent 25%),
              linear-gradient(45deg, transparent 75%, #000 75%),
              linear-gradient(-45deg, transparent 75%, #000 75%)
            `,
            backgroundSize: '8px 8px',
            backgroundPosition: '0 0, 0 4px, 4px -4px, -4px 0px'
          }}
        />
        <span className={`text-sm font-semibold px-3 py-1.5 rounded-md bg-background/90 backdrop-blur-sm border border-border/50 shadow-sm z-10 ${getTextColor(colorValue)}`}>
          {name}
        </span>
      </div>
      <div className="space-y-1.5">
        <div className="text-sm font-semibold text-foreground capitalize">{name}</div>
        <div className="text-xs font-mono text-muted-foreground">{cssVar}</div>
        <div className="text-xs font-mono text-muted-foreground break-all bg-muted/50 px-2 py-1 rounded">
          {colorValue || "Loading..."}
        </div>
      </div>
    </div>
  );
}

