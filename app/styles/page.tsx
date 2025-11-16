import { ThemeToggle } from "@/components/theme-toggle";
import { ColorSwatch } from "@/components/color-swatch";

interface ColorGroup {
  title: string;
  description?: string;
  colors: Array<{
    name: string;
    cssVar: string;
  }>;
}

const colorGroups: ColorGroup[] = [
  {
    title: "Base Colors",
    description: "Foundation colors for backgrounds and text",
    colors: [
      { name: "background", cssVar: "--background" },
      { name: "foreground", cssVar: "--foreground" },
    ],
  },
  {
    title: "Card & Popover",
    description: "Colors for card and popover components",
    colors: [
      { name: "card", cssVar: "--card" },
      { name: "card-foreground", cssVar: "--card-foreground" },
      { name: "popover", cssVar: "--popover" },
      { name: "popover-foreground", cssVar: "--popover-foreground" },
    ],
  },
  {
    title: "Primary",
    description: "Primary brand colors",
    colors: [
      { name: "primary", cssVar: "--primary" },
      { name: "primary-foreground", cssVar: "--primary-foreground" },
    ],
  },
  {
    title: "Secondary",
    description: "Secondary brand colors",
    colors: [
      { name: "secondary", cssVar: "--secondary" },
      { name: "secondary-foreground", cssVar: "--secondary-foreground" },
    ],
  },
  {
    title: "Muted",
    description: "Muted and subtle colors",
    colors: [
      { name: "muted", cssVar: "--muted" },
      { name: "muted-foreground", cssVar: "--muted-foreground" },
    ],
  },
  {
    title: "Accent",
    description: "Accent colors for highlights",
    colors: [
      { name: "accent", cssVar: "--accent" },
      { name: "accent-foreground", cssVar: "--accent-foreground" },
    ],
  },
  {
    title: "Destructive",
    description: "Colors for destructive actions",
    colors: [
      { name: "destructive", cssVar: "--destructive" },
    ],
  },
  {
    title: "Borders & Inputs",
    description: "Colors for borders, inputs, and focus rings",
    colors: [
      { name: "border", cssVar: "--border" },
      { name: "input", cssVar: "--input" },
      { name: "ring", cssVar: "--ring" },
    ],
  },
  {
    title: "Charts",
    description: "Color palette for charts and data visualization",
    colors: [
      { name: "chart-1", cssVar: "--chart-1" },
      { name: "chart-2", cssVar: "--chart-2" },
      { name: "chart-3", cssVar: "--chart-3" },
      { name: "chart-4", cssVar: "--chart-4" },
      { name: "chart-5", cssVar: "--chart-5" },
    ],
  },
  {
    title: "Sidebar",
    description: "Colors for sidebar components",
    colors: [
      { name: "sidebar", cssVar: "--sidebar" },
      { name: "sidebar-foreground", cssVar: "--sidebar-foreground" },
      { name: "sidebar-primary", cssVar: "--sidebar-primary" },
      { name: "sidebar-primary-foreground", cssVar: "--sidebar-primary-foreground" },
      { name: "sidebar-accent", cssVar: "--sidebar-accent" },
      { name: "sidebar-accent-foreground", cssVar: "--sidebar-accent-foreground" },
      { name: "sidebar-border", cssVar: "--sidebar-border" },
      { name: "sidebar-ring", cssVar: "--sidebar-ring" },
    ],
  },
];

export default function StylesPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 md:px-6 md:py-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Style Guide</h1>
            <p className="text-muted-foreground">
              Complete color palette for light and dark modes
            </p>
          </div>
          <ThemeToggle />
        </div>

        {/* Color Groups */}
        <div className="space-y-12">
          {colorGroups.map((group) => (
            <div key={group.title} className="space-y-4">
              <div className="space-y-2">
                <h2 className="text-2xl font-semibold text-foreground">{group.title}</h2>
                {group.description && (
                  <p className="text-sm text-muted-foreground">{group.description}</p>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {group.colors.map((color) => (
                  <ColorSwatch
                    key={color.name}
                    name={color.name}
                    cssVar={color.cssVar}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

