<!-- A fact we do not have yet. Loud on purpose, so it is never presented by mistake. Never invent the number. -->
<template>
  <span class="todo"><b>TODO</b> <slot /></span>
</template>

<style scoped>
.todo {
  display: inline-block;
  vertical-align: middle;
  font: 400 14px/22px var(--font-body);
  letter-spacing: 0;
  text-transform: none;
  color: var(--color-on-warning-container);
  background: var(--color-warning-container);
  border: 1px dashed var(--color-warning);
  border-radius: var(--radius-xs);
  padding: 0 8px;
}
.todo b {
  font-weight: 600;
  letter-spacing: 1px;
  font-size: 12px;
}
</style>
