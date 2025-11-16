import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-start p-16 h-screen">
      <div className="flex flex-col items-start justify-start w-full max-w-2xl">
        <div className="flex flex-row items-center justify-between w-full mb-4">
          <h1 className="text-4xl font-bold">The Design Starter</h1>
          <ThemeToggle />
        </div>
        <div className="space-y-4">
          <p className="text-lg leading-relaxed">This is a starter kit for quickly building beautiful, responsive, and accessible web applications. Built to prototype with speed using Cursor and the Figma MCP tool.</p>
          <p className="text-lg leading-relaxed">This project is built to use Shadcn UI, Tailwind CSS, and Motion for animations. To get started, clone the repository and edit the page.tsx file to get started.</p>
        </div>
        <div className="flex flex-row items-center justify-start gap-2 mt-6">
          <Button variant="default" asChild>
            <Link href="/styles">Styles</Link>
          </Button>
          <Button variant="outline">View on GitHub</Button>
        </div>
      </div>
    </div>
  );
}
