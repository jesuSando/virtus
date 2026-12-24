# VIRTUS

<p align="center">
  <strong>Ideas become projects. Projects become progress.</strong>
  <br />
  Un gestor personal de ideas y proyectos con priorización dinámica.
  <br /><br />
  <img src="https://img.shields.io/badge/Next.js-16-black?logo=next.js" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Prisma-2D3748?logo=prisma&logoColor=white" />
  <img src="https://img.shields.io/badge/Status-In%20Development-orange" />
</p>

---

## Sobre el proyecto

Virtus nace de una idea sencilla: tener muchas ideas no significa saber en qué trabajar.

Es una aplicación web diseñada para organizar ideas, gestionar proyectos y ayudarte a decidir qué merece tu atención en cada momento.

En lugar de utilizar una lista convencional de tareas, Virtus implementa un sistema de **priorización dinámica y configurable**, que evalúa cada elemento según distintos criterios y adapta su posición en el tablero.

Su objetivo no es mantenerte ocupado, sino ayudarte a invertir tu tiempo y energía en lo que realmente importa.

## Interfaz

<p align="center">
  <img src="./public/login.png" width="85%" alt="Pantalla de inicio de Virtus" />
  <br />
  <em>Una experiencia de acceso coherente con el resto de la aplicación.</em>
</p>

<p align="center">
  <img src="./public/workspace.png" width="100%" alt="Tablero principal de Virtus" />
  <br />
  <em>Tablero principal con priorización dinámica y organización Bento.</em>
</p>

<table>
  <tr>
    <td width="50%" align="center">
      <img src="./public/stats.png" width="100%" alt="Estadísticas" />
      <strong>Estadísticas</strong>
      <br />
      <sub>Seguimiento de actividad, progreso y productividad.</sub>
    </td>
    <td width="50%" align="center">
      <img src="./public/settings.png" width="100%" alt="Configuración" />
      <strong>Personalización</strong>
      <br />
      <sub>Configuración de criterios, pesos y apariencia.</sub>
    </td>
  </tr>
</table>

---

## Funcionalidades principales

### Organización y gestión

- **Tablero Bento:** distribución visual de elementos según su prioridad.
- **Vista de lista:** alternativa compacta e intercambiable.
- **Drag and drop:** reorganización manual con posibilidad de recuperar el orden automático.
- **Ideas y proyectos:** captura rápida y conversión de ideas en proyectos.
- **Subtareas:** seguimiento del progreso mediante indicadores visuales.
- **Categorías y etiquetas:** organización con colores personalizados y filtros.

### Priorización dinámica

Cada elemento recibe una puntuación calculada a partir de seis criterios:

| Criterio | Propósito |
|---|---|
| Importancia | Relevancia del elemento. |
| Interés | Motivación personal. |
| Dificultad | Esfuerzo requerido. |
| Valor esperado | Beneficio potencial. |
| Urgencia | Necesidad de atención inmediata. |
| Antigüedad | Tiempo transcurrido desde su creación. |

Los pesos son configurables individualmente, permitiendo adaptar el algoritmo a las preferencias de cada usuario.

También incorpora una sugerencia según el tiempo disponible: permite indicar cuántos minutos tienes y destacar los elementos que se ajustan a ese intervalo.

### Seguimiento y estadísticas

- Elementos completados y olvidados.
- Detección de ideas sin actividad durante más de 30 días.
- Historial de cambios por elemento.
- Tasa de completado y tiempo promedio hasta completar.
- Seguimiento de ideas convertidas en proyectos.
- Actividad de los últimos 30 días.
- Gráficos de creación y finalización de las últimas ocho semanas.

---

## Arquitectura y decisiones técnicas

El proyecto utiliza las capacidades modernas de Next.js para separar la obtención de datos, la interacción y las mutaciones.

Algunas decisiones relevantes:

- **Server Components:** obtención de datos directamente desde el servidor.
- **Streaming y Suspense:** carga progresiva de las distintas secciones.
- **React Cache:** deduplicación de consultas compartidas entre componentes.
- **Server Actions:** mutaciones con validación en el servidor.
- **Auth.js:** autenticación y gestión de sesiones.
- **Proxy de Next.js:** protección de rutas privadas.

Una decisión importante fue mantener la lógica de negocio y priorización separada de la interfaz, facilitando su mantenimiento y evolución.

## Stack tecnológico

| Área | Tecnologías |
|---|---|
| Framework | Next.js 16 · App Router |
| Lenguaje | TypeScript |
| Interfaz | React 19 · Tailwind CSS v4 |
| Componentes | shadcn/ui · Base UI |
| Base de datos | Prisma · [Motor utilizado] |
| Autenticación | Auth.js |
| Interacciones | dnd-kit |
| Animaciones | GSAP |
| Iconografía | lucide-react |

---

## Instalación local

### Requisitos

- Node.js 20 o superior.
- Una base de datos compatible con Prisma.

### Configuración

```bash
# Clonar el repositorio
git clone https://github.com/jesuSando/virtus.git

# Entrar al proyecto
cd virtus

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
```

Configura las variables necesarias:

```env
DATABASE_URL="..."
AUTH_SECRET="..."
```

Inicializa la base de datos y ejecuta el proyecto:

```bash
npx prisma migrate dev
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`.
    
---

## Próximas mejoras

- [ ] Sincronización de preferencias de apariencia por usuario.
- [ ] Selector de rango temporal en estadísticas.
- [ ] Exportación de datos.
- [ ] Pruebas end-to-end.

---

## Autor

**Jesús Sandoval**

Desarrollador de software interesado en crear aplicaciones útiles, explorar nuevas tecnologías y construir soluciones con una buena combinación de funcionalidad y diseño.

[Portafolio](https://jesus-sandoval.netlify.app/) · [GitHub](https://github.com/jesuSando) · [LinkedIn](https://www.linkedin.com/in/jes%C3%BAs-orlando-sandoval-mart%C3%ADnez/)

---

<p align="center">
  <sub>VIRTUS · Gestión personal de ideas y proyectos.</sub>
</p>