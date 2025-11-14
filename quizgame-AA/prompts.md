# Prompt 1:

Usaré spec-kit (https://github.com/github/spec-kit) para crear un juego de quiz. Ayudame a crear un prompt interactivamente para el /speckit.constitution

Contexto:
/speckit.constitution command to create your project's governing principles and development guidelines that will guide all subsequent development.

Resultado:
/speckit.constitution Create principles focused on code quality, testing standards, user experience consistency, and performance requirements

# Resultado 1:

/speckit.constitution Principios de desarrollo: 1) Mobile-first, diseñar primero para móvil, 2) Simplicidad sobre features, evitar sobre-ingeniería, 3) Código limpio y mantenible, priorizar legibilidad, 4) Componentes pequeños y reutilizables, 5) Props simples, evitar prop drilling excesivo, 6) Performance con bundle pequeño y carga rápida, 7) UX consistency con interfaz predecible y clara, 8) Sin dependencias externas innecesarias. Estándares de calidad: componentes funcionales únicamente, naming conventions en camelCase para variables, PascalCase para componentes, kebab-case para archivos, solo utility classes evitando estilos custom innecesarios. Decisiones de arquitectura: completamente client-side, sin persistencia de datos, datos estáticos en el código.

# Prompt 2:

Ahora ayudame a definir el quizgame interactivamente para usarlo en el comando specify

Contexto:
Use the /speckit.specify command to describe what you want to build. Focus on the what and why, not the tech stack.

Resultado:
/speckit.specify Build an application that can help me organize my photos in separate photo albums. Albums are grouped by date and can be re-organized by dragging and dropping on the main page. Albums are never in other nested albums. Within each album, photos are previewed in a tile-like interface.

# Resultado 2:

/speckit.specify Construir un juego de quiz de trivia general para un jugador. El juego consiste en 10 preguntas de opción múltiple (4 opciones cada una) con un temporizador de 15 segundos por pregunta. Si el tiempo expira, la respuesta cuenta como incorrecta y avanza automáticamente a la siguiente pregunta. Debe mostrar feedback visual inmediato al responder (correcto/incorrecto). Incluir pantalla de inicio simple y pantalla de resultados final mostrando el porcentaje de aciertos con botón para reiniciar. El propósito es ofrecer entretenimiento casual rápido (2-3 minutos por sesión), accesible para cualquier persona sin barreras de entrada, con experiencia sin presión pero con desafío por el temporizador, ideal para momentos de pausa. La experiencia debe tener tono divertido y colorido, interfaz limpia sin distracciones, fácil de entender sin instrucciones, y progresión lineal sin complejidades.

# Prompt 3

Ahora hay que generar el plan para crear el quizgame

Contexto:
Use the /speckit.plan command to provide your tech stack and architecture choices.

Resultado:
/speckit.plan command to provide your tech stack and architecture choices.
Ejemplo: /speckit.plan The application uses Vite with minimal number of libraries. Use vanilla HTML, CSS, and JavaScript as much as possible. Images are not uploaded anywhere and metadata is stored in a local SQLite database.

# Resultado 3:

/speckit.plan Tech Stack: React con JavaScript sin TypeScript, Vite como build tool, Tailwind CSS para estilos, shadcn/ui para componentes UI, solo React hooks nativos (useState, useEffect, useRef). Arquitectura: sin backend, sin base de datos, sin APIs externas, sin localStorage ni persistencia, datos de preguntas hardcodeados en archivos JS/JSON, completamente client-side. Estructura de proyecto: src/ con carpetas components/ para componentes reutilizables, components/ui/ para shadcn/ui, pages/ para vistas principales, data/ para archivos con preguntas JSON/JS, utils/ para funciones helper.

# Prompt 4

Luego se ejecutaron los comandos /speckit.tasks y /speckit.implement para crear el juego.
