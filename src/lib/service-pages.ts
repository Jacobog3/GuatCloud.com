import type { Locale } from "@/types/locale";

export const serviceSlugs = ["aws-consulting", "infrastructure-as-code"] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];

const servicePages = {
  "aws-consulting": {
    es: {
      title: "Consultoría AWS y landing zones",
      description: "Diseño e implementación de bases de AWS para equipos que preparan una migración, organizan varias cuentas o mejoran una plataforma existente.",
      fit: "Para equipos de producto e infraestructura que necesitan definir cómo separar entornos, controlar el acceso y operar nuevas cargas en AWS.",
      deliverables: [
        "Revisión de cuentas, redes, accesos y dependencias de las cargas de trabajo.",
        "Diseño de la landing zone con separación de cuentas, conectividad y controles de acceso acordados.",
        "Plan de implementación y entrega con documentación para que tu equipo pueda operar el entorno."
      ]
    },
    en: {
      title: "AWS Consulting and Landing Zones",
      description: "Design and implementation of AWS foundations for teams preparing a migration, organizing multiple accounts, or improving an existing platform.",
      fit: "For product and infrastructure teams that need to separate environments, manage access, and operate new workloads on AWS.",
      deliverables: [
        "Review of accounts, networking, access, and workload dependencies.",
        "Landing zone design covering account boundaries, connectivity, and agreed access controls.",
        "Implementation plan and handover documentation your team can use to operate the environment."
      ]
    }
  },
  "infrastructure-as-code": {
    es: {
      title: "Terraform y automatización de CI/CD",
      description: "Infraestructura como código y pipelines para que tu equipo pueda revisar, desplegar y mantener cambios de infraestructura de forma repetible.",
      fit: "Para equipos que aprovisionan recursos manualmente, mantienen entornos inconsistentes o necesitan mejorar su flujo actual de Terraform.",
      deliverables: [
        "Revisión de repositorios, estado de Terraform y proceso actual de entrega.",
        "Módulos reutilizables y configuración por entorno, con una ruta para incorporar recursos existentes cuando corresponda.",
        "Pipeline de validación y planificación con un flujo de aprobación acordado y documentación de operación."
      ]
    },
    en: {
      title: "Terraform and CI/CD Automation",
      description: "Infrastructure as code and pipelines that help your team review, deploy, and maintain infrastructure changes consistently.",
      fit: "For teams provisioning resources manually, maintaining inconsistent environments, or improving an existing Terraform workflow.",
      deliverables: [
        "Review of repositories, Terraform state, and the current delivery process.",
        "Reusable modules and environment-specific configuration, with a path to adopt existing resources where appropriate.",
        "A validation and planning pipeline with an agreed approval workflow and operating documentation."
      ]
    }
  }
};

export function isServiceSlug(value: string): value is ServiceSlug {
  return serviceSlugs.some((slug) => slug === value);
}

export function getServicePage(slug: ServiceSlug, locale: Locale) {
  return servicePages[slug][locale];
}
