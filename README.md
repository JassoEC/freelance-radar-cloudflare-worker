# Freelance Radar Worker

Sistema **serverless** para recibir oportunidades freelance evaluadas
por un agente de IA y enviarlas como **notificaciones a Telegram**.

Este proyecto forma parte de un pipeline de automatización que permite
**detectar, evaluar y filtrar oportunidades freelance relevantes** de
forma automática.

El objetivo es reducir el ruido de plataformas freelance y recibir
**solo oportunidades con alta probabilidad de encajar con el perfil
técnico**.

------------------------------------------------------------------------

# Arquitectura

El sistema está diseñado como un **pipeline basado en eventos**.

Claude Agent (browser search)\
↓\
evaluación + scoring\
↓\
JSON estructurado\
↓\
POST webhook\
↓\
Cloudflare Worker\
↓\
Telegram notification

------------------------------------------------------------------------

# Componentes del sistema

## Claude Agent

Responsable de:

-   Buscar oportunidades freelance
-   Analizar descripciones de proyectos
-   Evaluar compatibilidad con el perfil técnico
-   Asignar un score objetivo
-   Filtrar proyectos relevantes
-   Generar un JSON estructurado
-   Enviar el resultado al webhook

------------------------------------------------------------------------

## Cloudflare Worker

Responsable de:

-   Recibir el webhook
-   Validar el payload
-   Convertir el JSON en un mensaje legible
-   Enviar la notificación a Telegram

------------------------------------------------------------------------

## Telegram Bot

Canal de notificación personal utilizado para revisar oportunidades
detectadas por el radar.

Permite evaluar rápidamente cada oportunidad desde el teléfono o
escritorio.

------------------------------------------------------------------------

# Webhook Endpoint

El Worker expone el siguiente endpoint:

POST\
https://freelance-radar.ecajasso.workers.dev

Este endpoint recibe el JSON generado por el agente.

------------------------------------------------------------------------

# Formato esperado del payload

El Worker espera recibir un JSON con el siguiente formato:

{ "source": "freelance-radar", "timestamp": "YYYY-MM-DD",
"opportunities": \[ { "title": "Desarrollador React/Node.js para SaaS",
"platform": "Workana", "budget": "100-250 USD", "country": "Colombia",
"score": 9, "classification": "HIGH", "reason": "Node.js backend +
SaaS + admin dashboard", "url": "https://workana.com/project/123" } \] }

------------------------------------------------------------------------

# Campos del JSON

source\
Origen del radar.

timestamp\
Fecha de ejecución.

title\
Título del proyecto.

platform\
Plataforma donde fue encontrado.

budget\
Presupuesto indicado.

country\
País del cliente.

score\
Puntuación de relevancia.

classification\
HIGH / MEDIUM / LOW.

reason\
Explicación breve del score.

url\
Enlace a la publicación.

------------------------------------------------------------------------

# Formato del mensaje enviado a Telegram

El Worker convierte el JSON en un mensaje legible.

Ejemplo:

🚀 Freelance Radar

Score: 9\
React / Node SaaS Platform

Budget: \$100--250\
Platform: Workana\
Country: Colombia

Reason:\
Node.js backend + SaaS + admin dashboard

https://workana.com/project/123

Cuando hay múltiples oportunidades se incluyen dentro del mismo mensaje.

------------------------------------------------------------------------

# Variables de entorno

El Worker utiliza dos secrets:

TELEGRAM_TOKEN\
CHAT_ID

Configuración:

wrangler secret put TELEGRAM_TOKEN\
wrangler secret put CHAT_ID

------------------------------------------------------------------------

# Prompt utilizado por el agente

OBJETIVO

Actuar como analista de oportunidades freelance para proyectos de
desarrollo de software.

Buscar oportunidades recientes (últimas 24 horas) en:

Workana\
LinkedIn\
GitHub Jobs

El objetivo es identificar proyectos con alta compatibilidad con el
perfil técnico definido.

------------------------------------------------------------------------

# Perfil técnico

Ingeniero de software Full Stack orientado a producto.

Stack principal:

Node.js\
TypeScript\
React\
Next.js\
NestJS\
Supabase\
React Native\
Expo\
PHP

Experiencia relevante:

APIs REST\
paneles administrativos\
dashboards\
MVPs\
SaaS\
integraciones con APIs\
integraciones de pagos\
automatización\
aplicaciones web modernas\
aplicaciones móviles multiplataforma\
herramientas internas de negocio

Certificación:

AWS Certified Cloud Practitioner

------------------------------------------------------------------------

# Tipo de proyectos objetivo

Priorizar proyectos como:

desarrollo de MVPs\
SaaS\
paneles administrativos\
dashboards\
backend APIs\
integraciones con servicios externos\
automatización\
herramientas internas\
aplicaciones móviles React Native\
apps multiplataforma con Expo

Proyectos menos prioritarios:

landing pages simples\
WordPress\
marketing / SEO\
proyectos mal definidos

------------------------------------------------------------------------

# Modelo de scoring

Los proyectos se evalúan con un score entre 0 y 10.

STACK MATCH

+3 Node.js / TypeScript / React / Next.js\
+3 React Native / Expo\
+2 Supabase / backend serverless\
+2 Backend APIs\
+2 panel administrativo / dashboard

TIPO DE PROYECTO

+2 MVP\
+2 SaaS\
+2 integraciones APIs / pagos / automatización\
+1 sistemas internos de negocio\
+2 aplicaciones móviles multiplataforma

PENALIZACIONES

-3 WordPress / marketing SEO\
-2 presupuesto bajo o poco claro\
-1 descripción vaga

------------------------------------------------------------------------

# Clasificación

8--10 → HIGH\
6--7 → MEDIUM\
0--5 → LOW

------------------------------------------------------------------------

# Filtro final

Solo incluir proyectos con:

score \>= 7

Reglas adicionales:

máximo 5 oportunidades\
ordenar por score descendente

------------------------------------------------------------------------

# Flujo operativo

1.  El agente ejecuta búsquedas en las plataformas configuradas.
2.  Cada proyecto se evalúa usando el modelo de scoring.
3.  Se filtran los proyectos con score \>= 7.
4.  Se genera el JSON estructurado.
5.  El agente envía el JSON al webhook.
6.  El Worker transforma el JSON en mensaje.
7.  El bot envía la alerta a Telegram.

------------------------------------------------------------------------

# Objetivo del sistema

Este sistema funciona como un **Freelance Opportunity Radar** que
permite:

Reducir ruido en plataformas freelance\
Detectar oportunidades relevantes rápidamente\
Automatizar la búsqueda diaria\
Concentrar la evaluación en pocos proyectos prometedores

------------------------------------------------------------------------

# Futuras mejoras

deduplicación de proyectos\
historial en KV o D1\
ranking de clientes\
modelo de probabilidad de contratación\
resumen diario consolidado\
dashboard de oportunidades
