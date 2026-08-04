# Issue 022 — Tarefa some do filtro depois de editar

**Aberta por:** Operações
**Severidade relatada:** alta

Quando a gente edita as etiquetas de uma tarefa, ela some do filtro. A tarefa continua existindo, dá para achar pela lista completa, mas o filtro por etiqueta não acha mais ela pela etiqueta nova.

Acontece toda vez. Reproduzimos aqui três vezes seguidas.

Passo a passo:

1. Criar uma tarefa com a etiqueta `inventario`.
2. Editar a tarefa e trocar a etiqueta para `patrimonio`.
3. Filtrar por `patrimonio`: a tarefa não aparece.
4. Filtrar por `inventario`: a tarefa aparece, mesmo não tendo mais essa etiqueta.

Isso está atrapalhando o time de patrimônio, que reetiquetou umas 40 tarefas semana passada e agora não encontra nenhuma.
