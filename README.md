# Franco Ojeda · Portfolio

**Perfil, proyectos y trayectoria.** Publicado en <https://francode-mza.github.io>.

[![Main](https://github.com/francode-mza/francode-mza.github.io/actions/workflows/main.yml/badge.svg)](https://github.com/francode-mza/francode-mza.github.io/actions/workflows/main.yml)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Bun](https://img.shields.io/badge/Bun-1.3+-000000?logo=bun&logoColor=white)

---

## 🚀 Inicio rápido

Requisitos: **Bun 1.3+**.

```bash
bun install
bun run dev     # http://localhost:5173
```

## 🛠️ Scripts

| Comando                 | Hace                                                   |
| ----------------------- | ------------------------------------------------------ |
| `bun run dev`           | Servidor local con recarga en caliente                 |
| `bun run build`         | Typecheck, build y prerender de cada página en `dist/` |
| `bun run preview`       | Sirve el build                                         |
| `bun run lint`          | ESLint y reglas de dependencias entre capas y features |
| `bun run test`          | Tests                                                  |
| `bun run test:coverage` | Tests con umbral de cobertura al 100%                  |
| `bun run format:write`  | Formatea todo con dprint                               |

## 🚢 Publicación

Cada push a `main` corre la verificación (formato, lint, build y tests) y, si pasa, publica el sitio en GitHub Pages.
Los pull requests corren la misma verificación.

## 📚 Más información

- 🤖 [AGENTS.md](AGENTS.md): arquitectura, convenciones y gate de validación.

## 📄 Licencia

El código está bajo licencia [MIT](LICENSE). El contenido (textos, imágenes y datos personales) es © Franco Ojeda,
todos los derechos reservados.
