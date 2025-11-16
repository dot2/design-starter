"use client";

import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Download, Heart, Plus } from "lucide-react";

export default function PlaygroundPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 md:px-6 md:py-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Component Playground</h1>
            <p className="text-muted-foreground">
              Interactive showcase of all UI components
            </p>
          </div>
          <ThemeToggle />
        </div>

        {/* Components */}
        <div className="space-y-12">
          {/* Button Component */}
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold text-foreground">Button</h2>
              <p className="text-sm text-muted-foreground">
                A versatile button component with multiple variants and sizes
              </p>
            </div>

            <Tabs defaultValue="variants" className="w-full">
              <TabsList>
                <TabsTrigger value="variants">Variants</TabsTrigger>
                <TabsTrigger value="sizes">Sizes</TabsTrigger>
                <TabsTrigger value="with-icons">With Icons</TabsTrigger>
                <TabsTrigger value="icon-only">Icon Only</TabsTrigger>
                <TabsTrigger value="disabled">Disabled</TabsTrigger>
              </TabsList>

              <TabsContent value="variants" className="mt-6">
                <div className="flex flex-wrap items-center gap-4">
                  <Button variant="default">Default</Button>
                  <Button variant="destructive">Destructive</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="link">Link</Button>
                </div>
              </TabsContent>

              <TabsContent value="sizes" className="mt-6">
                <div className="flex flex-wrap items-center gap-4">
                  <Button size="sm">Small</Button>
                  <Button size="default">Default</Button>
                  <Button size="lg">Large</Button>
                </div>
              </TabsContent>

              <TabsContent value="with-icons" className="mt-6">
                <div className="flex flex-wrap items-center gap-4">
                  <Button>
                    <Download />
                    Download
                  </Button>
                  <Button variant="outline">
                    <Heart />
                    Favorite
                  </Button>
                  <Button variant="secondary">
                    <Plus />
                    Add Item
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="icon-only" className="mt-6">
                <div className="flex flex-wrap items-center gap-4">
                  <Button size="icon-sm" variant="outline">
                    <Plus />
                  </Button>
                  <Button size="icon" variant="outline">
                    <Plus />
                  </Button>
                  <Button size="icon-lg" variant="outline">
                    <Plus />
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="disabled" className="mt-6">
                <div className="flex flex-wrap items-center gap-4">
                  <Button disabled>Disabled Default</Button>
                  <Button variant="destructive" disabled>Disabled Destructive</Button>
                  <Button variant="outline" disabled>Disabled Outline</Button>
                  <Button variant="secondary" disabled>Disabled Secondary</Button>
                  <Button variant="ghost" disabled>Disabled Ghost</Button>
                  <Button variant="link" disabled>Disabled Link</Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Input Component */}
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold text-foreground">Input</h2>
              <p className="text-sm text-muted-foreground">
                A flexible input component for text, email, password, and more
              </p>
            </div>

            <Tabs defaultValue="basic" className="w-full">
              <TabsList>
                <TabsTrigger value="basic">Basic</TabsTrigger>
                <TabsTrigger value="types">Types</TabsTrigger>
                <TabsTrigger value="states">States</TabsTrigger>
                <TabsTrigger value="with-value">With Value</TabsTrigger>
              </TabsList>

              <TabsContent value="basic" className="mt-6">
                <div className="space-y-4 max-w-md">
                  <Input type="text" placeholder="Enter your name" />
                  <Input type="text" placeholder="Enter your email" />
                  <Input type="text" placeholder="Search..." />
                </div>
              </TabsContent>

              <TabsContent value="types" className="mt-6">
                <div className="space-y-4 max-w-md">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Text</label>
                    <Input type="text" placeholder="Text input" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Email</label>
                    <Input type="email" placeholder="email@example.com" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Password</label>
                    <Input type="password" placeholder="Enter password" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Number</label>
                    <Input type="number" placeholder="Enter a number" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Tel</label>
                    <Input type="tel" placeholder="(555) 123-4567" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">URL</label>
                    <Input type="url" placeholder="https://example.com" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Date</label>
                    <Input type="date" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">File</label>
                    <Input type="file" />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="states" className="mt-6">
                <div className="space-y-4 max-w-md">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Default</label>
                    <Input type="text" placeholder="Default input" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Disabled</label>
                    <Input type="text" placeholder="Disabled input" disabled />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Error (Invalid)</label>
                    <Input 
                      type="text" 
                      placeholder="Invalid input" 
                      aria-invalid="true"
                      defaultValue="invalid@"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Read Only</label>
                    <Input type="text" defaultValue="Read-only value" readOnly />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="with-value" className="mt-6">
                <div className="space-y-4 max-w-md">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">With Text Value</label>
                    <Input type="text" defaultValue="John Doe" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">With Email Value</label>
                    <Input type="email" defaultValue="john@example.com" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">With Number Value</label>
                    <Input type="number" defaultValue="42" />
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}

