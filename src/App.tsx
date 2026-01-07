import type React from "react";
import { BoxSeparator } from "./components/box-separator";
import { Corners } from "./components/corners";
import { Button } from "./components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./components/ui/card";
import { ThemeProvider } from "./components/theme-provider";
import { ThemeToggle } from "./components/theme-btn";

interface Iproject {
  title: string;
  description: string;
  link: string;
  status: "working" | "live";
  contents: React.ReactElement;
}

interface Ieducation {
  title: string;
  description: string;
}

export function App() {
  const projects: Iproject[] = [
    {
      title: "Planetform",
      description: "Alternative to typeform, tally.so",
      link: "https://planetform.xyz/",
      status: "live",
      contents: (
        <div className="grid gap-4 ">
          <div className="flex items-start justify-start gap-4">
            <p>[Frontend]</p>
            <p>Next js , shadcn , tiptap editor.</p>
          </div>
          <div className="flex items-start justify-start gap-6">
            <p>[Backend]</p>
            <p className="">
              Hono , cloudflare-workers , cf-workflows , dodopayments , postgres
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Thumbnail-gpt",
      description: "Generate High quality thumbnails.",
      link: "https://thumbnail.planetform.xyz/",
      status: "live",
      contents: (
        <div className="grid gap-4 ">
          <div className="flex items-start justify-start gap-4">
            <p>[Frontend]</p>
            <p>Next js , Heroui.</p>
          </div>
          <div className="flex items-start justify-start gap-6">
            <p>[Backend]</p>
            <p>
              Hono , cloudflare-workers , cf-workflows , fal ai , polar.sh for
              payments , postgres
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Jupiter",
      description: "Your personal assistant",
      link: "#",
      status: "working",
      contents: (
        <div className="grid gap-4 ">
          <div className="flex items-start justify-start gap-4">
            <p>[Frontend]</p>
            <p>Next js</p>
          </div>
          <div className="flex items-start justify-start gap-6">
            <p>[Backend]</p>
            <p>
              Hono , cloudflare-workers , cf-workflows , cf-agents , postgres
            </p>
          </div>
        </div>
      ),
    },
  ];

  const education: Ieducation[] = [
    { title: "Bachelor of arts", description: "2025 - Delhi University" },
  ];

  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <main className="w-full  tracking-tight px-4 ">
        <div className="main-layout  max-w-xl mx-auto border-x-2 border-foreground/10  min-h-screen grid">
          <div className="intro  relative mt-12">
            <Card className="bg-card/30 ring-0 border-y border-foreground/20 ">
              <CardHeader>
                <CardTitle className="text-xl text-primary flex justify-between items-center">
                  [Raj Shakya]
                   <ThemeToggle />
                </CardTitle>
                <CardDescription className="pl-1">
                  software developer
                </CardDescription>
              </CardHeader>
            </Card>

            <Corners />
          </div>

          <BoxSeparator />

          <div className="grid gap-4 px-4 py-36 relative">
            <h2 className="text-muted-foreground max-w-xs md:max-w-sm font-medium text-balance">
              I am self taught{" "}
              <span className="text-blue-600">[responsible]</span> software
              developer,
            </h2>
            <h2 className="text-muted-foreground max-w-xs md:max-w-sm font-medium text-balance">
              who can ship the products end to end.{" "}
              <span className="text-orange-600">[High-agency]</span> person.
              Expertise in <span className="text-blue-600">[typescript]</span>{" "}
              based systems.
            </h2>

            <Corners />
          </div>

          <BoxSeparator className="border-y-2" />

          {/* projects */}
          <div className="project py-12 grid gap-4 relative">
            <h2 className="px-4 font-medium text-xl text-primary">
              [Products]
            </h2>
            <div className="grid border-t border-foreground/20">
              {projects.map((p) => {
                return (
                  <Card className="bg-card/30 ring-0 border-b border-foreground/20">
                    <CardHeader className="px-5 flex items-center justify-between gap-4">
                      <div className="grid gap-1">
                        <CardTitle>{p.title}</CardTitle>
                        <CardDescription>{p.description}</CardDescription>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <p>{p.status}</p>
                          <span
                            className={`${
                              p.status === "live"
                                ? "bg-green-600 size-2.5 rounded-xs animate-bounce"
                                : "bg-orange-600 size-2.5 rounded-xs animate-pulse "
                            }`}
                          ></span>
                        </div>
                        <Button variant={"outline"} size={"icon-xs"}>
                          <a href={p.link} target="_blank">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="lucide lucide-arrow-up-right-icon lucide-arrow-up-right "
                            >
                              <path d="M7 7h10v10" />
                              <path d="M7 17 17 7" />
                            </svg>
                          </a>
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="px-5 py-12">
                      {p.contents}
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <Corners />
          </div>

          <BoxSeparator className="border-y-2" />

          {/* education */}
          <div className="education py-12 grid gap-4 relative ">
            <h2 className="px-4 font-medium text-xl text-primary">
              [Education]
            </h2>
            <div className="grid border-t border-foreground/20">
              {education.map((p) => {
                return (
                  <Card className="bg-card/30 ring-0 border-b border-foreground/20">
                    <CardHeader className="px-5">
                      <CardTitle>{p.title}</CardTitle>
                      <CardDescription>{p.description}</CardDescription>
                    </CardHeader>
                  </Card>
                );
              })}
            </div>

            <Corners />
          </div>

          <BoxSeparator className="border-y-2 mb-1" />

          <div className="py-3 px-4 border-b-2 border-foreground/10 flex items-center justify-between gap-1 relative ">
            <div className="flex items-center gap-2 text-xs font-light">
              <a
                href="https://github.com/Rjshakya"
                target="_blank"
                className="hover:text-primary transition-all duration-200 ease-in-out"
              >
                [GITHUB]
              </a>
              <a
                href="https://x.com/RajShak96083714"
                target="_blank"
                className="hover:text-primary transition-all duration-200 ease-in-out"
              >
                [X]
              </a>
              <a
                href="mailto:rajshakya631@gmail.com"
                target="_blank"
                className="hover:text-primary transition-all duration-200 ease-in-out"
              >
                [MAIL]
              </a>
            </div>
            <div className="">
              <p className="text-xs font-light">[DEL , INDIA]</p>
            </div>
            <Corners />
          </div>
          <BoxSeparator className="border-y-0 h-12" />
        </div>
      </main>
    </ThemeProvider>
  );
}

export default App;
