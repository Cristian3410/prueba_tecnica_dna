# Respuestas sobre Git

1. **¿Cuál es la diferencia entre `git merge` y `git rebase`?**
   - `git merge` une dos ramas creando un "commit de merge" que mantiene el historial completo de ambas. 
   - `git rebase` toma los commits de tu rama actual y los mueve encima de la base de otra rama, creando un historial lineal y limpio, pero reescribiendo la historia.

2. **¿Cómo resolverías un conflicto de merge?**
   - Identificaría los archivos en conflicto (`git status`).
   - Editaría manualmente los archivos para elegir los cambios correctos entre los marcadores `<<<<`, `====` y `>>>>`.
   - Haría `git add` del archivo resuelto.
   - Finalmente, terminaría el proceso con `git commit`.

3. **¿Qué estrategia de ramas usarías para un ERP de 21 módulos?**
   - Usaría *Gitflow* o *Feature Branching*: Una rama `main` estable, una `develop` para integración y ramas temporales `feature/nombre-modulo` para el desarrollo de cada uno de los 21 módulos del ERP, asegurando pruebas aisladas.