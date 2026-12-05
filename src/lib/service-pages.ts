import type { Locale } from "@/types/locale";

const servicePages = {
  "aws-consulting": {
    es: {
      title: "Consultoría AWS y landing zones",
      situation: "Quiero organizar mis cuentas y entornos en AWS",
      exampleTitle: "Separar entornos en AWS",
      example: "Para un equipo que comparte una cuenta entre desarrollo y producción, empezamos por mapear accesos y dependencias. La entrega incluye un diseño de cuentas y redes y una secuencia de migración que el equipo puede revisar.",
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
      situation: "I need to organize my AWS accounts and environments",
      exampleTitle: "Separating environments on AWS",
      example: "For a team sharing one account across development and production, we start by mapping access and dependencies. The deliverable includes an account and network design plus a migration sequence the team can review.",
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
      situation: "Quiero automatizar cambios de infraestructura",
      exampleTitle: "Revisar cambios antes de desplegar",
      example: "Un flujo típico valida Terraform y genera un plan por entorno. El equipo revisa los cambios y aprueba qué plan puede aplicarse. La entrega incluye instrucciones para revisar el estado y recuperar el flujo si falla.",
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
      situation: "I need repeatable infrastructure changes",
      exampleTitle: "Reviewing changes before deployment",
      example: "A typical workflow validates Terraform and produces a plan for each environment. The team reviews changes and approves which plan can be applied. The handover includes instructions for inspecting state and recovering a failed workflow.",
      description: "Infrastructure as code and pipelines that help your team review, deploy, and maintain infrastructure changes consistently.",
      fit: "For teams provisioning resources manually, maintaining inconsistent environments, or improving an existing Terraform workflow.",
      deliverables: [
        "Review of repositories, Terraform state, and the current delivery process.",
        "Reusable modules and environment-specific configuration, with a path to adopt existing resources where appropriate.",
        "A validation and planning pipeline with an agreed approval workflow and operating documentation."
      ]
    }
  },
  "cloud-modernization": {
    es: {
      title: "Migración y modernización cloud",
      situation: "Quiero migrar o modernizar mi aplicación",
      description: "Mapeamos dependencias, definimos qué mover primero a AWS y planificamos la transición con criterios de verificación y reversión.",
      fit: "Equipos que migran desde servidores propios, otra nube o una plataforma difícil de mantener.",
      exampleTitle: "Migrar con un piloto",
      example: "Antes de mover toda la aplicación, se elige una carga con dependencias conocidas y se acuerdan las comprobaciones para avanzar o volver atrás.",
      deliverables: [
        "Inventario de aplicaciones, datos, conexiones y dependencias.",
        "Arquitectura objetivo y plan de migración por fases.",
        "Procedimiento de corte, validación y reversión."
      ]
    },
    en: {
      title: "Cloud Migration and Modernization",
      situation: "I need to migrate or modernize an application",
      description: "Map dependencies, decide what to move to AWS first, and plan the transition with validation and rollback criteria.",
      fit: "Teams moving from on-premises servers, another cloud, or infrastructure that is difficult to maintain.",
      exampleTitle: "Start with a pilot",
      example: "Before migrating the whole application, select a workload with known dependencies and agree on the checks that govern rollout and rollback.",
      deliverables: [
        "Inventory of applications, data, connections, and dependencies.",
        "Target architecture and phased migration plan.",
        "Cutover, validation, and rollback procedures."
      ]
    }
  },
  "devops-platform-engineering": {
    es: {
      title: "DevOps, contenedores e ingeniería de plataforma",
      situation: "Quiero desplegar y operar aplicaciones en contenedores",
      description: "Diseñamos plataformas de aplicaciones con Amazon ECS o EKS, flujos de entrega y observabilidad que el equipo pueda operar.",
      fit: "Equipos que despliegan servicios manualmente o necesitan separar aplicaciones, entornos y responsabilidades.",
      exampleTitle: "Elegir ECS o EKS",
      example: "Para una API con despliegues frecuentes se compara el trabajo operativo de cada plataforma y se prueba cómo responde a un despliegue fallido.",
      deliverables: [
        "Diseño de ejecución, redes, escalado y entrega de imágenes.",
        "Flujo de despliegue con comprobaciones de salud y reversión.",
        "Dashboards, alertas y documentación para el equipo de guardia."
      ]
    },
    en: {
      title: "DevOps, Containers, and Platform Engineering",
      situation: "I need to deploy and operate containerized applications",
      description: "Design application platforms on Amazon ECS or EKS, with deployment workflows and observability your team can operate.",
      fit: "Teams deploying services manually or looking to separate applications, environments, and ownership.",
      exampleTitle: "Choose between ECS and EKS",
      example: "For an API with frequent releases, compare the operating responsibilities of each platform and test how it handles a failed deployment.",
      deliverables: [
        "Design for runtime, networking, scaling, and image delivery.",
        "Deployment workflow with health checks and rollback.",
        "Dashboards, alerts, and runbooks for the on-call team."
      ]
    }
  },
  "cloud-security-foundations": {
    es: {
      title: "Seguridad y gobernanza cloud",
      situation: "Quiero ordenar accesos, redes y controles de seguridad",
      description: "Revisamos identidad, límites de red, secretos y trazabilidad en AWS. Priorizamos controles que el equipo pueda mantener.",
      fit: "Equipos que comparten permisos amplios, administran varias cuentas o necesitan documentar controles de infraestructura.",
      exampleTitle: "Separar accesos entre entornos",
      example: "Partimos de un inventario de roles y flujos autorizados. Revisamos qué permisos se usan y acordamos cambios por etapas para evitar interrumpir despliegues.",
      deliverables: [
        "Mapa de cuentas, accesos y límites de red.",
        "Recomendaciones priorizadas para IAM, registros y gestión de secretos.",
        "Plan de implementación con verificación de los flujos existentes."
      ]
    },
    en: {
      title: "Cloud Security and Governance",
      situation: "I need to organize access, networking, and security controls",
      description: "Review identity, network boundaries, secrets, and audit visibility on AWS. Prioritize controls your team can maintain.",
      fit: "Teams with broad shared access, multiple accounts, or a need to document infrastructure controls.",
      exampleTitle: "Separate access across environments",
      example: "Start with an inventory of roles and authorized workflows. Review the permissions used and agree on staged changes to preserve existing deployments.",
      deliverables: [
        "Map of accounts, access, and network boundaries.",
        "Prioritized recommendations for IAM, logging, and secrets management.",
        "Implementation plan with validation of existing workflows."
      ]
    }
  },
  "cost-optimization": {
    es: {
      title: "Optimización de costos en AWS",
      situation: "Quiero entender y controlar mi factura cloud",
      description: "Analizamos el gasto por servicio y carga de trabajo, y priorizamos cambios según impacto, riesgo y esfuerzo.",
      fit: "Equipos que ven un aumento en su factura o necesitan atribuir costos a aplicaciones y entornos.",
      exampleTitle: "Comparar costos bajo el mismo nivel de uso",
      example: "Para un servicio con capacidad ociosa, definimos una línea base de demanda, gasto y rendimiento antes de probar un cambio de capacidad.",
      deliverables: [
        "Línea base de gasto y principales causas de variación.",
        "Lista priorizada de recursos, configuración y oportunidades de ajuste.",
        "Plan de seguimiento para comparar costos bajo condiciones equivalentes."
      ]
    },
    en: {
      title: "AWS Cost Optimization",
      situation: "I need to understand and control my cloud bill",
      description: "Analyze spend by service and workload, and prioritize changes by impact, risk, and effort.",
      fit: "Teams facing a rising bill or needing to allocate costs to applications and environments.",
      exampleTitle: "Compare costs under equivalent usage",
      example: "For a service with idle capacity, establish a demand, spending, and performance baseline before testing a capacity change.",
      deliverables: [
        "Spending baseline and main drivers of change.",
        "Prioritized list of resources, configuration, and optimization opportunities.",
        "Follow-up plan to compare spend under equivalent conditions."
      ]
    }
  },
  "ai-ready-infrastructure": {
    es: {
      title: "Infraestructura cloud para datos e IA",
      situation: "Quiero operar cargas de datos o IA en AWS",
      description: "Diseñamos la infraestructura que sostiene pipelines de datos y aplicaciones de IA, con cómputo, colas, almacenamiento y observabilidad según la carga.",
      fit: "Equipos con un pipeline, modelo o agente que necesitan pasar de una prueba a un entorno repetible y operable.",
      exampleTitle: "Validar un pipeline en un entorno piloto",
      example: "Un piloto procesa un conjunto acordado de entradas, comprueba la persistencia de los resultados y verifica cómo se recupera el flujo cuando falla una tarea.",
      deliverables: [
        "Diseño de almacenamiento, cómputo y procesamiento asíncrono.",
        "Infraestructura reproducible y criterios para evaluar CPU o GPU.",
        "Pruebas de persistencia, observabilidad y recuperación."
      ]
    },
    en: {
      title: "Cloud Infrastructure for Data and AI",
      situation: "I need to operate data or AI workloads on AWS",
      description: "Design the infrastructure behind data pipelines and AI applications, with compute, queues, storage, and observability aligned to the workload.",
      fit: "Teams with a pipeline, model, or agent that needs a repeatable operating environment beyond an initial experiment.",
      exampleTitle: "Validate a pipeline in a pilot environment",
      example: "A pilot processes an agreed set of inputs, checks that outputs persist, and verifies recovery when a processing task fails.",
      deliverables: [
        "Design for storage, compute, and asynchronous processing.",
        "Reproducible infrastructure and criteria for evaluating CPU or GPU.",
        "Validation of persistence, observability, and recovery."
      ]
    }
  }
};

export type ServiceSlug = keyof typeof servicePages;

export const serviceSlugs = Object.keys(servicePages).filter(isServiceSlug);

export function isServiceSlug(value: string): value is ServiceSlug {
  return Object.hasOwn(servicePages, value);
}

export function getServicePage(slug: ServiceSlug, locale: Locale) {
  return servicePages[slug][locale];
}
