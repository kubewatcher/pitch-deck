<!-- Appendix A1: how KubeWatcher is built (README "The big picture"). The dashed zone is everything the AI can reach:
     only the warden, which hands it read only tools. -->
<template>
  <div class="arch">
    <div class="col">
      <div class="zone">
        <span class="label-xs text-on-surface-muted">Your cluster</span>
        <div class="node"><i class="i-lucide-box" /><span><b>Agent</b><small>read only by default · no inbound ports</small></span></div>
      </div>
    </div>
    <div class="wire"><span class="caption-xs">outbound mutual TLS · port 7443</span></div>
    <div class="col gap-3">
      <span class="label-xs text-on-surface-muted">KubeWatcher</span>
      <div class="node"><i class="i-lucide-door-open" /><span><b>Gateway</b><small>checks the agent's certificate</small></span></div>
      <div class="node"><i class="i-lucide-server" /><span><b>API, controller, Postgres and storage</b><small>incidents, policy, approvals, signed tasks, evidence, snapshots, audit log</small></span></div>
      <div class="ai">
        <span class="label-xs text-on-surface-muted">What the AI can reach</span>
        <div class="grid grid-cols-2 gap-2">
          <div class="node"><i class="i-lucide-sparkles" /><span><b>AI worker</b><small>no database, storage or keys</small></span></div>
          <div class="node"><i class="i-lucide-shield" /><span><b>Warden</b><small>the only door; read only tools</small></span></div>
        </div>
      </div>
    </div>
    <div class="wire"><span class="caption-xs">through our LLM gateway</span></div>
    <div class="col">
      <div class="zone">
        <span class="label-xs text-on-surface-muted">Model provider</span>
        <div class="node"><i class="i-lucide-cloud" /><span><b>Gemini on Google Vertex AI</b><small>global route: evidence may be processed outside India</small></span></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.arch {
  display: grid;
  grid-template-columns: 250px 110px minmax(0, 1fr) 110px 250px;
  align-items: center;
}
.col {
  display: flex;
  flex-direction: column;
}
.zone {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px;
  border: 1.5px solid var(--color-border-strong);
  border-radius: var(--radius-lg);
}
.ai {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  border: 1.5px dashed var(--color-interactive);
  border-radius: var(--radius-lg);
}
.node {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  padding: 9px 12px;
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
}
.node > i {
  flex: none;
  margin-top: 3px;
  color: var(--color-on-surface-muted);
}
.node b {
  display: block;
  font: 600 14px/20px var(--font-body);
}
.node small {
  display: block;
  font: 400 12px/16px var(--font-body);
  color: var(--color-on-surface-secondary);
}
.wire {
  position: relative;
  height: 120px;
  text-align: center;
  color: var(--color-on-surface-muted);
}
.wire::before {
  content: "";
  position: absolute;
  left: 8px;
  right: 8px;
  top: 50%;
  border-top: 1.5px solid var(--color-interactive);
}
.wire::after {
  content: "";
  position: absolute;
  right: 8px;
  top: calc(50% - 4px);
  border: 4.5px solid transparent;
  border-left: 7px solid var(--color-interactive);
  transform: translateX(7px);
}
.wire span {
  position: absolute;
  bottom: calc(50% + 8px);
  left: 4px;
  right: 4px;
}
</style>
