import {
  BookOpen,
  ExternalLink,
  Download,
} from "lucide-react";
import { ThemeToggle } from "@/components/themetoggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

import { juliaPackages, publications } from "@/data/data";
import { Header } from "@/components/header";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12 sm:px-10 sm:py-16 space-y-20">
        <section id="thesis" className="scroll-mt-24 space-y-8">
          <div className="space-y-4 max-w-4xl">
            <h1 className="text-xl md:text-4xl font-semibold tracking-tight leading-tight text-foreground">
              Bound-State Formation and Dissociation in a Chiral model Field Theory
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground">
              Biplab Mahato
            </p>
            <p>
              Supervisor:{" "}
              <a
                href="https://users.ift.uwr.edu.pl/~blaschke/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
              >
                Prof. Hab. David Blaschke
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            {/* <Button size="lg" className="gap-2">
              <a href={`${basePath}/files/thesis.pdf`} target="_blank" rel="noopener noreferrer">
                <FileText className="h-4 w-4" />
                Read Full Thesis (PDF)
              </a>
            </Button> */}
            <Button variant="outline" size="lg" className="gap-2">
              <a href={`${basePath}/files/phdthesis.pdf`} download="PhD_Thesis.pdf" className="flex gap-2">
                <Download className="h-4 w-4" />
                <span>
                  Download Thesis
                </span>
              </a>
            </Button>
          </div>

          {/* Embedded Thesis PDF Preview */}
          <Card className="overflow-hidden border-border bg-card">
            {/* <CardHeader className="flex flex-row items-center justify-between space-y-0 border-b border-border px-6 py-1">
              <div>
                <CardTitle className="font-serif text-lg"></CardTitle>
              </div>
              <Badge variant="outline" className="font-mono text-xs">
                public/files/phdthesis.pdf
              </Badge>
            </CardHeader> */}
            <CardContent className="p-0">
              <object
                data={`${basePath}/files/phdthesis.pdf`}
                type="application/pdf"
                className="h-[560px] w-full bg-muted/40"
              >
                <div className="flex h-[320px] flex-col items-center justify-center gap-4 p-8 text-center">
                  <p className="text-sm text-muted-foreground">
                    Inline PDF preview isn&apos;t supported in this browser view.
                  </p>
                  <Button>
                    <a
                      href={`${basePath}/files/thesis.pdf`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open Thesis PDF
                    </a>
                  </Button>
                </div>
              </object>
            </CardContent>
          </Card>
        </section>

        <Separator />

        {/* 2. Thesis Defense Presentation PDF Section */}
        <section id="defense" className="scroll-mt-24 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <h2 className="font-geist-sans text-2xl sm:text-3xl font-semibold tracking-tight">
                Thesis Defense Slides
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="secondary" className="gap-2">
                <a
                  href={`${basePath}/files/defense-presentation.pdf`}
                  download="Defense_Presentation.pdf"
                  className="flex gap-2"
                >
                  <Download className="h-4 w-4" />
                  Download Slides
                </a>
              </Button>
            </div>
          </div>

          <Card className="overflow-hidden border-border bg-card">
            <CardContent className="p-0">
              <object
                data={`${basePath}/files/defense-presentation.pdf`}
                type="application/pdf"
                className="h-[480px] w-full bg-muted/40"
              >
                <div className="flex h-[260px] flex-col items-center justify-center gap-4 p-8 text-center">
                  <p className="text-sm text-muted-foreground">
                    Slide deck preview unavailable inline—open or download the PDF directly.
                  </p>
                  <Button asChild variant="outline">
                    <a
                      href={`${basePath}/files/defense-presentation.pdf`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open Defense Presentation PDF
                    </a>
                  </Button>
                </div>
              </object>
            </CardContent>
          </Card>
        </section>

        <Separator />

        {/* 3. Julia Packages Section */}
        <section id="packages" className="scroll-mt-24 space-y-6">
          <div className="space-y-2">
            <h2 className=" text-2xl sm:text-3xl font-semibold tracking-tight">
              Julia Packages
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl">
              Julia packages developed through out the PhD process.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {juliaPackages.map((pkg) => (
              <Card key={pkg.name} className="flex flex-col justify-between border-border bg-card">
                <CardHeader className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      {/* <Package className="h-5 w-5 text-muted-foreground shrink-0" /> */}
                      <CardTitle className="font-mono text-lg font-semibold">{pkg.name}</CardTitle>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">{pkg.description}</p>
                </CardHeader>

                <CardContent className="space-y-3">
                  <div className="rounded-md border border-border bg-muted/70 px-3.5 py-2.5 font-mono text-xs text-foreground overflow-x-auto">
                    <code>{pkg.installCmd}</code>
                  </div>
                </CardContent>

                <CardFooter className="border-t border-border pt-4 flex items-center justify-between">
                  <a
                    href={pkg.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
                  >
                    Github Link
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>

        <Separator />

        {/* 4. Publications Section */}
        <section id="publications" className="scroll-mt-24 space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              Publications
            </h2>
          </div>

          <div className="space-y-4">
            {publications.map((pub) => (
              <Card key={pub.title} className="border-border bg-card">
                <CardHeader className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                      <BookOpen className="h-4 w-4" />
                      <span>{pub.venue}</span>
                      <span>·</span>
                      <span>{pub.year}</span>
                    </div>
                    <Badge
                      variant={pub.highlight ? "default" : "outline"}
                      className="font-mono text-xs"
                    >
                      {pub.doiOrArxiv}
                    </Badge>
                  </div>
                  <CardTitle className="font-serif text-lg sm:text-xl leading-snug">
                    {pub.title}
                  </CardTitle>
                  <CardDescription className="text-sm">{pub.authors}</CardDescription>
                </CardHeader>
                <CardFooter className="pt-2">
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
                  >
                    {pub.url.endsWith(".pdf") ? "View PDF" : "View Publication"}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-6 sm:px-10">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>@ Biplab Mahato (2026)</p>
          {/* <div className="flex items-center gap-6">
            <a href="#thesis" className="hover:text-foreground">
              Thesis
            </a>
            <a href="#defense" className="hover:text-foreground">
              Defense
            </a>
            <a href="#packages" className="hover:text-foreground">
              Julia
            </a>
            <a href="#publications" className="hover:text-foreground">
              Publications
            </a>
          </div> */}
        </div>
      </footer>
    </div>
  );
}