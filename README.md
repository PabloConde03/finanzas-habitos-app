# Finanzas & Hábitos — Gestor Personal Full-Stack

Aplicación web ligera para registrar ingresos y gastos diarios y seguir hábitos con su racha. Es el proyecto práctico de la **UD1 · Control de versiones** (Despliegue de Aplicaciones Web, MP0614): todo el historial, las ramas, los conflictos y las réplicas de este repositorio se han trabajado sobre este código.

- **Backend:** Node.js + Express (API REST) + SQLite (`better-sqlite3`)
- **Frontend:** HTML5 + Tailwind CSS (vía CDN) + JavaScript vanilla (ES6+)
- **Control de versiones:** Git (consola y VS Code), GitHub (`origin`), Gitea autoalojado (réplica) y hook `pre-commit`

## Puesta en marcha

Desde la carpeta `backend/`:

```powershell
npm install
npm start
```

Después abre <http://localhost:3001> (puerto por defecto; se cambia con la variable `PORT`). El propio Express sirve el frontend de `frontend/`.

`backend/.npmrc` lleva `ignore-scripts=true`: `better-sqlite3` ya trae el binario para Windows, y así `npm install` no intenta compilarlo (fallaría sin Visual Studio C++).

Importar los movimientos de ejemplo del banco (también desde `backend/`):

```powershell
npm run importar -- ../docs/ejemplos/movimientos-ejemplo.csv
```

Las filas repetidas se ignoran, así que el comando se puede lanzar varias veces.

## Estructura del repositorio

```text
finanzas-habitos-app/
├── backend/            API REST (src/) y script de importación CSV (scripts/)
├── frontend/           Interfaz: index.html y js/
├── docs/
│   ├── capturas/       Capturas de la práctica (VS Code, Gitea, SSH, consola)
│   ├── ejemplos/       CSV de ejemplo con datos inventados
│   ├── hooks/          Copias versionadas de los hooks pre-commit y commit-msg
│   └── esquema-bd.sql  Esquema de la base de datos
└── README.md
```

## Modelo de ramas

| Rama | Para qué sirve |
|------|----------------|
| `main` | Versiones entregables. Tag `v1.0.0` anotado sobre `2c72967`. |
| `develop` | Integración de las funcionalidades terminadas. |
| `feature/*` | Trabajo puntual. Sale de `develop` y vuelve a `develop` con un merge. |

Ramas de funcionalidad usadas: `feature/backend-api`, `feature/ui-base`, `feature/ui-finanzas`, `feature/ui-habitos`, `feature/pre-commit-hook`, `feature/importar-csv`, `feature/rediseno-ui`, `feature/deshacer-cambios`, `feature/arranque-limpio` y `feature/lockfile-npm`.

Ramas de documentación: `docs/readme-entrega`, `docs/readme-capturas`, `docs/hook-commit-msg-y-chuleta`, `docs/quitar-hash-huerfano`, `docs/auditoria-repo`, `docs/readme-ramas`, `docs/readme-rebase` y `docs/auditoria-al-dia`, todas fusionadas en `develop` con `--no-ff`.

## Requisitos de la UD1 → evidencia

Cada fila indica el comando usado, el commit que lo demuestra y, cuando existe, la captura. El detalle de cada paso (salida del comando y explicación) está en la auditoría del proyecto.

| # | Requisito | Comando o acción | Commit / paso | Captura |
|---|-----------|------------------|---------------|---------|
| 1 | Repositorio creado y primer commit | `git init -b main`, `git commit` | `93e00d0` | — |
| 2 | `.gitignore` para no subir `node_modules`, `.env` ni la base de datos | Fichero versionado desde el primer commit | `93e00d0` | — |
| 3 | Commits con mensajes claros | Formato `tipo(ámbito): descripción` | p. ej. `66699fc`, `71ca58b` | — |
| 4 | Remoto en GitHub, `push -u` y `pull` | `git remote add origin …`, `git push -u origin main` | Paso 0.5 | — |
| 5 | Clonar en otra carpeta | `git clone` a una carpeta de prueba | Paso C.1 | — |
| 6 | Fusión *fast-forward* | `git merge` sin commit de fusión | `bbc2bdd` en `main` (Paso 1.7), `90afd72` en `main` (Paso 2.1) | — |
| 7 | Fusión con commit (`--no-ff`) | `git merge --no-ff feature/importar-csv` | `870a78c` | — |
| 8 | Fusión con commit por divergencia | `git merge feature/ui-habitos` | `83909a1` | — |
| 9 | Conflicto provocado y resuelto a mano | Merge de `feature/ui-habitos` sobre `frontend/index.html` | `83909a1` (Paso 2.4) | — |
| 10 | Rebase | `git rebase develop` sobre `feature/rediseno-ui` | `53be0d7` (Paso R.5; el original `4f144f5` ya no existe: el rebase lo reescribió) | — |
| 11 | Revertir un commit ya publicado | `git revert 357e819` | `dfb1937` | — |
| 12 | Cherry-pick | `git cherry-pick eece1a0` | `eece1a0` → `10cb5fe` (Paso R.8) | — |
| 13 | Stash | `git stash` antes de un arreglo urgente | Paso R.3 | — |
| 14 | Recuperar el remoto tras un push rechazado | `git fetch` y `git reset --hard origin/develop` | Paso R.4 | — |
| 15 | Autoría de una línea | `git blame` | Paso R.9 | — |
| 16 | Etiqueta anotada | `git tag -a v1.0.0 -m "…"` | `2c72967` (Paso 4.1) | — |
| 17 | Réplica en Gitea (pull mirror) | Migración desde GitHub con «Este repositorio será una réplica» | Paso G.1, sincronización con `6b5d52d` | [01](docs/capturas/01-gitea-migracion-replica.png), [02](docs/capturas/02-gitea-replica-sincronizada.png) |
| 18 | Actualizar la réplica con `git pull` | Fetch + fast-forward `10cb5fe..6b5d52d` | Paso G.2 | — |
| 19 | Conexión por SSH con GitHub | Clave `id_ed25519_github` y `origin` en SSH | Paso S.1 | [05](docs/capturas/05-github-clave-ssh.png) |
| 20 | Conexión por HTTPS | Remoto `gitea` con URL HTTPS | Paso 0.6 | — |
| 21 | Herramienta gráfica instalada y probada | VS Code: Control de código fuente, grafo, merge y sincronización | Bloque V, merge `cbb1efd`, selector de merge (Paso D.14) | [06](docs/capturas/06-vscode-source-control-grafo.png), [11](docs/capturas/11-vscode-selector-merge.png), [12](docs/capturas/12-vscode-grafo-merge.png) |
| 22 | Git Hooks `pre-commit` y `commit-msg` | Copias en `docs/hooks/`, instaladas en `.git/hooks/`; `commit-msg` exige `tipo(ámbito): descripción` | `66aca94` (Paso 3.1), `837e474` (Paso D.11) | [13](docs/capturas/13-consola-hook-rechazo.png) |
| 23 | Commit desde la web de GitHub | *Propose changes* con nueva rama `PabloConde03-patch-1` | Paso D.13 (commit de prueba desde la web, descartado del historial) | [03](docs/capturas/03-github-commit-web.png) |
| 24 | Deshacer con `reset --soft` y `--mixed` | `git reset --soft HEAD~1` y `git reset --mixed HEAD~1` en rama de prueba | Paso D.9 (reflog) | — |
| 25 | Recuperar un archivo con `restore --source` | `git restore --source HEAD~1 -- README.md` | Paso D.10 (reflog) | — |
| 26 | Dejar de seguir un archivo sin borrarlo | `git rm --cached` y entrada en `.gitignore` | `9b97158` (Paso D.8) | — |
| 27 | Historial en consola | `git log --oneline --graph --all` | Pasos D.2 y D.4 | [14](docs/capturas/14-consola-grafo.png) |

## VS Code ↔ consola

Las mismas operaciones, hechas desde la consola y desde VS Code:

| Acción | Consola | VS Code | Captura |
|--------|---------|---------|---------|
| Ver el estado | `git status` | Panel *Control de código fuente* | [06](docs/capturas/06-vscode-source-control-grafo.png) |
| Ver los cambios | `git diff` | Clic en el archivo modificado | [08](docs/capturas/08-vscode-diff.png) |
| Preparar cambios | `git add` y `git diff --staged` | Botón `+` junto al archivo | [09](docs/capturas/09-vscode-staged.png) |
| Confirmar | `git commit -m "…"` | Campo de mensaje y botón *Commit* | [10](docs/capturas/10-vscode-commit.png) |
| Cambiar de rama | `git switch <rama>` | Selector de rama en la barra inferior | [07](docs/capturas/07-vscode-rama-cambiada.png) |
| Ver el grafo | `git log --oneline --graph --all` | Panel *Graph* | [06](docs/capturas/06-vscode-source-control-grafo.png), [12](docs/capturas/12-vscode-grafo-merge.png) |
| Fusionar | `git merge --no-ff <rama>` | Comando *Git: Merge Branch…* | [12](docs/capturas/12-vscode-grafo-merge.png) |
| Sincronizar | `git pull` y `git push` | Botón *Sync Changes* | [10](docs/capturas/10-vscode-commit.png), [12](docs/capturas/12-vscode-grafo-merge.png) |

## Réplica en Gitea y conexiones

- **`origin`** apunta a GitHub por SSH: `git@github.com:PabloConde03/finanzas-habitos-app.git`.
- **`gitea`** es un segundo remoto por HTTPS, `https://gitea.com/PabloConde03/finanzas-habitos-app.git`. Es un repositorio normal de escritura: se usa para hacer `push` directo, y **no** es la réplica de la UD1. gitea.com no permite *pull mirrors* a usuarios, así que el repositorio se creó con una migración normal (ver `docs/AUDITORIA.md`, paso 0.6).
- **Réplica (requisito de la UD1):** Gitea autoalojado en Docker, en `http://localhost:3001`. La app usa por defecto ese mismo puerto, así que, si se levanta este Gitea, la app se arranca en el 3000: `$env:PORT=3000; npm start` (con el 3000 libre). El repositorio se creó con *Migrar desde GitHub* marcando la opción de réplica, de modo que es un *pull mirror*: se actualiza desde GitHub y no admite escritura directa. Por eso es una instancia propia y no el servicio público de gitea.com.

## Git Hooks

Los hooks `pre-commit` y `commit-msg` viven en `docs/hooks/`, versionados, porque los hooks de `.git/hooks/` no viajan con `git clone`. Para instalarlos en una copia nueva del repositorio:

```powershell
Copy-Item docs/hooks/pre-commit .git/hooks/pre-commit
Copy-Item docs/hooks/commit-msg .git/hooks/commit-msg
```

Lo que comprueba antes de cada commit:

1. Bloquea cualquier archivo `.env` del staging (contiene secretos).
2. Valida la sintaxis de cada `.js` del staging con `node --check`.

El fichero `.gitattributes` fuerza finales de línea LF en `docs/hooks/*`, porque Git para Windows ejecuta los hooks con `sh`, que no entiende CRLF.

3. `commit-msg` exige el formato `tipo(ámbito): descripción` (tipos: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`). No valida los mensajes de `Merge`, `Revert` ni `Release`.

## Chuleta de comandos

El fichero [`CHULETA-GIT.md`](CHULETA-GIT.md) agrupa los comandos usados en este proyecto por tarea, con el paso de la auditoría donde se practicaron.

## Notas sobre las capturas

- `03`, `11`, `01`, `02`, `05` y `06` a `12` son capturas de pantalla de la interfaz.
- `13` y `14` son salidas reales de comandos (`git commit` rechazado por `commit-msg` y `git log --graph`) renderizadas como imagen de terminal. No son capturas de la ventana de la terminal.

## Demostración de `git restore --source`

Recuperar `backend/src/app.js` tal como estaba en el commit `758a074`, sin tocar el historial, y volver después a la versión de `HEAD`:

```text
$ git restore --source 758a074 -- backend/src/app.js
$ git status --short
 M backend/src/app.js
$ git diff --stat
 backend/src/app.js | 53 -----------------------------------------------------
 1 file changed, 53 deletions(-)
$ git restore -- backend/src/app.js
$ git status --short
```

La última orden no imprime nada: el fichero vuelve a coincidir con el índice y con `HEAD`. `--source` toma el contenido de un commit concreto, y sin `--source` `git restore` usa el índice.
