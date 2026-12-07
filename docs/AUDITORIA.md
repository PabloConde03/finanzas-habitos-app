# Auditoría del proyecto: paso a paso

Registro de los pasos seguidos para construir `finanzas-habitos-app` y su control de versiones con Git. Cada paso indica el comando usado, lo que hizo y el hash del commit resultante, para poder comprobarlo con `git log`.

Convenciones: **Incidencia** = error real que ocurrió · **Trampa** = error habitual que conviene evitar · **Nota** = dato práctico.

---

## 1. Estado actual

| Rama | Apunta a | GitHub (`origin`) | Gitea (`gitea`) |
|---|---|---|---|
| `main` | último merge de `develop` (07/12); se ve con `git log -1 main` | sincronizada | sincronizada |
| `develop` | último merge `--no-ff` de una rama `docs/*` (07/12); `git log -1 develop` | sincronizada | sincronizada |

- **Tags:** `v1.0.0` (anotado, objeto `915f282`, commit `2c72967`) y `v1.1.0` (anotado, objeto `2aff98f`, commit `01827c7`). No se ha creado ningún tag después de `v1.1.0`.
- Las ramas `feature/*` y `docs/*` que se usaron ya están fusionadas en `develop`. Su historia sigue en `develop`, y desde el 05/12 también en `main`.
- La tabla no cita el hash de la punta de `main` ni de `develop`, porque cada actualización de este fichero crea un commit nuevo y lo dejaría desfasado. El último hash comprobado está en la cronología.

---

## 2. Cronología de commits

| Fecha | Commit | Paso | Qué añade o cambia |
|---|---|---|---|
| 27/11 | `93e00d0` | 0.4 | Primer commit: `.gitignore` y `README.md` en `main` |
| 27/11 | `66699fc` | 1.2 | Esquema SQL (`docs/esquema-bd.sql`) |
| 27/11 | `e5406e8` | 1.3 | `package.json` y `package-lock.json` (Express y better-sqlite3) |
| 27/11 | `eca1c59` | 1.4 | `backend/src/db.js`: conexión SQLite que aplica el esquema |
| 27/11 | `758a074` | 1.5 | `app.js`: endpoints GET y POST de transacciones |
| 27/11 | `bbc2bdd` | 1.6 | `app.js`: endpoints de hábitos con cálculo de racha. Entra en `main` por fast-forward (1.7) |
| 27/11 | `90afd72` | 2.1 | Esqueleto de `frontend/index.html` con el hueco común |
| 27/11 | `87c4499` | 2.2 | Bloque de finanzas (`frontend/js/finanzas.js`) |
| 27/11 | `77662f7` | 2.3 | Bloque de hábitos (`frontend/js/habitos.js`) |
| 27/11 | `83909a1` | 2.4 | Merge 3-way de hábitos, con el conflicto de `index.html` resuelto a mano |
| 27/11 | `66aca94` | 3.1 | Copia versionada del hook `pre-commit` en `docs/hooks/` |
| 27/11 | `2c72967` | 3.2 | `.gitattributes` (fin de línea LF en los hooks). Tag `v1.0.0` |
| 27/11 | `a097e37` | P.1 | CSV de ejemplo con datos inventados |
| 27/11 | `f5013f4` | P.1 | `backend/src/csv/normalizar.js` |
| 29/11 | `71ca58b` | P.2 | `npm run importar` (`backend/scripts/importar-csv.js`) |
| 29/11 | `870a78c` | P.3 | Merge `--no-ff` de la feature de CSV en `develop` |
| 29/11 | `f790fe5` | R.4 | Cambio en el README desde la web de GitHub; entra en `develop` tras el `reset --hard` de R.4 |
| 29/11 | `53be0d7` | R.5 | Paleta con nombre, re-aplicada con `rebase` (su original fue `4f144f5`) |
| 29/11 | `357e819` | R.6 | Paleta cálida (subida a `origin`) |
| 29/11 | `dfb1937` | R.7 | `revert` de `357e819` |
| 29/11 | `eece1a0` | R.8 | Meta description en `feature/rediseno-ui` |
| 29/11 | `10cb5fe` | R.8 | Copia de `eece1a0` en `develop` con `cherry-pick` |
| 29/11 | `6b5d52d` | G.2 | Commit de prueba desde la web de GitHub; bajado a local con `git pull` |
| 29/11 | `486ff03` | Bloque V | Logo redondeado con sombra (commit desde VS Code) |
| 29/11 | `cbb1efd` | Bloque V | Merge de `feature/rediseno-ui` en `develop` (dos padres) |
| 29/11 | `e3f0f1b` | D.1 | README completo con evidencias |
| 29/11 | `78ed432` | D.2 | Merge `--no-ff` de `docs/readme-entrega` en `develop` |
| 29/11 | `01827c7` | D.4 | Release `v1.1.0`: merge `--no-ff` de `develop` en `main` |
| 29/11 | `edf2d0d` | D.8 | «docs: añade notas personales por error» (reescrito con `--amend`) |
| 29/11 | `9b97158` | D.8 | `rm --cached` de `docs/notas-personales.txt` |
| 29/11 | `837e474` | D.11 | Hook `commit-msg` y `CHULETA-GIT.md` |
| 29/11 | `d005080` | D.12 | Merge `--no-ff` de `docs/hook-commit-msg-y-chuleta` en `develop` |
| 29/11 | `f0752bc` | D.15 | README con capturas y hooks |
| 29/11 | `229524f` | D.15 | Merge `--no-ff` de `docs/readme-capturas` en `develop` |
| 29/11 | `595ba21` | Limpieza | Quita del README el hash de un commit descartado (`docs/quitar-hash-huerfano`) |
| 29/11 | `05a2d3e` | Limpieza | Merge `--no-ff` de la rama anterior en `develop` |
| 29/11 | `146fff8` | Limpieza | Merge `--no-ff` de `feature/deshacer-cambios` en `develop` |
| 29/11 | `0325364` | Doc. | Auditoría del repositorio en Markdown y HTML (rama `docs/auditoria-repo`) |
| 29/11 | `00e62dc` | Doc. | Sustituye el HTML de la auditoría por un PDF |
| 29/11 | `9d1e72f` | Doc. | Leyenda de la auditoría con etiquetas de texto en lugar de emojis |
| 29/11 | `7c861b1` | Doc. | README: qué remoto es la réplica y cuál es el de escritura |
| 29/11 | `4e7c6ba` | Doc. | Explica por qué el commit inicial no sigue el formato |
| 29/11 | `c828d87` | Doc. | Merge `--no-ff` de `docs/auditoria-repo` en `develop` |
| 29/11 | `939bf37` | Doc. | README: lista las ramas de funcionalidad y de documentación que faltaban |
| 29/11 | `2377ddd` | Doc. | Merge `--no-ff` de `docs/readme-ramas` en `develop` |
| 05/12 | `7a5c033` | E.1 | `.gitignore`: ignora `.vscode/` y los ZIP de entrega |
| 05/12 | `6781399` | E.2 | README: demostración de `git restore --source` con salida real |
| 05/12 | `ad0d0f4` | E.3 | Hooks versionados con bit de ejecución (modo `100644` → `100755`) |
| 05/12 | `74d3068` | E.4 | Merge de `develop` en `main` |
| 07/12 | `b1257c0` | E.5 | `backend/.npmrc` (`ignore-scripts=true`) y puerto por defecto 3001 (`feature/arranque-limpio`) |
| 07/12 | `7aa2783` | E.5 | Merge `--no-ff` de `feature/arranque-limpio` en `develop` |
| 07/12 | `8a05bd3` | E.5 | Merge de `develop` en `main` |
| 07/12 | `d40c9ba` | E.6 | `package-lock.json` estable tras `npm install` (`feature/lockfile-npm`) |
| 07/12 | `202b42d` | E.6 | Merge `--no-ff` de `feature/lockfile-npm` en `develop` |
| 07/12 | `e942d6c` | E.7 | README: el hash previo al rebase ya no existe; ramas nuevas (`docs/readme-rebase`) |
| 07/12 | `158133a` | E.7 | Merge `--no-ff` de `docs/readme-rebase` en `develop` |
| 07/12 | `c9140a6` | E.7 | Merge de `develop` en `main` |
| 07/12 | — | E.8 | Esta actualización de la auditoría (`docs/auditoria-al-dia`), fusionada en `develop` y en `main` |

**Nota:** algunos commits existieron pero ya no están en ninguna rama, por haberse reescrito o descartado: `4f144f5` (original de R.5), `c295c9b` (R.4, descartado con `reset --hard`; solo en el reflog) y `5064021` (commit de prueba desde la web, descartado).

---

## 3. Fase 0: preparación y primer commit

### 0.1 `.gitignore`
Archivo que indica a Git qué **no** debe seguir: `node_modules/`, `.env`, `*.db`, `*.log`. Se crea **antes** del primer commit, porque lo que entra en un commit queda en el historial aunque luego se ignore.

### 0.2 Inicializar el repositorio
```bash
git init -b main
```
Crea `.git/`.

**Incidencia:** se ejecutó sin `-b main` y la rama quedó como `master`. Se corrigió con `git branch -m main`, que no pierde nada porque no había commits.

### 0.3 Identidad local
```bash
git config user.name "PabloConde03"
git config user.email "..."
git config --local --list
```
`git config` sin opciones (o con `--local`) guarda en `.git/config`, solo para este repositorio. `--global` guarda en `~/.gitconfig`, para todos. Si están los dos, **gana la local**. Para ver de dónde sale cada valor: `git config --list --show-origin`.

### 0.4 Primer commit
```bash
git status
git add .gitignore README.md
git diff --staged
git commit -m "se inicializa repositorio con .gitignore y README"
git log --oneline
```
Salida: `93e00d0 (HEAD -> main) se inicializa repositorio con .gitignore y README`.

**Nota sobre el mensaje de `93e00d0`:** el mensaje no sigue el formato `tipo(ámbito): descripción`, porque el hook `commit-msg` se añadió en el paso D.11 (`837e474`), mucho después. Ese commit es el primero del repositorio y está publicado en GitHub y en Gitea, así que reescribir su mensaje obligaría a un `push --force` y a reescribir toda la historia posterior. Se deja como está: el historial publicado no se reescribe para cumplir una norma que aún no existía. Los commits posteriores sí la cumplen.

**Trampa:** si un `.env` ya estaba commiteado, añadirlo al `.gitignore` **no** lo saca del repositorio. Hay que hacer `git rm --cached .env` y commitear, y aun así sigue en los commits antiguos.

### 0.5 Conectar con GitHub
```bash
git remote add origin https://github.com/PabloConde03/finanzas-habitos-app.git
git push -u origin main
git branch -vv
```
- `origin` es un **alias** de la URL. `remote add` solo guarda la dirección, no sube nada.
- `-u` enlaza `main` local con `origin/main`. Después basta con `git push` y `git pull`.
- `origin/main` es una **rama de seguimiento**: la última posición conocida del remoto. No se actualiza sola; hace falta `fetch`.

### 0.6 Réplica en Gitea
gitea.com no permite réplicas (*pull mirror*) para usuarios, así que se usó una migración normal y un **segundo remoto**:
```bash
git remote add gitea https://gitea.com/PabloConde03/finanzas-habitos-app.git
git push gitea main
```
| Mirror | Segundo remoto |
|---|---|
| El servidor se sincroniza solo, cada cierto tiempo | Quien hace `push` decide cuándo |

---

## 4. Fase 1: base de datos y API REST

### 1.1 Rama de trabajo
```bash
git switch -c feature/backend-api
```
Una rama es solo un **puntero** a un commit. Crearla no copia archivos.

### 1.2 Esquema de la base de datos (`66699fc`)
`docs/esquema-bd.sql`:
- Tabla `transacciones`: `id`, `tipo` (ingreso o gasto), `cantidad` (> 0), `categoria`, `descripcion`, `fecha`.
- Tabla `habitos`: `id`, `nombre` (único), `descripcion`, `racha_actual`, `ultima_fecha`, `creado_en`.

Conceptos: `CREATE TABLE IF NOT EXISTS` se puede ejecutar en cada arranque. `CHECK` hace que la base de datos rechace datos inválidos. Las fechas van como `TEXT` en ISO (`2026-11-27`), porque SQLite no tiene tipo fecha.

### 1.3 Proyecto Node (`e5406e8`)
```bash
cd backend
npm install express better-sqlite3
```
| Archivo | ¿Se versiona? | Motivo |
|---|---|---|
| `node_modules/` | No | Pesa mucho y se regenera con `npm install` |
| `package.json` | Sí | Dice qué librerías necesita el proyecto |
| `package-lock.json` | Sí | Fija las versiones exactas |

**Nota:** `"type": "module"` permite `import` y `export`. `npm start` arranca el servidor y `npm run dev` lo reinicia al guardar.

**Nota:** el aviso `LF will be replaced by CRLF` no es un error: Windows usa CRLF y Git guarda LF en el repositorio.

### 1.4 Conexión a SQLite (`eca1c59`)
`backend/src/db.js` abre (o crea) `backend/data/finanzas.db` y ejecuta el esquema. Exporta **una sola conexión** para toda la app. El archivo `.db` no aparece en `git status`, porque el `*.db` del `.gitignore` lo excluye.

### 1.5 Servidor Express y transacciones (`758a074`)
`backend/src/app.js` define las rutas:
- `app.use(express.json())` convierte el cuerpo JSON en `req.body`.
- `GET /api/transacciones` devuelve las filas.
- `POST /api/transacciones` valida, hace `INSERT` y devuelve la fila creada con `201`.

Pruebas con `curl` (servidor en `npm run dev`):
```bash
curl -i -X POST localhost:3001/api/transacciones -H "Content-Type: application/json" -d '{"tipo":"gasto","cantidad":12.5,"categoria":"comida"}'
# HTTP/1.1 201 Created
curl -i -X POST localhost:3001/api/transacciones -H "Content-Type: application/json" -d '{"tipo":"regalo","cantidad":-3}'
# HTTP/1.1 400 Bad Request
curl localhost:3001/api/transacciones
```
- La validación está en JavaScript, en `backend/src/app.js` (línea 31), antes de tocar la base de datos. El `CHECK` de SQLite es una segunda barrera.
- Las consultas usan `?` como parámetros: los valores se envían aparte del SQL, lo que evita la **inyección SQL**.

Códigos usados: `200` OK, `201` creado, `400` datos inválidos, `500` error del servidor.

### 1.6 Endpoints de hábitos (`bbc2bdd`)
| Método y URL | Qué hace | Respuestas |
|---|---|---|
| `GET /api/habitos` | Lista los hábitos | `200` |
| `POST /api/habitos` | Crea un hábito (`nombre` obligatorio) | `201`, `400` sin nombre, `409` nombre repetido |
| `POST /api/habitos/:id/completar` | Marca hecho hoy y actualiza la racha | `200`, `404` no existe, `409` ya hecho hoy |

Lógica de la racha (`backend/src/app.js`, línea 96):
```js
const nuevaRacha = habito.ultima_fecha === ayer ? habito.racha_actual + 1 : 1;
```
Es un operador ternario: si se hizo ayer, la racha suma 1; si no, vuelve a 1. Si ya se hizo hoy, la ruta responde `409`.

Pruebas (todas correctas): crear (`201`), repetir el nombre (`409`), completar (`200`, racha 1), completar otra vez (`409`), hábito inexistente (`404`).

**Trampa:** `npm run dev` falla si se lanza desde la raíz, porque `npm` busca `package.json` en la carpeta actual. Se lanza desde `backend/`.

**Trampa:** las rutas de `git add` son relativas a la carpeta donde estás. Costumbre: comandos Git desde la raíz del repositorio y `npm` desde `backend/`.

### 1.7 Fast-forward a `main`
```bash
git switch main
git merge feature/backend-api
git log --oneline --graph --all
```
La salida dice `Fast-forward`. `main` no tenía commits propios, así que era antepasado directo de la rama. Git solo movió el puntero, sin commit de merge.

**Nota:** `git switch main` quita de la carpeta los archivos que solo existen en la rama (`backend/`, `docs/`). Los archivos ignorados (`node_modules/`, `backend/data/`) no se tocan.

---

## 5. Fase 2: interfaz y conflicto controlado

### Plan
Si `index.html` no existe en `main` y dos ramas lo crean desde cero, el conflicto es `add/add` y sin antepasado común. Para tener un conflicto **3-way** limpio, primero se crea un esqueleto común con un hueco marcado. Cada rama rellena **ese mismo hueco** de forma distinta.

### 2.1 Esqueleto (`90afd72`)
`frontend/index.html` con el hueco `<!-- SECCIONES: aquí irán los bloques de Finanzas y Hábitos -->` dentro de `<section id="contenido">`. Tailwind se carga por CDN. Se fusiona en `main` por fast-forward.

### 2.2 Bloque de finanzas (`87c4499`)
Rama `feature/ui-finanzas` desde `main`. Sustituye el hueco por el bloque de finanzas y añade `frontend/js/finanzas.js`.

**Trampa (orden clave):** no fusionar esta rama todavía. Si se fusionara antes, `ui-habitos` heredaría los cambios y no habría conflicto.

### 2.3 Bloque de hábitos (`77662f7`)
Rama `feature/ui-habitos` desde `main` (que sigue en el esqueleto). Sustituye **la misma línea** del hueco por el bloque de hábitos. Ahora las dos ramas divergen desde `90afd72`.

### 2.4 Merges: fast-forward y conflicto resuelto a mano
```bash
git switch main
git merge feature/ui-finanzas          # Fast-forward
git merge feature/ui-habitos           # CONFLICT (content): frontend/index.html
```
- `habitos.js` se fusiona solo, porque solo existe en una rama.
- `index.html` tiene conflicto: las dos ramas cambiaron las mismas líneas.
- Git marca el conflicto con `<<<<<<< HEAD`, `=======` y `>>>>>>> feature/ui-habitos`.

Resolución: se decide conservar los dos bloques, se borran solo las tres líneas de marcas, y se comprueba:
```bash
grep -n "<<<<<<<\|=======\|>>>>>>>" frontend/index.html   # sin salida = limpio
git add frontend/index.html
git commit --no-edit
```
El commit de merge `83909a1` tiene dos padres (`87c4499` y `77662f7`). Se ve con `git log -1 --format="%p"`.

| | Fast-forward | Merge 3-way |
|---|---|---|
| Cuándo | El destino no ha avanzado | Las dos ramas han divergido |
| Commit nuevo | No | Sí (dos padres) |
| Conflicto posible | No | Sí, si tocan las mismas líneas |

**Nota:** el orden decide: la rama que se fusiona primero entra por fast-forward; la segunda necesita commit de merge y es la que choca.

---

## 6. Fase 3: hooks y entorno gráfico

### 3.1 Hook `pre-commit` (`66aca94`)
Un **hook** es un script que Git ejecuta solo en un momento concreto. `pre-commit` se ejecuta antes de crear cada commit. Si termina con código distinto de 0, el commit se cancela.

Vive en `.git/hooks/pre-commit`. Como `.git/` no se versiona, los hooks **no se comparten** con el repositorio. Por eso se guarda una copia en `docs/hooks/pre-commit`, que cada persona copia a su `.git/hooks/`.

Qué hace el nuestro, sobre los archivos del staging:
1. Bloquea los archivos `.env`, aunque se fuercen con `git add -f`.
2. Ejecuta `node --check` sobre cada `.js`; si hay error de sintaxis, cancela el commit.

Pruebas:
| Prueba | Resultado |
|---|---|
| `.env` añadido con `git add -f` | Cancelado: `ERROR: intentas commitear un archivo .env` |
| JS con error de sintaxis | Cancelado: `SyntaxError` |
| Copia del hook y archivo válido | Commit `66aca94` creado |

Limpieza tras cada prueba: `git restore --staged <archivo>` (saca del staging sin borrar) y `rm <archivo>`.

### 3.2 `.gitattributes` y flujo gráfico (`2c72967`)
Problema: con `core.autocrlf=true`, la copia del hook saldría con CRLF y el script `sh` fallaría. Solución en `.gitattributes`:
```gitattributes
docs/hooks/* text eol=lf
```
Este archivo sí se versiona.

Desde VS Code (panel Source Control y Graph), sin terminal:
| En la interfaz | Equivalente en terminal |
|---|---|
| `+` junto al archivo | `git add` |
| Mensaje y **Commit** | `git commit -m "..."` |
| Clic en la rama de la barra inferior | `git switch <rama>` |
| *Git: Merge...* | `git merge <rama>` |
| *Sync Changes* | `git pull` y `git push` |

Resultado: commit `2c72967`, merge por fast-forward y push a `origin`.

**Incidencia:** `git push gitea main` se quedó "cargando". gitea.com respondía bien; el push pedía credenciales y la ventana del *Credential Manager* estaba oculta.

**Nota:** para escribir en un remoto hacen falta credenciales; para leer un repositorio público no.

---

## 7. Fase 4: tag y empaquetado

### 4.1 Tag `v1.0.0`
```bash
git tag -a v1.0.0 -m "Entrega proyecto UD1"
git show v1.0.0
git push origin v1.0.0
```
- Un tag **anotado** guarda nombre, autor, fecha y mensaje, y es un objeto propio. `git cat-file -t v1.0.0` devuelve `tag`.
- `git push` normal **no** sube tags; hay que subirlos explícitamente.

### 4.2 Zip de entrega
Se excluyen `backend/node_modules/` (se regenera con `npm install`) y `backend/data/` (la base de datos se crea al arrancar). El zip incluye `.git/`, y por tanto el tag y el hook.
```powershell
tar -a -c -f PabloConde.zip --exclude=finanzas-habitos-app/backend/node_modules --exclude=finanzas-habitos-app/backend/data finanzas-habitos-app
```

---

## 8. Post-entrega: Git Flow con `develop`

### Por qué `develop`
`main` sigue igual que la entrega. El trabajo nuevo va a `develop`, y cada `feature/*` sale de `develop` y vuelve a `develop`. Cuando una versión está lista, `develop` se fusiona en `main` y se etiqueta.
```text
main     ──●──────────────────────────●──   (solo versiones: v1.0.0, v1.1.0)
            \ v1.0.0                 / v1.1.0
develop      ●────●───────●─────────●
```
**Trampa:** no nombrar una rama igual que un tag (`v1.1.0`): Git avisa de `refname is ambiguous`.

### P. Importar CSV del banco

**P.1 Normalizador (`a097e37`, `f5013f4`).** `docs/ejemplos/movimientos-ejemplo.csv` tiene datos inventados. `backend/src/csv/normalizar.js` es una función pura: convierte texto en filas sin tocar la base de datos. Gestiona las comillas dentro de los campos, las fechas `27/11/2026` (que pasa a ISO), el importe con signo (negativo = gasto) y la categoría por palabras clave.

**P.2 Script `npm run importar` (`71ca58b`).** `backend/scripts/importar-csv.js` lee el archivo, normaliza las filas e inserta las nuevas. Evita duplicados (misma fecha, tipo, cantidad y descripción) y usa una **transacción**: entran todas o ninguna. Prueba: la primera ejecución inserta 10 filas; la segunda, 0 nuevas y 10 duplicadas.

**P.3 Merge `--no-ff` (`870a78c`).** `develop` no había avanzado, así que un merge normal haría fast-forward. Con `--no-ff` se fuerza un commit de merge para que la feature quede visible en el grafo:
```bash
git switch develop
git merge --no-ff feature/importar-csv
```

### R. Rediseño de la interfaz (`feature/rediseno-ui`)

**R.1 y R.2.** Rama desde `develop`. Los colores se nombran en `tailwind.config` (`lienzo`, `tarjeta`, `acento-suave`), y así cambiar la paleta son tres valores.

**R.3 `git stash`.** Para arreglar algo urgente sin commitear trabajo a medias:
```bash
git stash push -m "rediseno: paleta con nombre (a medias)"
git switch develop
# arreglo, commit y push
git switch feature/rediseno-ui
git stash pop
```
| Comando | Qué hace |
|---|---|
| `git stash push -m "..."` | Guarda los cambios y deja la copia de trabajo limpia |
| `git stash pop` | Aplica la caja y la borra |
| `git stash apply` | Aplica la caja y la conserva |

**R.4 Push rechazado y `reset --hard`.**

Comando usado para resolver el rechazo, cuando el commit local no estaba subido:
```bash
git fetch origin
git reset --hard origin/develop
```

**Incidencia:** el README de `develop` se había editado desde la web de GitHub (`f790fe5`), y en local había otro cambio (`c295c9b`). El push fue rechazado porque aceptarlo borraría `f790fe5` del remoto. Se eligió `reset` porque `c295c9b` no estaba subido. `c295c9b` sigue en el reflog.

**Trampa:** `reset` reescribe la historia. Con commits ya subidos, la opción correcta es `revert`. Nunca usar `push --force` para resolver un rechazo sin entender qué se pierde.

**R.5 `rebase` (`4f144f5` → `53be0d7`).** Re-aplica los commits de la rama encima de `develop`, en línea recta. El commit cambia de hash porque su padre cambió. No hacerlo con commits que otra persona ya tenga.

**R.6 y R.7 (`357e819`, `dfb1937`).** Paleta cálida, subida a `origin`. Como ya estaba subida, se deshizo con `git revert 357e819` (commit nuevo, sin reescribir).

**R.8 `cherry-pick` (`eece1a0` → `10cb5fe`).** Copia un solo commit a otra rama: la meta description, que hacía falta en `develop` sin esperar al resto del rediseño. El hash cambia, igual que con el rebase.

**R.9 `blame`.** `git blame -L 1,25 frontend/index.html` muestra qué commit dejó cada línea como está. Trampa: las líneas de la paleta salen atribuidas al revert (`dfb1937`), no al refactor, porque fue el último commit que las dejó así.

### C.1 Clonar en otra carpeta
```powershell
git clone https://github.com/PabloConde03/finanzas-habitos-app.git clon-prueba
```
El clon trae historial, ramas remotas y tags, pero **no** trae el hook (vive en `.git/hooks/`), ni los remotos añadidos a mano (`gitea`), ni `node_modules/` ni la base de datos.

**Trampa:** un zip descargado de GitHub no trae `.git/`, así que no sirve como clon.

### G.1 Gitea propio con pull mirror
Para cumplir la réplica automática, se levantó Gitea en Docker, en el puerto 3001 (entonces la app usaba el 3000; desde el 07/12 la app usa el 3001 por defecto, así que con este Gitea se arranca con `$env:PORT=3000; npm start`):
```powershell
docker run -d --name gitea -p 3001:3000 -v gitea-data:/data gitea/gitea:latest
```
Se creó una **migración → GitHub** con «Este repositorio será una réplica». Un pull mirror es de solo lectura: los cambios se hacen en GitHub y Gitea los trae. No se hace `push` a Gitea.

Prueba: se hizo un commit desde la web de GitHub (`6b5d52d`), se pulsó «Sincronizar ahora» y se comprobó con `git ls-remote`.

### G.2 `git pull` (`6b5d52d`)
`git pull` es `fetch` más `merge`. Aquí fue fast-forward porque en local no había nada nuevo. Si hubiera commits locales, crearía un commit de merge o un conflicto.

### S.1 SSH con GitHub
| | HTTPS | SSH |
|---|---|---|
| URL | `https://github.com/...` | `git@github.com:...` |
| Credencial | Token personal | Par de claves: pública en GitHub, privada en el equipo |

Se generó una clave `id_ed25519_github` (distinta de la de otro servicio), se añadió la pública a GitHub y se configuró `~/.ssh/config` con `IdentitiesOnly yes`. Después, `origin` pasó a SSH:
```bash
git remote set-url origin git@github.com:PabloConde03/finanzas-habitos-app.git
git fetch origin
```
Resultado: `origin` por SSH y `gitea` por HTTPS, con el mismo repositorio.

### V. Cerrar la rama de rediseño solo con VS Code
Se hicieron fetch, commit, merge y push desde Source Control. El merge `cbb1efd` tiene dos padres porque las ramas habían divergido (la meta description estaba en las dos, pero en distinto commit). No hubo conflicto porque **el mismo cambio** en los dos lados no se considera conflicto: el conflicto aparece cuando la misma zona cambió de forma distinta.

### D. Documentación, release y limpieza

**D.1 README completo (`e3f0f1b`).** Rama `docs/readme-entrega` desde `develop`. El README tiene una tabla de requisitos que enlaza cada uno con su commit y su captura.

**D.2 y D.12 merges `--no-ff` (`78ed432`, `d005080`).** Cada rama de documentación se fusiona en `develop` con commit de merge.

**D.3 Push de `develop`.** El comando se ejecuta dentro de `finanzas-habitos-app/`.

**Incidencia:** el primer intento se hizo desde la raíz del workspace, que no es un repositorio, y dio `fatal: not a git repository`.

**D.4 Release `v1.1.0` (`01827c7`).** `main` recibe `develop` con `--no-ff`, y luego se crea el tag anotado `v1.1.0` y se suben ambos.

**D.5 y D.6 Gitea.** Se sincronizó la réplica desde la interfaz de Gitea.

**Incidencia:** el primer `git push gitea main` falló con `Failed to authenticate user`. El segundo funcionó con las mismas credenciales. El tag se subió en el primer intento.

**D.7 Comandos de deshacer.** Se probaron en un repositorio temporal, fuera del proyecto:
| Comando | Historial | Staging | Directorio de trabajo |
|---|---|---|---|
| `reset --soft HEAD~1` | cambia | conserva | conserva |
| `reset --mixed HEAD~1` | cambia | se limpia | conserva |
| `reset --hard` | cambia | se limpia | se borra |
| `restore --source <commit> -- <archivo>` | no cambia | no cambia | cambia |
| `rm --cached <archivo>` | no cambia | quita el archivo | conserva el archivo |

**D.8 Subir un archivo por error (`edf2d0d`, `9b97158`).**

Comando de corrección:
```bash
git rm --cached docs/notas-personales.txt
```

**Incidencia:** se subió `docs/notas-personales.txt`. Se corrigió con `git rm --cached` y una línea en `.gitignore`.

**Trampa:** `.gitignore` no afecta a archivos ya seguidos ni borra el historial. Si el contenido fuera sensible, habría que reescribir el historial o cambiar la credencial.

**D.9 y D.10.** Pruebas de `reset --soft`, `reset --mixed` y `restore --source` en la misma rama, sobre commits que solo quedan en el reflog.

**D.11 Hook `commit-msg` (`837e474`).** Exige el formato `tipo(ámbito): descripción` y rechaza mensajes como `arreglos varios`. Se instala copiando `docs/hooks/commit-msg` a `.git/hooks/`. Se añadió `CHULETA-GIT.md` con los comandos usados.

**D.13 Commit desde la web de GitHub (`5064021`, descartado).** Se hizo un commit desde la web en una rama nueva.

**Incidencia:** ese commit de prueba no entró en el historial: ninguna rama lo contiene. La fila del README que lo citaba se corrigió en `595ba21`.

**D.14 Selector de merge de VS Code.** Se abrió `Git: Merge Branch` y se canceló sin fusionar.

**D.15 README con capturas (`f0752bc`, `229524f`).** Se añadieron capturas de consola y GitHub, y el hook `commit-msg` al README.

### Limpieza final
- `595ba21`: quita del README el hash de `5064021`. Se fusionó en `develop` con `05a2d3e`.
- `146fff8`: fusiona `feature/deshacer-cambios` en `develop`. Solo añadía la línea de `.gitignore` para `docs/notas-personales.txt`.
- Las ramas ya fusionadas en `develop` no se borraron en local, por precaución: se conservan para practicar en el examen. Sus commits están en `develop` aunque las ramas existan.

### E. Preparación del examen (05/12 y 07/12)

**E.1 a E.3 (`7a5c033`, `6781399`, `ad0d0f4`).** Ajustes antes del examen, hechos en `develop`: `.gitignore` para `.vscode/` y los ZIP, la demostración de `git restore --source` en el README y el bit de ejecución de los hooks en el índice:
```bash
git update-index --chmod=+x docs/hooks/pre-commit docs/hooks/commit-msg
git ls-files -s docs/hooks    # modo 100755
```
En Windows el bit no cambia nada (Git for Windows ejecuta los hooks con `sh`), pero en Linux un hook sin `+x` no se ejecuta.

**E.4 Merge de `develop` en `main` (`74d3068`).** `main` recibe todo lo hecho desde `v1.1.0`.

**E.5 Arranque limpio (`b1257c0`).** Al probar el proyecto en un clon limpio aparecieron dos fallos:

**Incidencia:** `npm install` fallaba con `gyp ERR!`. npm intentaba recompilar `better-sqlite3` con `node-gyp`, y eso exige Visual Studio C++. `better-sqlite3` 13 ya trae el binario para Windows (`prebuilds/win32-x64.node`), así que se añadió `backend/.npmrc`:
```ini
ignore-scripts=true
```
`npm start` y `npm run importar` siguen funcionando: `ignore-scripts` solo evita los scripts de instalación de los paquetes.

**Incidencia:** la app y el Gitea local usaban los dos el puerto 3000. La app pasa a usar por defecto el 3001 (`process.env.PORT || 3001` en `app.js`).

Rama `feature/arranque-limpio` desde `develop`, merge `--no-ff` en `develop` (`7aa2783`) y `develop` en `main` (`8a05bd3`).

**E.6 Lockfile estable (`d40c9ba`).** Tras `npm install`, npm añadía `"hasInstallScript": true` a `package-lock.json` y el fichero quedaba modificado.

**Trampa:** con el lockfile modificado, un `git commit -a` lo habría metido sin querer. Se versionó tal como lo genera npm 11, y después del `npm install` `git status` queda limpio.

**E.7 README y merge final (`e942d6c`, `158133a`, `c9140a6`).** La fila del rebase del README cita `53be0d7` y explica que `4f144f5` ya no existe. Después, `develop` se fusionó en `main`.

**E.8 Auditoría al día (`docs/auditoria-al-dia`).** Actualiza el estado actual y esta cronología. Sigue el mismo modelo: rama `docs/*`, merge `--no-ff` en `develop` y `develop` en `main`.

Comprobación del 07/12, sobre un clon limpio del Gitea local: los 12 casos del examen (rama, merges, conflicto, rebase, cherry-pick, reset, revert, restore, remotos, push, tags, stash y hooks), y después `npm install` y `npm start` (API en `http://localhost:3001`) con `git status` limpio.

---

## 9. Conceptos clave

| Término | Significado |
|---|---|
| **Commit** | Foto de los archivos del staging, identificada por un hash |
| **Staging** | Zona intermedia: lo que entrará en el próximo commit |
| **HEAD** | Dónde está el repositorio ahora (normalmente, la rama actual) |
| **Rama** | Puntero a un commit que avanza con cada commit nuevo |
| **Fast-forward** | Fusión que solo mueve el puntero, sin commit de merge |
| **Merge 3-way** | Fusión que compara el antepasado común y las dos ramas; crea un commit de merge |
| **Conflicto** | Las dos ramas cambiaron las mismas líneas de forma distinta; Git deja marcas `<<<<<<<` `=======` `>>>>>>>` |
| **Reflog** | Registro local de los movimientos de HEAD (`git reflog`) |
| **Remoto** | Copia del repositorio en otro sitio (`origin` = GitHub, `gitea` = Gitea) |
| **Tag anotado** | Etiqueta con objeto propio: autor, fecha y mensaje |
| **Hook** | Script que Git ejecuta en un momento concreto (por ejemplo, antes de un commit) |
| **Inyección SQL** | Ataque que mete SQL en los datos; se evita con parámetros `?` |
