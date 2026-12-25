<!-- Investor slide 7: the insight. Teams let AI climb from reading to fixing only as fast as they can trust it; each
     rung lists the controls that make it safe (docs/security, docs/agent/agent.md#modes). Rung 3 is the market's
     direction, drawn dashed: we do not claim it. -->
<script setup lang="ts">
import { useSlideContext } from "@slidev/client";

const { $clicks } = useSlideContext();
const rungs = [
  {
    title: "It reads and explains",
    tag: "Default",
    controls: ["The AI holds no keys", "Every read is a signed task the agent checks", "One outbound connection, no ports"],
  },
  {
    title: "It proposes; a person approves the exact change",
    tag: "Your switch",
    controls: ["Typed, bounded actions only", "Approval tied to the change; edit it and approval resets", "Snapshot first, then verify"],
  },
  {
    title: "It fixes routine failures on its own",
    tag: "Where the market heads",
    controls: [],
  },
];
</script>

<template>
  <div class="flex flex-col-reverse gap-3">
    <div
      v-for="(r, i) in rungs"
      :key="r.title"
      class="build rung"
      :class="{ off: $clicks < i, next: i === 2, ours: i < 2 }"
      :style="{ marginLeft: `${i * 64}px` }"
    >
      <div class="flex items-center gap-3 min-w-[420px]">
        <span class="step">{{ i + 1 }}</span>
        <span class="title-md">{{ r.title }}</span>
      </div>
      <span class="label-xs tag">{{ r.tag }}</span>
      <div v-if="r.controls.length" class="flex flex-wrap justify-end gap-2 ml-auto max-w-[620px]">
        <span v-for="c in r.controls" :key="c" class="ctl body-sm">{{ c }}</span>
      </div>
      <span v-else class="ml-auto body-sm text-on-surface-muted">Earned with the record of rungs 1 and 2.</span>
    </div>
  </div>
</template>

<style scoped>
.rung {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border-subtle);
  background: var(--color-surface);
}
.rung.ours {
  border-color: var(--color-interactive);
}
.rung.next {
  border-style: dashed;
  border-color: var(--color-border-strong);
  background: transparent;
  color: var(--color-on-surface-secondary);
}
.step {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  flex: none;
  border-radius: 9999px;
  border: 1.5px solid currentColor;
  font: 600 14px/1 var(--font-body);
}
.ours .step {
  color: var(--color-interactive);
}
.tag {
  color: var(--color-on-surface-muted);
  white-space: nowrap;
}
.ctl {
  padding: 2px 10px;
  border-radius: 9999px;
  background: var(--color-selected-surface);
  color: var(--color-on-surface);
}
</style>
