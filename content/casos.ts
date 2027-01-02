export type CasoDiagrama = {
  nodos: { id: string; label: string; sub?: string; capa: number; acento?: boolean }[];
  conexiones: { de: string; a: string; dato?: string }[];
};

export type Caso = {
  slug: string;
  codigo: string;
  titulo: string;
  cliente: string;
  resumen: string;
  contexto: string[];
  restriccion: string;
  arquitectura: string[];
  resultado: string[];
  stack: string[];
  diagrama: CasoDiagrama;
  /** Solo para los casos que se pueden visitar. Un caso verificable vale
   *  mucho mas que uno que solo se cuenta: el lector comprueba en vez de creer. */
  enVivo?: { url: string; etiqueta: string };
  app?: { url: string; etiqueta: string };
};

export const CASOS: Caso[] = [
  {
    slug: 'tesoreria-que-se-armaba-a-mano',
    codigo: 'E-01',
    titulo: 'La tesorería que se armaba a mano',
    cliente: 'Distribuidora ferretera del Eje Cafetero',
    resumen: 'El pago a proveedores se calculaba manualmente cruzando el ERP, correos y archivos sueltos. Hoy un sistema arma los lotes en minutos y la decisión sigue siendo humana.',
    contexto: [
      'Una distribuidora ferretera con múltiples sedes pagaba a decenas de proveedores cada semana. El proceso: exportar del ERP, cruzar con correos de proveedores, calcular descuentos por pronto pago y retenciones, armar el archivo del banco. Horas de trabajo experto, cada semana, con el riesgo de que un error se convirtiera en plata perdida o en una relación comercial dañada.',
    ],
    restriccion: 'Prohibido tocar el ERP. El sistema contable de la empresa no se podía modificar ni intervenir: cualquier solución tenía que construirse alrededor, sin riesgo para la operación.',
    arquitectura: [
      'Extracción periódica del ERP sin intervenirlo, hacia una base de datos intermedia que se convirtió en la fuente de verdad de cuentas por pagar.',
      'Lista blanca de proveedores: solo aparece lo que el administrador registra explícitamente, con detección de proveedores nuevos para registrarlos en un clic.',
      'Escritorio de pagos: facturas agrupadas por proveedor, lotes consolidados, exportador en el formato exacto que exige el banco y notificación automática a cada proveedor pagado.',
    ],
    resultado: [
      'El armado de un lote de pagos pasó de horas de trabajo manual a minutos.',
      'La decisión de qué pagar sigue siendo humana, con criterio de flujo de caja: el sistema eliminó el cálculo, no el criterio.',
      'Cada pago queda trazado desde la factura de origen hasta la notificación al proveedor.',
    ],
    stack: ['Python', 'PostgreSQL', 'Next.js', 'SendGrid', 'exportadores bancarios'],
    diagrama: {
      nodos: [
        { id: 'erp', label: 'ERP contable', sub: 'no se toca', capa: 0 },
        { id: 'ext', label: 'Extracción periódica', capa: 1 },
        { id: 'db', label: 'Base intermedia', sub: 'fuente de verdad', capa: 2, acento: true },
        { id: 'desk', label: 'Escritorio de pagos', capa: 3 },
        { id: 'banco', label: 'Archivo del banco', capa: 4 },
        { id: 'prov', label: 'Aviso a proveedores', capa: 4 },
      ],
      conexiones: [
        { de: 'erp', a: 'ext', dato: 'cuentas por pagar' },
        { de: 'ext', a: 'db' },
        { de: 'db', a: 'desk', dato: 'facturas filtradas' },
        { de: 'desk', a: 'banco', dato: 'lote consolidado' },
        { de: 'desk', a: 'prov', dato: 'notificación' },
      ],
    },
  },
  {
    slug: 'recaudo-digital-sin-friccion',
    codigo: 'E-02',
    titulo: 'Recaudo digital sin fricción',
    cliente: 'Distribuidora ferretera del Eje Cafetero',
    resumen: 'Dos portales de pago sobre pasarela, servidos por una misma base de código y ruteados por dominio, cada uno con su marco legal exacto.',
    contexto: [
      'La empresa necesitaba recibir pagos en línea en dos contextos distintos: cobros empresariales abiertos y aportes a un proyecto específico. Dos públicos, dos lenguajes, dos marcos legales — y un solo equipo para mantenerlo todo.',
    ],
    restriccion: 'Cada portal respondía a un marco legal distinto, y el lenguaje público tenía que reflejarlo con exactitud: una palabra mal usada podía tener consecuencias tributarias. La redacción final pasó por revisión contable.',
    arquitectura: [
      'Un solo servicio web sirviendo dos portales, ruteados por dominio mediante middleware: una base de código, dos experiencias completas.',
      'Integración con la pasarela de pagos resolviendo las exigencias no documentadas de su API — el tipo de detalle que consume días si no se ha hecho antes.',
      'Persistencia de cada transacción con panel administrativo: listado, filtros y exportación para conciliación contable.',
    ],
    resultado: [
      'Cobro en línea operativo con trazabilidad completa de cada transacción.',
      'Una sola base de código que mantener: la mitad del costo de mantenimiento de por vida.',
      'Lenguaje legal exacto en cada portal, validado por el equipo contable.',
    ],
    stack: ['Next.js 15', 'PostgreSQL', 'pasarela de pagos', 'middleware por dominio', 'Coolify'],
    diagrama: {
      nodos: [
        { id: 'c1', label: 'Cliente empresarial', capa: 0 },
        { id: 'c2', label: 'Aportante del proyecto', capa: 0 },
        { id: 'mw', label: 'Middleware por dominio', capa: 1, acento: true },
        { id: 'app', label: 'Un solo servicio web', capa: 2 },
        { id: 'pas', label: 'Pasarela de pagos', capa: 3 },
        { id: 'db', label: 'PostgreSQL + panel admin', capa: 3 },
      ],
      conexiones: [
        { de: 'c1', a: 'mw', dato: 'dominio A' },
        { de: 'c2', a: 'mw', dato: 'dominio B' },
        { de: 'mw', a: 'app' },
        { de: 'app', a: 'pas', dato: 'sesión de pago' },
        { de: 'app', a: 'db', dato: 'transacción' },
      ],
    },
  },
  {
    slug: 'bigotes-y-paticas',
    enVivo: { url: 'https://bigotesypaticas.com', etiqueta: 'bigotesypaticas.com' },
    app: { url: 'https://apps.apple.com/co/app/bigotes-y-paticas-mascotas/id6853914988', etiqueta: 'Bigotes y Paticas en el App Store' },
    codigo: 'E-03',
    titulo: 'Bigotes y Paticas: retail completo',
    cliente: 'Bigotes y Paticas · Dosquebradas — empresa propia',
    resumen: 'E-commerce, portal de fidelización instalable, catálogo sincronizado y programa de puntos, sobre un monorepo con tienda, administración y API.',
    contexto: [
      'Bigotes y Paticas es mi tienda de mascotas en Dosquebradas. Es el caso donde no tengo que pedirte que me creas: puedes ver el resultado funcionando en vivo, porque el cliente soy yo y las consecuencias de cada decisión técnica las pago yo.',
      'La necesidad: competir en digital con las cadenas grandes sin el presupuesto de una cadena grande. Vender en línea, fidelizar con puntos y referidos, agendar servicios y administrar todo desde un solo panel.',
    ],
    restriccion: 'Presupuesto y equipo de una pyme real: cada componente tenía que pagarse solo. Nada de arquitectura de startup financiada — ingeniería de negocio que factura.',
    arquitectura: [
      'Monorepo con tres aplicaciones — tienda, administración y API — compartiendo un solo modelo de datos en PostgreSQL con contextos separados para CRM, catálogo y ventas.',
      'Portal de fidelización como aplicación web instalable (PWA): puntos por compra, referidos con recompensa en dos etapas, mascotas, citas e historial. Desde enero de 2027 también es una app de iPhone publicada en el App Store.',
      'Catálogo sincronizado automáticamente con Meta (467 productos) y SEO técnico completo: más de 1.000 URLs indexables, datos estructurados válidos y sitemap vivo.',
    ],
    resultado: [
      '434 clientes y 1.456 pedidos gestionados por el sistema.',
      'Programa de puntos y referidos operando solo: registra, acumula y premia sin intervención manual.',
      'Cierre de caja diario sistematizado y agendamiento de servicios en línea.',
    ],
    stack: ['Next.js 14', 'FastAPI', 'PostgreSQL', 'Turborepo', 'PWA', 'Meta Commerce', 'Coolify'],
    diagrama: {
      nodos: [
        { id: 'cli', label: 'Clientes', capa: 0 },
        { id: 'store', label: 'Tienda en línea', capa: 1 },
        { id: 'portal', label: 'Portal de fidelización', sub: 'PWA instalable', capa: 1, acento: true },
        { id: 'api', label: 'API central', capa: 2 },
        { id: 'db', label: 'PostgreSQL', sub: 'CRM · catálogo · ventas', capa: 3 },
        { id: 'meta', label: 'Catálogo Meta', sub: '467 productos', capa: 3 },
        { id: 'admin', label: 'Panel administrativo', capa: 2 },
      ],
      conexiones: [
        { de: 'cli', a: 'store' },
        { de: 'cli', a: 'portal', dato: 'puntos · citas' },
        { de: 'store', a: 'api' },
        { de: 'portal', a: 'api' },
        { de: 'api', a: 'db' },
        { de: 'db', a: 'meta', dato: 'sincronización' },
        { de: 'admin', a: 'db' },
      ],
    },
  },
  {
    slug: 'motores-de-decision-en-tiempo-real',
    codigo: 'E-04',
    titulo: 'Motores de decisión en tiempo real',
    cliente: 'Sistemas propios en operación continua',
    resumen: 'Sistemas que consumen flujos continuos de datos, evalúan reglas y modelos de IA, y ejecutan o vetan decisiones en milisegundos, con registro auditable de cada una.',
    contexto: [
      'Opero sistemas que procesan flujos de datos de mercado en vivo, las 24 horas: cada segundo llegan datos nuevos, y el sistema debe decidir —actuar, esperar o vetar— en milisegundos, sin supervisión humana continua.',
      'Este es el entorno de ingeniería más exigente en el que he trabajado: la latencia importa, las caídas cuestan dinero real y cada decisión tiene que poder explicarse después.',
    ],
    restriccion: 'Cero margen para el error silencioso: una decisión equivocada cuesta dinero propio en minutos. El sistema tenía que ser capaz de frenarse solo antes que equivocarse rápido.',
    arquitectura: [
      'Ingesta continua por websockets con reconexión automática y estados seguros ante cualquier caída.',
      'Evaluación por capas: reglas duras primero —los límites que nada puede saltarse—, modelos de IA después, con poder de veto sobre las acciones pero nunca sobre los límites.',
      'Bitácora total: cada decisión registra sus datos de entrada, su evaluación y su motivo. Cualquier comportamiento se puede reconstruir y auditar después.',
    ],
    resultado: [
      'Operación autónoma continua con supervisión por excepción: el sistema avisa cuando algo se sale de rango, no al revés.',
      'Un estándar de ingeniería —latencia, tolerancia a fallos, auditoría— que aplico a todo lo demás que construyo.',
      'La disciplina empírica como método: ninguna hipótesis sobrevive sin verificarse contra datos reales.',
    ],
    stack: ['Python', 'websockets', 'PostgreSQL', 'modelos de IA como capa de veto', 'Docker'],
    diagrama: {
      nodos: [
        { id: 'feed', label: 'Flujo de datos en vivo', sub: '24/7', capa: 0 },
        { id: 'rules', label: 'Reglas duras', sub: 'límites inviolables', capa: 1 },
        { id: 'ai', label: 'Modelos de IA', sub: 'pueden vetar', capa: 1, acento: true },
        { id: 'exec', label: 'Ejecución', capa: 2 },
        { id: 'log', label: 'Bitácora auditable', capa: 3 },
        { id: 'alert', label: 'Alertas', capa: 3 },
      ],
      conexiones: [
        { de: 'feed', a: 'rules', dato: 'cada tick' },
        { de: 'feed', a: 'ai' },
        { de: 'rules', a: 'exec', dato: 'permitir / frenar' },
        { de: 'ai', a: 'exec', dato: 'veto' },
        { de: 'exec', a: 'log', dato: 'decisión + motivo' },
        { de: 'exec', a: 'alert', dato: 'anomalías' },
      ],
    },
  },
  {
    slug: 'agente-que-toma-pedidos',
    codigo: 'E-05',
    titulo: 'El agente que toma pedidos',
    cliente: 'Plataforma interna de pedidos conversacionales',
    resumen: 'Agente conversacional que atiende pedidos, valida contra una base propia y alimenta un CRM con segmentación por valor — sin tocar jamás el sistema transaccional en vivo.',
    contexto: [
      'Diseñé y construí una plataforma donde un agente de IA toma pedidos conversando: entiende lo que el cliente quiere, valida productos y cantidades, y deja el pedido listo, alimentando de paso un CRM con segmentación por recencia, frecuencia y valor.',
    ],
    restriccion: 'El agente jamás puede bloquear ni saturar el sistema transaccional del negocio. Una conversación de IA no puede tumbar la facturación: el aislamiento era la condición número uno del diseño.',
    arquitectura: [
      'El agente conversa únicamente contra una base de datos propia, sincronizada periódicamente — nunca consulta el sistema del negocio en medio de una conversación.',
      'Doble modelo por costo: un modelo liviano clasifica la intención de cada mensaje; el modelo potente solo entra cuando el razonamiento lo exige. La cuenta de IA baja a una fracción.',
      'Salida por cola con claves de idempotencia: los pedidos viajan al sistema del negocio de forma asíncrona y sin posibilidad de duplicarse.',
    ],
    resultado: [
      'Pedidos conversacionales sin riesgo operativo para el negocio: el transaccional ni se entera de que la IA existe.',
      'CRM con segmentación RFM alimentado automáticamente por cada conversación.',
      'Patrón de arquitectura reutilizable: es el mismo aislamiento que aplico en cada agente que construyo.',
    ],
    stack: ['LangGraph', 'doble modelo LLM', 'PostgreSQL', 'patrón outbox', 'idempotencia', 'TypeScript'],
    diagrama: {
      nodos: [
        { id: 'cli', label: 'Cliente conversando', capa: 0 },
        { id: 'intent', label: 'Clasificador liviano', sub: 'intención', capa: 1 },
        { id: 'llm', label: 'Modelo potente', sub: 'solo si hace falta', capa: 1, acento: true },
        { id: 'db', label: 'Base propia sincronizada', capa: 2 },
        { id: 'queue', label: 'Cola de salida', sub: 'idempotente', capa: 3 },
        { id: 'crm', label: 'CRM · segmentación RFM', capa: 3 },
        { id: 'core', label: 'Sistema del negocio', sub: 'aislado y a salvo', capa: 4 },
      ],
      conexiones: [
        { de: 'cli', a: 'intent' },
        { de: 'intent', a: 'llm', dato: 'casos complejos' },
        { de: 'llm', a: 'db', dato: 'validación' },
        { de: 'intent', a: 'db' },
        { de: 'db', a: 'queue', dato: 'pedido listo' },
        { de: 'db', a: 'crm' },
        { de: 'queue', a: 'core', dato: 'asíncrono' },
      ],
    },
  },
  {
    slug: 'coreprop-conjuntos-residenciales',
    enVivo: { url: 'https://coreprop.datovatenexuspro.com', etiqueta: 'coreprop.datovatenexuspro.com' },
    codigo: 'E-06',
    titulo: 'CoreProp: la copropiedad en un solo canal',
    cliente: 'CoreProp · producto propio, por suscripción',
    resumen: 'Una app inteligente que hace sola la parte manual de administrar conjuntos, edificios y unidades residenciales, califica cada día cómo va la copropiedad y conecta a todos en un solo canal.',
    contexto: [
      'CoreProp nació resolviendo la administración de un conjunto residencial del Eje Cafetero: la cartera vivía en un programa, la portería en un cuaderno, los avisos en grupos de WhatsApp y cada informe para el consejo se armaba a mano.',
      'Lo que funcionó ahí se convirtió en producto. Hoy un administrador se registra con su correo, entra gratis treinta días, carga su copropiedad con una plantilla de Excel y crea a su equipo, sin que yo intervenga. Puedes recorrerlo en vivo: hay una demostración con datos de ejemplo que no pide registro.',
    ],
    restriccion: 'Lo usan personas muy distintas en un mismo día: una contadora en su computador, un vigilante con un celular sencillo en la portería y cientos de residentes que nunca van a leer un manual. Cada uno tiene que ver solo lo suyo y entenderlo sin capacitación.',
    arquitectura: [
      'Una sola aplicación multiconjunto sobre PostgreSQL: cada conjunto tiene sus módulos encendidos o apagados y una matriz de permisos por rol que la administración ajusta.',
      'Aplicación web instalable con notificaciones al celular: el aviso del paquete, la respuesta a una solicitud o el comunicado llegan aunque la app esté cerrada, en Android y en iPhone.',
      'El Pulso: cada día el sistema cruza recaudo, cartera, solicitudes, portería, presupuesto y participación, y entrega una calificación de 0 a 100 con sus razones, la proyección de recaudo del mes y lo que conviene hacer. Impreso, es el informe para el consejo.',
      'Prueba gratis de 30 días y luego suscripción con cobro en línea: el sistema recuerda el vencimiento y pausa el acceso si no se renueva, sin borrar nada.',
      'Entrada y salida por Excel: unidades, propietarios, cartera, pagos, presupuesto y cronograma de vigilancia se cargan con plantillas, y todo se puede descargar.',
      'Lo que exige acceso a cuentas del conjunto, como leer su correo o sus informes contables, queda por fuera del plan y se construye a la medida.',
    ],
    resultado: [
      'En producción, con un conjunto residencial del Eje Cafetero operando sobre él todos los días.',
      'Alta de un conjunto nuevo sin intervención: registro, pago, carga de datos y creación del equipo los hace el propio administrador.',
      'Soporte dentro del producto: tiquetes en un hilo y sesiones por videollamada agendadas sobre mi calendario.',
      'Precio público por tamaño de la copropiedad, desde $59.000 cada 30 días tras la prueba gratis, sin contrato de permanencia.',
    ],
    stack: ['Next.js 16', 'React 19', 'PostgreSQL', 'PWA + Web Push', 'Bold', 'Google Calendar API', 'Coolify'],
    diagrama: {
      nodos: [
        { id: 'adm', label: 'Administración y contadora', capa: 0 },
        { id: 'eq', label: 'Portería, aseo y zonas', capa: 0 },
        { id: 'res', label: 'Residentes y consejo', capa: 0 },
        { id: 'app', label: 'CoreProp', sub: 'app instalable · permisos por rol', capa: 1, acento: true },
        { id: 'db', label: 'PostgreSQL', sub: 'un espacio por conjunto', capa: 2 },
        { id: 'push', label: 'Avisos al celular', capa: 2 },
        { id: 'pago', label: 'Suscripción', sub: 'cobro en línea · 30 días', capa: 2 },
        { id: 'xls', label: 'Plantillas de Excel', sub: 'carga y descarga', capa: 3 },
      ],
      conexiones: [
        { de: 'adm', a: 'app', dato: 'cartera · presupuesto' },
        { de: 'eq', a: 'app', dato: 'paquetes · rondas' },
        { de: 'res', a: 'app', dato: 'cuenta · solicitudes' },
        { de: 'app', a: 'db' },
        { de: 'app', a: 'push' },
        { de: 'app', a: 'pago' },
        { de: 'db', a: 'xls' },
      ],
    },
  },
];

export function getCaso(slug: string): Caso | undefined {
  return CASOS.find((c) => c.slug === slug);
}

/** Cuántos expedientes hay, en letras. Sale de la lista: nunca se escribe a mano. */
export const CUANTOS_CASOS = ['cero', 'un', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce'][CASOS.length] ?? String(CASOS.length);
