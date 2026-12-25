<!-- Investor slide 5: who runs it, and the four pilot measures. A measure with no value
     shows a TODO in its place: never type a number here that was not measured. -->
<script setup lang="ts">
defineProps<{ values?: Record<string, string> }>();
const partners = [
  { name: "Armakine", mark: `${import.meta.env.BASE_URL}marks/armakine.svg`, what: "Runs clusters for clients", line: "“Now the incident already says what failed and why.”" },
  { name: "Elucidiann", mark: `${import.meta.env.BASE_URL}marks/elucidiann.svg`, what: "AI consultancy, builds on Kubernetes", line: "“It tells us what is wrong, shows what it based that on.”" },
];
const measures = [
  { key: "explain", name: "Alert to a clear explanation", unit: "median minutes", how: "first alert → diagnosis written" },
  { key: "right", name: "Diagnoses judged right", unit: "% of incidents", how: "the team marks each one" },
  { key: "used", name: "Suggested fixes used", unit: "% of fixes", how: "approved, or applied by hand" },
  { key: "paying", name: "Paying teams", unit: "count", how: "with at least one cluster" },
];
</script>

<template>
  <div>
    <div class="grid grid-cols-2 gap-6">
      <div v-for="p in partners" :key="p.name" class="panel p-5 flex gap-4 items-start">
        <img :src="p.mark" alt="" class="w-8 h-8 mt-1" />
        <div>
          <div class="title-md">{{ p.name }} <span class="body-sm text-on-surface-muted font-normal">· {{ p.what }}</span></div>
          <p class="body-md text-on-surface-secondary mt-2 mb-0">{{ p.line }}</p>
        </div>
      </div>
    </div>
    <div class="label-xs text-on-surface-muted mt-10 mb-3">What every pilot measures</div>
    <div class="grid grid-cols-4 border-t border-l border-border-subtle">
      <div v-for="m in measures" :key="m.key" class="p-5 border-r border-b border-border-subtle bg-surface flex flex-col gap-2">
        <span class="body-sm text-on-surface-secondary">{{ m.name }}</span>
        <span v-if="values?.[m.key]" class="figure-lg">{{ values[m.key] }}</span>
        <span v-else class="h-[48px] flex items-center"><Todo>{{ m.unit }}</Todo></span>
        <span class="caption-xs text-on-surface-muted">{{ m.how }}</span>
      </div>
    </div>
  </div>
</template>
