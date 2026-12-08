export type ComparisonModeId = 'before' | 'after';

export interface InventoryMetricRow {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly emphasized?: boolean;
  readonly surface?: 'paper' | 'white';
  readonly valueTone?: 'primary' | 'secondary' | 'accent';
}

export interface InventoryModuleState {
  readonly headerTitle: string;
  readonly badge: string;
  readonly rows: readonly [
    InventoryMetricRow,
    InventoryMetricRow,
    InventoryMetricRow,
  ];
  readonly footer: string;
}

export interface FlowMessageCard {
  readonly id: string;
  readonly meta: string;
  readonly body: string;
  readonly emphasized?: boolean;
  readonly surface?: 'paper' | 'white';
  readonly monoBody?: boolean;
}

export interface FlowModuleState {
  readonly headerTitle: string;
  readonly badge: string;
  readonly cards: readonly [FlowMessageCard, FlowMessageCard];
  readonly footer: string;
}

export interface TelemetryModuleState {
  readonly headerTitle: string;
  readonly badge: string;
  readonly topMetricLabel: string;
  readonly topMetricValue: string;
  readonly barScale: number;
  readonly bottomMetricLabel: string;
  readonly bottomMetricValue: string;
  readonly footer: string;
}

export interface ComparisonModeData {
  readonly id: ComparisonModeId;
  readonly label: string;
  readonly caption: string;
  readonly inventoryModule: InventoryModuleState;
  readonly flowModule: FlowModuleState;
  readonly telemetryModule: TelemetryModuleState;
}

export interface PainPointRow {
  readonly id: string;
  readonly symptom: string;
  readonly friction: string;
  readonly impactMetric: string;
  readonly impactNote: string;
}

export interface ProblemTableHeaders {
  readonly symptom: string;
  readonly friction: string;
  readonly impact: string;
}

export interface ProblemSectionData {
  readonly sectionId: string;
  readonly heading: string;
  readonly lead: string;
  readonly comparisonToggleAriaLabel: string;
  readonly artifactRegionLabel: string;
  readonly modes: readonly [ComparisonModeData, ComparisonModeData];
  readonly tableHeaders: ProblemTableHeaders;
  readonly painPointsListAriaLabel: string;
  readonly painPoints: readonly [PainPointRow, PainPointRow, PainPointRow];
}

export type ServiceBandId =
  | 'custom-software'
  | 'automation-integration'
  | 'portals-dashboards';

export type ServiceWidgetKind =
  | 'rbac-matrix'
  | 'webhook-inspector'
  | 'client-portal';

export type RbacRoleId = 'direccion' | 'taller' | 'admin';

export interface RbacRoleTab {
  readonly id: RbacRoleId;
  readonly label: string;
}

export interface RbacPermissionItem {
  readonly id: string;
  readonly label: string;
  readonly initialEnabled: boolean;
}

export interface RbacMatrixSeed {
  readonly title: string;
  readonly roleTabsAriaLabel: string;
  readonly allowedBadgeLabel: string;
  readonly blockedBadgeLabel: string;
  readonly initialAuditText: string;
  readonly roles: readonly [RbacRoleTab, RbacRoleTab, RbacRoleTab];
  readonly permissionsByRole: Readonly<
    Record<RbacRoleId, readonly RbacPermissionItem[]>
  >;
}

export interface WebhookStockDelta {
  readonly sku: string;
  readonly qty: number;
}

export interface WebhookPayload {
  readonly event: string;
  readonly order_id: string;
  readonly erp_invoice: string;
  readonly stock_delta: WebhookStockDelta;
  readonly whatsapp_notified: boolean;
  readonly status: string;
  readonly latency_ms: number;
  readonly timestamp?: string;
}

export interface WebhookInspectorSeed {
  readonly method: 'POST';
  readonly endpointPath: string;
  readonly triggerLabel: string;
  readonly initialStatusText: string;
  readonly runsLabelPrefix: string;
  readonly initialRuns: number;
  readonly baseInvoiceNumber: number;
  readonly baseOrderSuffix: number;
  readonly initialPayload: WebhookPayload;
}

export type PortalOrderStatus = 'en-curso' | 'facturado';

export type PortalFilterId = 'all' | PortalOrderStatus;

export interface PortalFilterOption {
  readonly id: PortalFilterId;
  readonly label: string;
}

export interface PortalOrderRow {
  readonly id: string;
  readonly account: string;
  readonly amount: number;
  readonly status: PortalOrderStatus;
  readonly label: string;
}

export interface ClientPortalSeed {
  readonly title: string;
  readonly filterAriaLabel: string;
  readonly tableAriaLabel: string;
  readonly referenceNote: string;
  readonly emptyStateMessage: string;
  readonly resetFilterLabel: string;
  readonly headers: readonly [string, string, string, string];
  readonly filters: readonly [
    PortalFilterOption,
    PortalFilterOption,
    PortalFilterOption,
  ];
  readonly orders: readonly PortalOrderRow[];
}

export interface ServiceBandBase {
  readonly id: ServiceBandId;
  readonly category: string;
  readonly title: string;
  readonly summary: string;
  readonly deliverables: readonly [string, string, string, string];
  readonly ctaLabel: string;
  readonly ctaFeedback: string;
  readonly widgetKind: ServiceWidgetKind;
}

export interface CustomSoftwareBandData extends ServiceBandBase {
  readonly id: 'custom-software';
  readonly widgetKind: 'rbac-matrix';
  readonly widgetData: RbacMatrixSeed;
}

export interface AutomationIntegrationBandData extends ServiceBandBase {
  readonly id: 'automation-integration';
  readonly widgetKind: 'webhook-inspector';
  readonly widgetData: WebhookInspectorSeed;
}

export interface PortalsDashboardsBandData extends ServiceBandBase {
  readonly id: 'portals-dashboards';
  readonly widgetKind: 'client-portal';
  readonly widgetData: ClientPortalSeed;
}

export type ServiceBandData =
  | CustomSoftwareBandData
  | AutomationIntegrationBandData
  | PortalsDashboardsBandData;

export interface ServicesSectionData {
  readonly sectionId: string;
  readonly heading: string;
  readonly lead: string;
  readonly defaultExpandedId: ServiceBandId;
  readonly accordionListAriaLabel: string;
  readonly expandActionLabel: string;
  readonly collapseActionLabel: string;
  readonly bands: readonly [
    CustomSoftwareBandData,
    AutomationIntegrationBandData,
    PortalsDashboardsBandData,
  ];
}

export const problemSectionData: ProblemSectionData = {
  sectionId: 'problema',
  heading: 'Tu operación creció más rápido que tus herramientas.',
  lead: 'Alterná entre el escenario habitual de una operación sin integrar y el mismo flujo trabajando sobre una arquitectura construida por GEPI.',
  comparisonToggleAriaLabel:
    'Comparar operación actual frente a operación con GEPI',
  artifactRegionLabel: 'Escenario operativo de 3 módulos',
  modes: [
    {
      id: 'before',
      label: 'Operación actual',
      caption: 'Estado activo: procesos manuales y herramientas aisladas',
      inventoryModule: {
        headerTitle: 'Stock_FINAL_v4_CORREGIDO.xlsx',
        badge: '3 versiones',
        rows: [
          {
            id: 'sku-excel',
            label: 'SKU-4082 (Excel)',
            value: '38 u. · sin validar',
            surface: 'paper',
            valueTone: 'primary',
          },
          {
            id: 'sku-erp',
            label: 'SKU-4082 (ERP)',
            value: '24 u. · Δ -14 u.',
            surface: 'paper',
            valueTone: 'secondary',
          },
          {
            id: 'last-copy',
            label: 'Última copia manual',
            value: 'Hace 19 h',
            surface: 'paper',
            valueTone: 'secondary',
          },
        ],
        footer: 'Conciliación manual al cierre de turno',
      },
      flowModule: {
        headerTitle: 'Grupo WhatsApp · Pedidos y Taller',
        badge: 'Sin traza',
        cards: [
          {
            id: 'msg-1',
            meta: 'Martín · Ayer 16:14',
            body: '“¿Alguien sabe si se aprobó el presupuesto #412?”',
            surface: 'paper',
            monoBody: false,
          },
          {
            id: 'msg-2',
            meta: 'Administración · Hoy 09:40',
            body: '“Lo busco en el mail, no me figura cargado.”',
            surface: 'paper',
            monoBody: false,
          },
        ],
        footer: 'Demora promedio por aprobación: 36–48 h',
      },
      telemetryModule: {
        headerTitle: 'Reporte mensual · Cierre T+72h',
        badge: 'Estimado',
        topMetricLabel: 'Margen por proyecto',
        topMetricValue: 'Estimado',
        barScale: 0.32,
        bottomMetricLabel: 'Retraso de información',
        bottomMetricValue: '72 horas',
        footer: 'Datos ilustrativos · Sin trazabilidad por orden',
      },
    },
    {
      id: 'after',
      label: 'Con GEPI',
      caption:
        'Estado activo: operación integrada, trazable y sincronizada en tiempo real',
      inventoryModule: {
        headerTitle: 'gepi-core // inventario unificado',
        badge: '0 conflictos',
        rows: [
          {
            id: 'sku-single',
            label: 'SKU-4082 · Fuente única',
            value: '24 u. · Sync en vivo',
            emphasized: true,
            surface: 'paper',
            valueTone: 'accent',
          },
          {
            id: 'reserve-ord',
            label: 'Reserva ORD-412',
            value: '-2 u. descontadas',
            surface: 'white',
            valueTone: 'primary',
          },
          {
            id: 'db-consistency',
            label: 'Consistencia DB',
            value: '100% · Tiempo real',
            surface: 'white',
            valueTone: 'accent',
          },
        ],
        footer: 'Sincronización automática entre depósito y ventas',
      },
      flowModule: {
        headerTitle: 'Pipeline automático · n8n + FastAPI',
        badge: '200 OK',
        cards: [
          {
            id: 'evt-1',
            meta: 'EVENT order.approved · #412',
            body: 'Factura #412 emitida · 138ms',
            emphasized: true,
            surface: 'paper',
            monoBody: true,
          },
          {
            id: 'evt-2',
            meta: 'NOTIF cliente · WhatsApp API',
            body: 'Comprobante enviado con trazabilidad',
            surface: 'white',
            monoBody: true,
          },
        ],
        footer: 'Aprobación auditada y facturación sin reproceso',
      },
      telemetryModule: {
        headerTitle: 'Telemetría consolidada · En vivo',
        badge: 'LIVE',
        topMetricLabel: 'Margen neto conciliado',
        topMetricValue: '26,4% real',
        barScale: 0.94,
        bottomMetricLabel: 'Trazabilidad por orden',
        bottomMetricValue: '100% al minuto',
        footer: 'Datos ilustrativos · Visibilidad inmediata para dirección',
      },
    },
  ],
  tableHeaders: {
    symptom: 'Síntoma operativo',
    friction: 'Fricción concreta en el día a día',
    impact: 'Impacto ilustrativo',
  },
  painPointsListAriaLabel: 'Síntomas operativos principales',
  painPoints: [
    {
      id: 'scattered-info',
      symptom: 'Información dispersa en múltiples herramientas',
      friction:
        'Planillas locales, correos y sistemas legacy que no sincronizan obligan a cargar el mismo pedido hasta tres veces.',
      impactMetric: '+11 h/sem en reproceso',
      impactNote: '(referencia ilustrativa)',
    },
    {
      id: 'commercial-bottlenecks',
      symptom: 'Cuellos de botella que frenan la escala comercial',
      friction:
        'Presupuestos y órdenes detenidos esperando validaciones informales elevan el costo administrativo al sumar nuevos clientes.',
      impactMetric: '36–48 h por aprobación',
      impactNote: '(referencia ilustrativa)',
    },
    {
      id: 'no-realtime-visibility',
      symptom: 'Decisiones críticas sin visibilidad en tiempo real',
      friction:
        'Reportes consolidados días después del cierre impiden detectar quiebres de stock y desvíos de margen a tiempo.',
      impactMetric: 'Cierre diferido T+72 h',
      impactNote: '(referencia ilustrativa)',
    },
  ],
};

const INLINE_CTA_FEEDBACK =
  'Acción de demostración: el flujo real de agenda/contacto se integrará con la sección de cierre.';

export const servicesSectionData: ServicesSectionData = {
  sectionId: 'servicios',
  heading: 'Capacidades de ingeniería para sistemas críticos.',
  lead: 'Cada disciplina opera como módulo independiente o integrada en una arquitectura de punta a punta.',
  defaultExpandedId: 'custom-software',
  accordionListAriaLabel: 'Índice editorial de capacidades de GEPI Software',
  expandActionLabel: 'Expandir detalle de servicio',
  collapseActionLabel: 'Colapsar detalle de servicio',
  bands: [
    {
      id: 'custom-software',
      category: 'Plataformas a medida',
      title: 'Software Operativo Centralizado',
      summary:
        'Diseñamos sistemas internos construidos sobre tus flujos reales de taller, depósito, ventas o administración. Sin licencias por usuario que frenen la adopción ni parches sobre planillas.',
      deliverables: [
        'Núcleo operativo unificado con trazabilidad por orden y lote.',
        'Control granular de permisos por rol y registro de auditoría.',
        'Arquitectura modular lista para escalar nuevas sucursales.',
        'Despliegue en nube propia o infraestructura dedicada.',
      ],
      ctaLabel: 'Solicitar diagnóstico de operación',
      ctaFeedback: INLINE_CTA_FEEDBACK,
      widgetKind: 'rbac-matrix',
      widgetData: {
        title: 'Control de acceso (RBAC) · Matriz viva',
        roleTabsAriaLabel: 'Seleccionar rol para revisar permisos',
        allowedBadgeLabel: 'PERMITIDO',
        blockedBadgeLabel: 'BLOQUEADO',
        initialAuditText:
          'Último evento auditado: política de rol verificada · SHA-256 ok',
        roles: [
          { id: 'direccion', label: 'Dirección' },
          { id: 'taller', label: 'Taller' },
          { id: 'admin', label: 'Admin' },
        ],
        permissionsByRole: {
          direccion: [
            {
              id: 'dir-margins',
              label: 'Ver márgenes y cierre consolidado',
              initialEnabled: true,
            },
            {
              id: 'dir-approve',
              label: 'Aprobar presupuestos > USD 5.000',
              initialEnabled: true,
            },
            {
              id: 'dir-export',
              label: 'Exportar auditoría completa',
              initialEnabled: true,
            },
            {
              id: 'dir-stock',
              label: 'Modificar stock físico manual',
              initialEnabled: false,
            },
          ],
          taller: [
            {
              id: 'tal-bench',
              label: 'Actualizar estado de orden en banco',
              initialEnabled: true,
            },
            {
              id: 'tal-parts',
              label: 'Imputar repuestos consumidos (SKU)',
              initialEnabled: true,
            },
            {
              id: 'tal-margins',
              label: 'Ver márgenes y costos de compra',
              initialEnabled: false,
            },
            {
              id: 'tal-invoice',
              label: 'Emitir factura fiscal ERP',
              initialEnabled: false,
            },
          ],
          admin: [
            {
              id: 'adm-reconcile',
              label: 'Conciliar pedidos y emitir facturación',
              initialEnabled: true,
            },
            {
              id: 'adm-accounts',
              label: 'Gestionar cuentas corrientes B2B',
              initialEnabled: true,
            },
            {
              id: 'adm-credit',
              label: 'Aprobar notas de crédito',
              initialEnabled: true,
            },
            {
              id: 'adm-audit',
              label: 'Alterar historial de auditoría',
              initialEnabled: false,
            },
          ],
        },
      },
    },
    {
      id: 'automation-integration',
      category: 'Automatización e integración',
      title: 'Conexión de Sistemas y Procesos',
      summary:
        'Conectamos tu ERP, facturación electrónica, CRM y canales de atención con APIs propias y flujos automatizados que garantizan consistencia y reintentos controlados.',
      deliverables: [
        'Sincronización bidireccional entre catálogo, stock y facturación.',
        'Orquestación supervisada con n8n, colas de eventos y FastAPI.',
        'Alertas inmediatas ante rechazos, desvíos o caídas de terceros.',
        'Logs estructurados para depurar cada transacción en segundos.',
      ],
      ctaLabel: 'Explorar integraciones posibles',
      ctaFeedback: INLINE_CTA_FEEDBACK,
      widgetKind: 'webhook-inspector',
      widgetData: {
        method: 'POST',
        endpointPath: '/api/v1/webhooks/erp-sync',
        triggerLabel: 'Probar webhook',
        initialStatusText: '● 200 OK · Respuesta verificada',
        runsLabelPrefix: 'Ejecuciones de prueba:',
        initialRuns: 1,
        baseInvoiceNumber: 18294,
        baseOrderSuffix: 11,
        initialPayload: {
          event: 'order.approved',
          order_id: 'ORD-2026-0412',
          erp_invoice: 'FC-A-0004-00018294',
          stock_delta: { sku: 'SKU-4082', qty: -2 },
          whatsapp_notified: true,
          status: '200 OK',
          latency_ms: 138,
        },
      },
    },
    {
      id: 'portals-dashboards',
      category: 'Datos y portales B2B',
      title: 'Tableros y Portales B2B',
      summary:
        'Transformamos datos operativos dispersos en tableros ejecutivos claros y portales web donde tus clientes consultan pedidos, comprobantes y entregas sin llamar por teléfono.',
      deliverables: [
        'KPIs financieros y de cumplimiento actualizados al minuto.',
        'Portal B2B de autogestión para clientes, distribuidores o cuentas.',
        'Exportación limpia y filtros veloces sobre miles de registros.',
        'Rendimiento web verificado en escritorio y móvil.',
      ],
      ctaLabel: 'Ver alcance de implementación',
      ctaFeedback: INLINE_CTA_FEEDBACK,
      widgetKind: 'client-portal',
      widgetData: {
        title: 'Portal de clientes B2B · Vista de cuenta',
        filterAriaLabel: 'Filtrar órdenes por estado',
        tableAriaLabel: 'Órdenes del portal de clientes B2B',
        referenceNote: 'Datos ilustrativos',
        emptyStateMessage: 'No hay órdenes para el filtro seleccionado.',
        resetFilterLabel: 'Mostrar todos',
        headers: ['Orden', 'Cuenta', 'Importe', 'Estado'],
        filters: [
          { id: 'all', label: 'Todos' },
          { id: 'en-curso', label: 'En curso' },
          { id: 'facturado', label: 'Facturado' },
        ],
        orders: [
          {
            id: 'ORD-412',
            account: 'Transporte del Sur SRL',
            amount: 4250,
            status: 'en-curso',
            label: 'En curso',
          },
          {
            id: 'ORD-410',
            account: 'Agropecuaria San Luis',
            amount: 3890,
            status: 'facturado',
            label: 'Facturado',
          },
          {
            id: 'ORD-408',
            account: 'Logística Villa Mercedes',
            amount: 2180,
            status: 'en-curso',
            label: 'En curso',
          },
          {
            id: 'ORD-405',
            account: 'Metalúrgica Cuyo SA',
            amount: 4500,
            status: 'facturado',
            label: 'Facturado',
          },
        ],
      },
    },
  ],
};
