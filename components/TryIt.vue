<!-- Slide 13: the install session (the same session as the product page) and the 30 day pilot
    . Click 1: the session plays. Click 2: the 30 days fill in. -->
<script setup lang="ts">
import { useSlideContext } from "@slidev/client";

const { $clicks } = useSlideContext();
const lines = [
  { tag: "agent", text: "connected · outbound only · no ports opened", ok: true },
  { tag: "mode", text: "read only by default", ok: false },
  { tag: "ready", text: "your cluster is in the dashboard", ok: true },
];
const marks = [
  { day: "Day 1", title: "Install", text: "Free plan, no card and no call. One Helm command." },
  { day: "Days 1 to 30", title: "Watch only", text: "It explains every incident. It cannot change anything." },
  { day: "Day 30", title: "The numbers, then your call", text: "For each incident: how long it took to explain, and what your team did. Keep it, or uninstall with one command." },
];
</script>

<template>
  <div class="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-10 items-start">
    <figure class="term m-0">
      <figcaption class="flex items-center gap-3 px-4 py-2 border-b border-border-subtle">
        <span class="flex gap-2"><i class="light" /><i class="light" /><i class="light" /></span>
        <span class="body-sm text-on-surface-secondary">kubewatcher — prod</span>
        <span class="ml-auto badge">Read only</span>
      </figcaption>
      <div class="p-4 mono">
        <div><span class="text-on-surface-muted">$</span> helm install kubewatcher-agent … -n kubewatcher-system</div>
        <div v-for="(l, i) in lines" :key="l.tag" class="build mt-2" :class="{ off: $clicks < 1 }" :style="{ transitionDelay: `${(i + 1) * 560}ms` }">
          <span class="tag" :class="{ ok: l.ok }">{{ l.tag }}</span> {{ l.text }}
        </div>
      </div>
    </figure>
    <div class="days">
      <div class="bar"><i :class="{ on: $clicks >= 2 }" /></div>
      <div v-for="(m, i) in marks" :key="m.day" class="mark build" :class="{ off: $clicks < 2 && i > 0 }" :style="{ transitionDelay: `${i * 300}ms` }">
        <span class="label-xs text-on-surface-muted">{{ m.day }}</span>
        <span class="title-md block mt-1">{{ m.title }}</span>
        <span class="body-sm text-on-surface-secondary block">{{ m.text }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.term {
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  overflow: hidden;
}
.light {
  width: 10px;
  height: 10px;
  border-radius: 9999px;
  background: var(--color-border-strong);
}
.badge {
  font: 500 11px/16px var(--font-body);
  letter-spacing: 1px;
  text-transform: uppercase;
  color: var(--color-on-surface-secondary);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-xs);
  padding: 1px 6px;
}
.tag {
  display: inline-block;
  min-width: 56px;
  color: var(--color-on-surface-muted);
}
.tag.ok {
  color: var(--color-success);
}
.days {
  position: relative;
  padding-left: 28px;
}
.bar {
  position: absolute;
  left: 4px;
  top: 6px;
  bottom: 6px;
  width: 2px;
  background: var(--color-border-subtle);
}
.bar i {
  position: absolute;
  inset: 0;
  background: var(--color-interactive);
  transform: scaleY(0.12);
  transform-origin: top;
  transition: transform 1200ms var(--easing-draw);
}
.bar i.on {
  transform: scaleY(1);
}
.mark {
  position: relative;
  padding-bottom: 22px;
}
.mark::before {
  content: "";
  position: absolute;
  left: -29px;
  top: 3px;
  width: 10px;
  height: 10px;
  border-radius: 9999px;
  background: var(--color-surface);
  border: 2px solid var(--color-interactive);
}
</style>
