<!-- Slide 5: the mock app's sample incident, from the first alert to the checked fix. The left timeline lists every
     step; the right shows the real screen for the current one (crops of the product's dashboard captures). One click per step. -->
<script setup lang="ts">
import { computed } from "vue";
import { useSlideContext } from "@slidev/client";

type Region = [number, number, number, number];
const { $clicks } = useSlideContext();
const steps: { title: string; text: string; shot?: { name: string; region: Region; alt: string } }[] = [
  { title: "One incident", text: "Six OOM kills and the alarms around them become one incident on Deployment web.", shot: { name: "incident", region: [150, 100, 1210, 90], alt: "The incident header: Out of memory, web, diagnosed" } },
  { title: "The cause, in one line", text: "Its 64Mi memory limit is too small for what it loads at start-up.", shot: { name: "incident", region: [180, 222, 836, 135], alt: "The AI diagnosis headline" } },
  { title: "The evidence", text: "Read from the pod status and the previous container's logs: an 80MB dataset. 92% confidence.", shot: { name: "incident", region: [180, 410, 836, 150], alt: "Why it happens, with the evidence" } },
  { title: "The exact change", text: "Raise the memory limit from 64Mi to 192Mi. High risk, so it waits for a person.", shot: { name: "incident", region: [180, 572, 836, 328], alt: "The one click fix and its diff" } },
  { title: "A person approves", text: "Approving re-checks the cluster and your policy first. Edit it and the approval resets.", shot: { name: "approval", region: [543, 232, 802, 418], alt: "The approval card with Approve, Edit and Reject" } },
  { title: "Saved, applied, checked", text: "The old spec is saved, the change applied, and the agent waits until it has taken." },
];
const at = computed(() => Math.min($clicks.value, steps.length - 1));
const log = [
  ["incident.opened", "Deployment/web · prod"],
  ["incident.diagnosed", "OOMKilled · 92% · 3 credits"],
  ["proposal.created", "limits.memory 64Mi → 192Mi"],
  ["proposal.approved", "by an admin"],
  ["task.created", "signed, sent to the agent"],
  ["incident.fix_applied", "snapshot saved first"],
  ["incident.fix_verified", "rollout complete"],
];
</script>

<template>
  <div class="grid grid-cols-[minmax(0,4fr)_minmax(0,7fr)] gap-10 items-start">
    <ol class="walk m-0">
      <li v-for="(s, i) in steps" :key="s.title" :data-state="i < at ? 'past' : i === at ? 'now' : 'next'">
        <span class="title-md block">{{ s.title }}</span>
        <span class="detail body-sm text-on-surface-secondary">{{ s.text }}</span>
      </li>
    </ol>
    <figure class="m-0 overflow-hidden rounded-[var(--radius-xl)] border border-border-strong bg-surface shot">
      <div class="flex items-center gap-4 px-4 py-2 border-b border-border-subtle bg-surface-elevated">
        <span class="flex gap-2"><i class="light" /><i class="light" /><i class="light" /></span>
        <span class="body-sm font-medium text-on-surface-secondary">{{ steps[at].title }}</span>
        <span class="ml-auto label-xs text-on-surface-muted">Sample data</span>
      </div>
      <div class="stage">
        <template v-for="(s, i) in steps" :key="i">
          <div class="frame" :class="{ shown: i === at }">
            <ShotCrop v-if="s.shot" :name="s.shot.name" :region="s.shot.region" :alt="s.shot.alt" :width="660" />
            <div v-else class="p-6">
              <div class="label-xs text-on-surface-muted mb-3">Audit log</div>
              <div v-for="([event, detail], j) in log" :key="event" class="logline">
                <span class="text-on-surface-muted">{{ String(j + 1).padStart(2, "0") }}</span>
                <span :class="j >= 5 ? 'ok' : ''">{{ event }}</span>
                <span class="text-on-surface-secondary">{{ detail }}</span>
              </div>
            </div>
          </div>
        </template>
      </div>
    </figure>
  </div>
</template>

<style scoped>
.walk {
  counter-reset: none;
}
.walk > li {
  padding: 8px 0 8px 20px !important;
  border-top: none !important;
  border-bottom: none !important;
  border-left: 2px solid var(--color-border-subtle);
  transition:
    opacity var(--duration-slow) var(--easing-standard),
    border-color var(--duration-slow) var(--easing-standard);
}
.walk > li::before {
  display: none;
}
.walk > li[data-state="now"] {
  border-left-color: var(--color-interactive);
}
.detail {
  display: block;
  max-height: 0;
  overflow: hidden;
  transition: max-height var(--duration-slow) var(--easing-standard);
}
[data-state="now"] > .detail {
  max-height: 72px;
  margin-top: 4px;
}
.walk > li[data-state="next"] {
  opacity: 0.4;
}
.walk > li[data-state="past"] {
  opacity: 0.7;
}
.shot {
  box-shadow: 0 0 96px color-mix(in srgb, var(--palette-copper-400) 14%, transparent);
}
.light {
  width: 12px;
  height: 12px;
  border-radius: 9999px;
  background: var(--color-border-strong);
}
.stage {
  display: grid;
  min-height: 340px;
  align-items: center;
}
.frame {
  grid-area: 1 / 1;
  opacity: 0;
  transition: opacity var(--duration-slow) var(--easing-standard);
}
.frame.shown {
  opacity: 1;
}
.logline {
  display: grid;
  grid-template-columns: 28px 200px minmax(0, 1fr);
  gap: 12px;
  font: 400 14px/30px var(--font-mono);
  border-bottom: 1px solid var(--color-border-subtle);
}
.ok {
  color: var(--color-success);
}
</style>
