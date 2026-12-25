<!-- Slide 8: who decides, where it may act, and the record (docs/product/organizations-and-auth.md, the watch scope in
     docs/agent/agent.md, the audit events). Click 1: the sample incident's audit entries write in. -->
<script setup lang="ts">
import { useSlideContext } from "@slidev/client";

const { $clicks } = useSlideContext();
const roles = [
  ["Owner", "Everything an admin can, plus the safety policy and who the owners are."],
  ["Admin", "Approves or rejects changes, and sets what each cluster watches."],
  ["Viewer", "Reads incidents, evidence and the audit log. Cannot approve."],
];
const log = [
  ["proposal.created", "Change resources · Deployment/web"],
  ["proposal.approved", "192Mi, by an admin"],
  ["approval.invalidated", "reason: proposal edited"],
  ["proposal.edited", "limit set to 256Mi by an admin"],
  ["proposal.approved", "256Mi, by an admin"],
  ["incident.fix_applied", "snapshot saved first"],
  ["incident.fix_verified", "rollout complete"],
];
</script>

<template>
  <div class="grid grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-10">
    <div>
      <div v-for="[role, what] in roles" :key="role" class="flex gap-4 py-3 border-b border-border-subtle">
        <span class="chip">{{ role }}</span>
        <span class="body-md text-on-surface-secondary">{{ what }}</span>
      </div>
      <div class="panel p-4 mt-6">
        <div class="label-xs text-on-surface-muted">Watch scope · prod-eu</div>
        <div class="flex flex-wrap gap-2 mt-3">
          <span class="ns on">prod</span><span class="ns on">payments</span><span class="ns">staging</span><span class="ns">kube-system</span>
        </div>
        <p class="body-sm text-on-surface-secondary mt-3 mb-0">It sees only these namespaces, and a change can only land inside them.</p>
      </div>
    </div>
    <div class="panel p-5">
      <div class="flex justify-between"><span class="label-xs text-on-surface-muted">Audit log · append only</span><span class="label-xs text-on-surface-muted">Sample</span></div>
      <div v-for="([event, detail], i) in log" :key="i" class="build logline" :class="{ off: $clicks < 1 }" :style="{ transitionDelay: `${i * 280}ms` }">
        <span :class="event === 'approval.invalidated' ? 'warn' : event.startsWith('incident.fix') ? 'ok' : ''">{{ event }}</span>
        <span class="text-on-surface-secondary">{{ detail }}</span>
      </div>
      <p class="body-sm text-on-surface-secondary mt-4 mb-0">Edit a fix and its approval is cleared: what was approved is exactly what ran.</p>
    </div>
  </div>
</template>

<style scoped>
.chip {
  flex: none;
  width: 76px;
  font: 500 12px/24px var(--font-body);
  letter-spacing: 1px;
  text-transform: uppercase;
  text-align: center;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-xs);
  height: 26px;
}
.ns {
  font: 400 13px/18px var(--font-mono);
  padding: 4px 10px;
  border-radius: 9999px;
  border: 1px solid var(--color-border-subtle);
  color: var(--color-on-surface-muted);
}
.ns.on {
  border-color: var(--color-interactive);
  color: var(--color-interactive);
  background: var(--color-selected-surface);
}
.logline {
  display: grid;
  grid-template-columns: 200px minmax(0, 1fr);
  gap: 12px;
  font: 400 14px/22px var(--font-mono);
  padding: 9px 0;
  border-bottom: 1px solid var(--color-border-subtle);
}
.ok {
  color: var(--color-success);
}
.warn {
  color: var(--color-warning);
}
</style>
