import Link from "next/link";
import { HeroPlatformVisual } from "@/components/brand/hero-platform-visual";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { buildMetadata } from "@/lib/metadata";
import { getDictionary } from "@/lib/content";
import { localizedPath } from "@/lib/paths";
import { getServicePage, serviceSlugs } from "@/lib/service-pages";
import { isLocale, type Locale } from "@/types/locale";

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safeLocale: Locale = isLocale(locale) ? locale : "es";
  return buildMetadata(safeLocale, "home", "/");
}

export default async function HomePage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safeLocale: Locale = isLocale(locale) ? locale : "es";
  const dictionary = getDictionary(safeLocale);

  return (
    <>
      <section className="border-b border-[var(--color-border)] py-10 sm:py-14">
        <Container>
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(280px,420px)] lg:gap-14">
            <div className="animate-fade-up space-y-8 lg:text-left">
              <div className="space-y-4 text-left">
                <h1 className="text-display text-[var(--color-foreground)]">{dictionary.home.title}</h1>
                <p className="text-body max-w-xl text-[var(--color-muted-foreground)]">
                  {dictionary.home.description}
                </p>
              </div>
              <div className="flex w-full flex-col gap-3 sm:flex-row lg:justify-start">
                <Button asChild size="lg" className="w-full sm:w-auto">
                  <Link className="justify-center" href={localizedPath(safeLocale, "/contact")}>
                    {dictionary.home.primaryCta}
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
                  <Link className="justify-center" href="#services">
                    {dictionary.home.secondaryCta}
                  </Link>
                </Button>
              </div>
            </div>
            <HeroPlatformVisual className="hidden min-w-0 lg:block" labels={dictionary.home.heroDiagram} />
          </div>
        </Container>
      </section>

      <section id="services" className="scroll-mt-20 section-space-tight border-b border-[var(--color-border)]">
        <Container className="space-y-5">
          <h2 className="text-display-sm">{safeLocale === "es" ? "¿Qué necesitas resolver?" : "What do you need to solve?"}</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {serviceSlugs.map((slug) => {
              const service = getServicePage(slug, safeLocale);
              return (
                <Link
                  key={slug}
                  href={localizedPath(safeLocale, `/services/${slug}`)}
                  className="group flex min-w-0 items-start justify-between gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 hover:border-[var(--color-primary)] focus-visible:outline-2 focus-visible:outline-[var(--color-primary)]"
                >
                  <div className="space-y-2">
                    <h3 className="text-title text-[var(--color-foreground)]">{service.situation}</h3>
                    <p className="text-body-sm text-[var(--color-muted-foreground)]">{service.title}</p>
                  </div>
                  <ArrowUpRight className="mt-1 size-4 shrink-0 text-[var(--color-primary)]" aria-hidden />
                </Link>
              );
            })}
            <Link className="flex min-w-0 items-center justify-between gap-3 rounded-xl border border-dashed border-[var(--color-border)] p-5 text-body-sm font-semibold hover:border-[var(--color-primary)]" href={localizedPath(safeLocale, "/services")}>
              {dictionary.home.servicesViewAllCta}
              <ArrowUpRight className="size-4 shrink-0 text-[var(--color-primary)]" aria-hidden />
            </Link>
          </div>
        </Container>
      </section>

      <section className="section-space-tight bg-[var(--color-surface)]">
        <Container className="grid gap-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)]">
          <div className="space-y-3">
            <h2 className="text-display-sm">{safeLocale === "es" ? "Ejemplos de nuestro enfoque técnico" : "Examples of our engineering approach"}</h2>
            <p className="text-body-sm text-[var(--color-muted-foreground)]">
              {safeLocale === "es" ? "Un despliegue real de nuestro fundador y una guía para decidir cómo operar contenedores en AWS." : "A live deployment by our founder and a guide to choosing how to operate containers on AWS."}
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Link className="rounded-lg border border-[var(--color-border)] p-4 underline underline-offset-4 hover:border-[var(--color-primary)]" href={`https://jacobogonzalez.com${safeLocale === "es" ? "/es" : ""}/projects/aws-portfolio/`}>
              {safeLocale === "es" ? "Despliegue con S3, CloudFront y CI/CD" : "Deployment with S3, CloudFront, and CI/CD"}
            </Link>
            <Link className="rounded-lg border border-[var(--color-border)] p-4 underline underline-offset-4 hover:border-[var(--color-primary)]" href={`https://jacobogonzalez.com${safeLocale === "es" ? "/es" : ""}/projects/ecs-vs-eks/`}>
              {safeLocale === "es" ? "Cómo elegir entre ECS y EKS" : "How to choose between ECS and EKS"}
            </Link>
          </div>
        </Container>
      </section>

      <section className="section-space-tight border-t border-[var(--color-border)]">
        <Container className="space-y-12">
          <SectionHeading
            eyebrow={dictionary.home.valueEyebrow}
            title={dictionary.home.valueTitle}
            description={dictionary.home.valueDescription}
          />
          <div className="grid gap-10 md:grid-cols-3">
            {dictionary.home.valueItems.map((item) => (
              <div key={item.title} className="space-y-3">
                <h3 className="text-title text-[var(--color-foreground)]">
                  {item.title}
                </h3>
                <p className="fine-print">{item.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-space-tight border-t border-[var(--color-border)] bg-[color-mix(in_srgb,var(--color-surface)_55%,var(--color-background))]">
        <Container className="space-y-12">
          <SectionHeading
            eyebrow={dictionary.home.whyEyebrow}
            title={dictionary.home.whyTitle}
            description={dictionary.home.whyDescription}
          />
          <div className="grid gap-6 md:grid-cols-[1.2fr_1fr] md:grid-rows-[1fr_1fr]">
            {dictionary.why.map((item, index) => {
              const Icon = item.icon;
              const featured = index === 0;
              return (
                <Card key={item.title} variant="default" className={`h-full${featured ? " md:row-span-2" : ""}`}>
                  <CardContent className={`flex h-full flex-col gap-4${featured ? " p-8" : " p-6"}`}>
                    <div className={`icon-tile shrink-0${featured ? " size-[3.25rem]" : " size-12"}`}>
                      <Icon
                        className={featured ? "size-[30px]" : "size-[28px]"}
                        strokeWidth={2}
                      />
                    </div>
                  <h3
                    className={`font-semibold tracking-tight text-[var(--color-foreground)]${featured ? " text-[1.55rem] leading-[1.18]" : " text-title"}`}
                  >
                    {item.title}
                  </h3>
                    <p className="fine-print flex-1">{item.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="section-space">
        <Container className="space-y-12">
          <SectionHeading
            eyebrow={dictionary.home.processEyebrow}
            title={dictionary.home.processTitle}
            description={dictionary.home.processDescription}
          />
          <div className="relative">
            <div className="pointer-events-none absolute inset-x-0 top-[18px] hidden h-px bg-gradient-to-r from-transparent via-[var(--color-border)] to-transparent lg:block" />
            <div
              className="pointer-events-none absolute left-[18px] z-0 hidden w-px max-sm:block bg-gradient-to-b from-[var(--color-primary)]/18 via-[var(--color-border)] to-[var(--color-primary)]/18"
              style={{ top: "1.125rem", bottom: "1.125rem" }}
              aria-hidden
            />
            <div className="relative z-[1] grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {dictionary.process.map((item) => (
                <div key={item.step} className="relative space-y-4">
                  <span className="relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[color-mix(in_srgb,var(--color-primary)_32%,var(--color-border))] bg-[color-mix(in_srgb,var(--color-primary)_10%,var(--color-surface))] text-sm font-bold tabular-nums text-[color-mix(in_srgb,var(--color-primary)_84%,white)]">
                    {item.step}
                  </span>
                  <h3 className="text-title text-[var(--color-foreground)]">
                    {item.title}
                  </h3>
                  <p className="fine-print">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="section-space pt-0">
        <Container>
          <Card variant="dark" className="panel-grid relative overflow-hidden">
            <div className="pointer-events-none absolute -right-16 top-0 h-56 w-56 rounded-full bg-[var(--color-primary)]/16 blur-3xl" />
            <div className="pointer-events-none absolute -left-12 bottom-0 h-40 w-40 rounded-full bg-[var(--color-primary)]/10 blur-3xl" />
            <CardContent className="relative grid gap-8 p-8 sm:p-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
              <div className="space-y-4">
                <span className="eyebrow border-[color-mix(in_srgb,white_16%,transparent)] bg-[color-mix(in_srgb,var(--color-primary)_14%,transparent)] text-[color-mix(in_srgb,white_90%,var(--color-primary))]">
                  {dictionary.home.finalEyebrow}
                </span>
                <h2 className="text-display-sm max-w-xl text-white">{dictionary.home.finalTitle}</h2>
                <p className="text-body max-w-md text-[color-mix(in_srgb,white_72%,transparent)]">
                  {dictionary.home.finalDescription}
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-end lg:flex-col lg:items-stretch lg:justify-start">
                <Button asChild size="lg" className="w-full sm:w-auto lg:w-full">
                  <Link className="justify-center" href={localizedPath(safeLocale, "/contact")}>
                    {dictionary.home.finalPrimary}
                  </Link>
                </Button>
                <Button asChild variant="outlineLight" size="lg" className="w-full sm:w-auto lg:w-full">
                  <Link className="justify-center" href={localizedPath(safeLocale, "/services")}>
                    {dictionary.home.finalSecondary}
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </Container>
      </section>
    </>
  );
}
