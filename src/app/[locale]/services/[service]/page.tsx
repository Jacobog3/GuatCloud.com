import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import { createPageMetadata } from "@/lib/metadata";
import { localizedPath } from "@/lib/paths";
import { getServicePage, isServiceSlug, serviceSlugs } from "@/lib/service-pages";
import { isLocale } from "@/types/locale";

type Props = { params: Promise<{ locale: string; service: string }> };

export function generateStaticParams() {
  return serviceSlugs.map((service) => ({ service }));
}

async function resolveService(params: Props["params"]) {
  const { locale, service } = await params;
  if (!isLocale(locale) || !isServiceSlug(service)) {
    notFound();
  }

  return { locale, service, content: getServicePage(service, locale) };
}

export async function generateMetadata({ params }: Props) {
  const { locale, service, content } = await resolveService(params);
  return createPageMetadata(locale, `/services/${service}`, content);
}

export default async function ServicePage({ params }: Props) {
  const { locale, service, content } = await resolveService(params);
  const reference = service === "aws-consulting" ? "aws-portfolio" : "ecs-vs-eks";
  const referencePath = locale === "es" ? `/es/projects/${reference}/` : `/projects/${reference}/`;
  const referenceLabel = service === "aws-consulting"
    ? (locale === "es" ? "Leer un caso de despliegue en AWS" : "Read an AWS deployment case study")
    : (locale === "es" ? "Leer la guía de decisión ECS frente a EKS" : "Read the ECS versus EKS decision guide");
  const labels = locale === "es"
    ? {
        services: "Servicios",
        fit: "Para quién es",
        deliverables: "Qué podemos entregar",
        contact: "Hablemos de tu proyecto",
        back: "Ver todos los servicios"
      }
    : {
        services: "Services",
        fit: "Who it’s for",
        deliverables: "What we can deliver",
        contact: "Discuss your project",
        back: "View all services"
      };

  return (
    <>
      <PageHero eyebrow={labels.services} title={content.title} description={content.description} />
      <section className="section-space pt-0">
        <Container className="max-w-3xl space-y-8">
          <div className="space-y-3">
            <h2 className="text-title">{labels.fit}</h2>
            <p className="text-body text-[var(--color-muted-foreground)]">{content.fit}</p>
          </div>
          <div className="space-y-3">
            <h2 className="text-title">{labels.deliverables}</h2>
            <ul className="text-body list-disc space-y-2 pl-5 text-[var(--color-muted-foreground)]">
              {content.deliverables.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div className="space-y-3 border-t border-[var(--color-border)] pt-6">
            <h2 className="text-title">{content.exampleTitle}</h2>
            <p className="text-body text-[var(--color-muted-foreground)]">{content.example}</p>
            <Link className="text-body-sm font-semibold underline underline-offset-4" href={`https://jacobogonzalez.com${referencePath}`}>
              {referenceLabel}
            </Link>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button asChild><Link href={localizedPath(locale, "/contact")}>{labels.contact}</Link></Button>
            <Link className="self-center underline underline-offset-4" href={localizedPath(locale, "/services")}>
              {labels.back}
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
