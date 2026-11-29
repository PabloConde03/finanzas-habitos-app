# Chuleta de Git — proyecto Finanzas & Hábitos

Comandos usados en este repositorio, agrupados por tarea. Cada entrada indica el paso de la auditoría donde se practicó.

## Configuración e inicio

| Comando | Para qué |
|---------|----------|
| `git init -b main` | Crea el repositorio con la rama `main` (Paso 0.2) |
| `git config user.name "..."` / `user.email "..."` | Identidad del autor de los commits (Paso 0.3) |
| `git remote add origin <url>` | Conecta con GitHub (Paso 0.5) |
| `git push -u origin main` | Sube la rama y enlaza el seguimiento (`-u`) |
| `git clone <url> <carpeta>` | Copia un repo remoto en otra carpeta (Paso C.1) |

## Ciclo de trabajo

| Comando | Para qué |
|---------|----------|
| `git status` / `git status -sb` | Estado del árbol, con la rama y la diferencia con el remoto |
| `git diff` | Cambios no añadidos al staging |
| `git add <ruta>` | Mete cambios en el staging |
| `git diff --staged` | Cambios que irán en el próximo commit |
| `git restore --staged <ruta>` | Saca un archivo del staging sin tocar su contenido |
| `git commit -m "tipo(ambito): descripción"` | Crea el commit (lo valida el hook `commit-msg`) |
| `git log --oneline --graph --all` | Historial con ramas y fusiones |
| `git reflog` | Historial de movimientos de `HEAD`, incluido lo deshecho |

## Ramas

| Comando | Para qué |
|---------|----------|
| `git switch -c feature/<nombre> develop` | Crea una rama desde `develop` y cambia a ella |
| `git switch <rama>` | Cambia de rama |
| `git merge feature/<nombre>` | Fusiona; si `develop` no avanzó, hace *fast-forward* |
| `git merge --no-ff feature/<nombre>` | Fuerza un commit de fusión (Paso P.3) |
| `git rebase develop` | Reaplica los commits de la rama sobre `develop` (Paso R.5) |

**Conflicto:** Git marca `<<<<<<<`, `=======` y `>>>>>>>` en el archivo. Se edita a mano, se hace `git add` y `git commit` (Paso 2.4).

## Deshacer

| Comando | Qué cambia |
|---------|------------|
| `git reset --soft HEAD~1` | Quita el último commit y deja los cambios en el staging (Paso D.9) |
| `git reset --mixed HEAD~1` | Quita el commit y deja los cambios sin staging (Paso D.9) |
| `git reset --hard origin/develop` | Iguala la rama al remoto y **borra** los cambios locales (Paso R.4) |
| `git restore --source HEAD~1 -- <ruta>` | Restaura un archivo desde otro commit (Paso D.10) |
| `git restore <ruta>` | Descarta cambios del directorio de trabajo |
| `git revert <hash>` | Crea un commit que deshace otro; seguro si ya está subido (Paso R.7) |
| `git cherry-pick <hash>` | Copia un commit a la rama actual (Paso R.8) |
| `git stash` / `git stash pop` | Guarda cambios sin commitear y los recupera (Paso R.3) |
| `git rm --cached <ruta>` | Deja de seguir un archivo sin borrarlo del disco (Paso D.8) |

**Regla:** `reset` cambia el historial; no lo uses sobre commits ya subidos. Para eso, `revert`.

## Remotos y réplica

| Comando | Para qué |
|---------|----------|
| `git remote -v` | Lista remotos y URLs |
| `git fetch origin` | Descarga cambios sin fusionarlos |
| `git pull` | `fetch` + fusión (*fast-forward* si es posible) (Paso G.2) |
| `git push origin <rama>` | Sube una rama |
| `git push origin v1.1.0` | Sube una etiqueta |
| `git ls-remote origin` | Comprueba qué hay en el remoto sin descargar nada |

**Réplica Gitea:** pull mirror desde GitHub. Se actualiza con «Sincronizar ahora» en la configuración del repositorio (Paso G.1).

## Etiquetas (tags)

| Comando | Para qué |
|---------|----------|
| `git tag -a v1.1.0 -m "..."` | Etiqueta anotada (con autor y mensaje) |
| `git tag -n1` | Lista las etiquetas con su mensaje |

## Investigación

| Comando | Para qué |
|---------|----------|
| `git blame <archivo>` | Quién cambió cada línea y en qué commit (Paso R.9) |
| `git show <hash>` | Contenido de un commit |

## Hooks

| Hook | Qué comprueba | Ubicación |
|------|---------------|-----------|
| `pre-commit` | Bloquea `.env` y valida la sintaxis `.js` con `node --check` | `docs/hooks/pre-commit` |
| `commit-msg` | Exige el formato `tipo(ambito): descripción` | `docs/hooks/commit-msg` |

Los hooks no viajan con `git clone`. Para instalarlos en una copia nueva:

```powershell
Copy-Item docs/hooks/pre-commit .git/hooks/pre-commit
```

```powershell
Copy-Item docs/hooks/commit-msg .git/hooks/commit-msg
```
