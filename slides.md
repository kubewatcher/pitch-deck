---
theme: none
title: KubeWatcher
info: The KubeWatcher customer deck. The words match the product page.
colorSchema: light dark
favicon: /icon.svg
canvasWidth: 1280
aspectRatio: 16/9
fonts:
  sans: Open Sans Variable
  mono: JetBrains Mono Variable
  provider: none
transition: fade
exportFilename: kubewatcher-deck
layout: cover
---

<div class="eyebrow">AI on call // Kubernetes</div>

# Know why production broke before anyone opens a laptop

KubeWatcher watches your Kubernetes clusters, finds the cause of a failure with evidence, and prepares a fix that changes nothing until a person on your team approves it.

<div class="flex flex-wrap gap-x-6 gap-y-2 mt-8 body-sm text-on-surface-secondary">
  <span>Read only by default</span>
  <span>A person approves every change</span>
  <span>Every change recorded and undoable</span>
  <span>No inbound ports</span>
</div>

::right::

<Shot name="overview" alt="The workspace overview with sample data" :height="460" />

---
layout: split
kicker: The problem
clicks: 2
---

# When production breaks, the fix is quick. Finding the cause is not.

<p class="lead mt-6">Most of an outage goes on working out what went wrong. Often at night, often by the one person who knows the system.</p>

<p class="lead">And it starts with a pile of alerts that all describe the same failure.</p>

::right::

<AlertStorm />

---
kicker: What it costs you
clicks: 2
---

# Your numbers, not ours

<p class="lead mt-4 max-w-[60ch]">We do not quote you a saving. Put in your own figures, and if the answer is not clearly in your favour, do not buy it.</p>

<CostSum class="mt-6" />

---
kicker: Meet KubeWatcher
clicks: 2
---

# An AI on call that finds the cause, then waits for your yes

<Loop class="mt-14" />

---
kicker: One bad night, step by step
clicks: 5
---

# `web` ran out of memory six times. Here is your morning.

<IncidentWalk class="mt-6" />

---
kicker: Can it break my cluster?
clicks: 2
---

# It starts read only, and it cannot turn that off itself

<GatePipeline class="mt-6" />

<div class="grid grid-cols-3 gap-8 mt-6 body-md text-on-surface-secondary">
  <p><strong class="text-on-surface">We never connect in.</strong> The agent opens one mutually authenticated TLS connection out to us.</p>
  <p><strong class="text-on-surface">The AI holds no keys.</strong> It has no credentials and no shell. Each read it asks for becomes a signed task the agent checks.</p>
  <p><strong class="text-on-surface">Your switch, not ours.</strong> Changes are off until you turn them on in your own Helm values.</p>
</div>

---
kicker: What leaves your cluster
clicks: 3
---

# Only what is failing, and only where you let it look

<DataBoundary class="mt-8" />

---
kicker: You stay in control
clicks: 1
---

# Your people decide, and every decision is written down

<AuditLog class="mt-8" />

---
kicker: When we are down
clicks: 2
---

# If KubeWatcher stops, your cluster does not notice

<p class="lead mt-4">The agent never acts on its own, so the worst a failure on our side can do is delay an answer.</p>

<Outage class="mt-8" />

---
kicker: What it catches
---

# 21 Kubernetes failures, named

<FailureGrid class="mt-6" />

---
kicker: Pricing
---

# Flat plans by cluster count, never per node

<div class="grid grid-cols-4 mt-8 border-t border-l border-border-subtle">
  <div v-for="p in [
    { name: 'Free', price: '$0', period: '', tag: 'Try it on a real cluster.', limit: '2 clusters, 2 members' },
    { name: 'Individual', price: '$10', period: '/ month', tag: 'For one engineer or a small team.', limit: 'Up to 5 clusters, 5 members' },
    { name: 'Pro', price: '$39', period: '/ month', tag: 'For teams running real workloads.', limit: 'Up to 20 clusters, 25 members' },
    { name: 'Enterprise', price: 'Custom', period: '', tag: 'Limits and terms to fit you.', limit: 'Custom limits, priority in the AI queue' },
  ]" :key="p.name" class="p-6 border-r border-b border-border-subtle bg-surface">
    <div class="label-xs text-on-surface-muted">{{ p.name }}</div>
    <div class="mt-3"><span class="figure-lg">{{ p.price }}</span> <span class="body-sm text-on-surface-muted">{{ p.period }}</span></div>
    <div class="body-md text-on-surface-secondary mt-3">{{ p.tag }}</div>
    <div class="body-sm mt-3">{{ p.limit }}</div>
  </div>
</div>

<div class="grid grid-cols-2 gap-x-10 gap-y-4 mt-8 body-md">
  <div class="flex gap-3"><i class="i-lucide-receipt text-on-surface-muted mt-1 flex-none" /><span>Each AI diagnosis shows its price in credits before it runs, and a failed run is free.</span></div>
  <div class="flex gap-3"><i class="i-lucide-toggle-right text-on-surface-muted mt-1 flex-none" /><span>You choose when the AI runs: on every incident, only when someone asks, or never.</span></div>
  <div class="flex gap-3"><i class="i-lucide-pause text-on-surface-muted mt-1 flex-none" /><span>If credits run out, only the AI pauses. Detection and alerts keep working.</span></div>
  <div class="flex gap-3"><i class="i-lucide-indian-rupee text-on-surface-muted mt-1 flex-none" /><span>Pay in rupees from India. Nothing renews by itself; each payment adds 30 days.</span></div>
</div>

---
kicker: Teams using it
---

# Teams running it on their clusters

<div class="grid grid-cols-2 gap-6 mt-8">
  <figure class="m-0 p-6 rounded-[var(--radius-md)] border border-border-subtle bg-surface flex flex-col gap-5">
    <blockquote class="m-0 text-[20px] leading-[31px]">“We run clusters for a few clients, and a page in the middle of the night used to cost someone hours. Now the incident already says what failed and why, and what it looked at to get there. We still approve fixes ourselves, which is how we want it.”</blockquote>
    <figcaption class="mt-auto flex items-center gap-3"><img src="/marks/armakine.svg" alt="" class="w-8 h-8" /><span><span class="block text-[16px] leading-[22px] font-semibold">Armakine</span><span class="caption-xs text-on-surface-muted">Custom AI systems and intelligent automation</span></span></figcaption>
  </figure>
  <figure class="m-0 p-6 rounded-[var(--radius-md)] border border-border-subtle bg-surface flex flex-col gap-5">
    <blockquote class="m-0 text-[20px] leading-[31px]">“Most of what we build for clients runs on Kubernetes, and we were never going to hand production to a tool that acts on its own. This one only reads. It tells us what is wrong, shows what it based that on, and any fix waits for one of us to look at it.”</blockquote>
    <figcaption class="mt-auto flex items-center gap-3"><img src="/marks/elucidiann.svg" alt="" class="w-8 h-8" /><span><span class="block text-[16px] leading-[22px] font-semibold">Elucidiann</span><span class="caption-xs text-on-surface-muted">An AI consultancy that builds only what pays</span></span></figcaption>
  </figure>
</div>

---
kicker: Try it
clicks: 2
---

# Thirty days, read only, on your own cluster

<TryIt class="mt-8" />

---
layout: end
meta: Contact
---

# See your own incidents explained

The free plan covers two clusters, with no card and no call. If it does not earn its place, uninstall it with one Helm command.

<p class="body-md text-on-surface-secondary mt-8">Contact <Todo>name and email</Todo></p>

---
layout: statement
kicker: Appendix
---

# For the engineer

How it is built, what the agent may read and do, every failure type, installing it, the alternatives, and what it does not do yet.

---
kicker: Appendix · How it is built
---

# One outbound connection, and an AI that holds no keys

<Architecture class="mt-8" />

<p class="body-md text-on-surface-secondary mt-8 max-w-none">Every read the AI asks for reaches your cluster as a signed task, which the agent checks against its own rules.</p>

---
kicker: Appendix · What the agent may read and do
---

# Read only by default. Four typed actions when you switch them on.

<div class="grid grid-cols-2 gap-12 mt-8">
<div>

| It may read | It never reads |
|---|---|
| Pods, events, and pod logs when the AI asks | Secrets, except its own identity |
| Deployments, ReplicaSets, StatefulSets, DaemonSets, Jobs | ConfigMaps |
| Nodes, namespaces, PVCs, HPAs, Services, Ingresses | Nothing has a write verb until you switch changes on |

</div>
<div>

| Action, each its own switch | What it changes |
|---|---|
| `deployment.restart` | A rolling restart |
| `deployment.scale` | Replicas, within your bounds |
| `workload.set_resources` | Requests and limits |
| `workload.restore_snapshot` | Back to the saved spec |

</div>
</div>

<p class="body-md text-on-surface-secondary mt-6 max-w-none">No shell and no kubectl. Want Kubernetes itself to hold the line? Grant changes per namespace in the Helm values: <code>remediation.namespaces={payments,checkout}</code>.</p>

---
kicker: Appendix · Install and setup
---

# One Helm command, then choose what to watch

```bash
helm install kubewatcher-agent oci://registry-1.docker.io/kubewatcher/cluster-agent-chart \
  --version 0.2.4 -n kubewatcher-system --create-namespace \
  -f https://kubewatcher.com/v1/enroll/<token>/values.yaml
```

<div class="grid grid-cols-3 gap-8 mt-8 body-md">
  <div><div class="title-md">Network</div><p class="text-on-surface-secondary">One outbound connection to <code>connect.kubewatcher.com:7443</code>. No inbound ports, no VPN.</p></div>
  <div><div class="title-md">Clusters</div><p class="text-on-surface-secondary">amd64 and arm64. Recognises EKS, GKE, AKS, k3s, RKE2, minikube and kind.</p></div>
  <div><div class="title-md">The link</div><p class="text-on-surface-secondary">The values link works once and for an hour. Then pick the namespaces and labels to watch.</p></div>
</div>

---
kicker: Appendix · Why not something else
---

# Where KubeWatcher sits

<div class="mt-6">

| | AI in your cloud or monitoring tool | Free open source agents | Autonomous AI SREs | KubeWatcher |
|---|---|---|---|---|
| Needs their data platform first | Usually | No | Usually | No |
| Proposes a fix it can apply | Varies | Mostly advice | Yes, often on its own | Yes, after a person approves |
| Approval tied to the exact change | Varies | No | Varies | Yes |
| Snapshot and one-approval rollback | Varies | No | Varies | Yes |
| How it is priced | Inside the platform | Free, bring your own model key | Sales led | Flat by cluster count |

</div>

<p class="caption-xs text-on-surface-muted mt-4">"Varies" means it differs by vendor and plan; ask each one.</p>

---
kicker: Appendix · Honest limits today
---

# What it does not do yet

<div class="grid grid-cols-2 gap-x-12 gap-y-1 mt-8">
  <div v-for="[what, now] in [
    ['Log redaction', 'Logs the AI reads are sent as written. There is no per workload opt out.'],
    ['Slack, Teams, PagerDuty', 'Email digests and the dashboard today.'],
    ['Application signals', 'No 5xx rates, latency or certificate expiry: Kubernetes failures only.'],
    ['Fixes beyond Deployments', 'Restart, scale and resources on Deployments, and rollback.'],
    ['Certifications', 'No SOC 2 or ISO 27001 yet.'],
    ['Deleting your data yourself', 'Nothing expires on its own, and there is no way yet to delete your organization or its data yourself.'],
  ]" :key="what" class="py-4 border-b border-border-subtle">
    <div class="title-md">{{ what }}</div>
    <div class="body-md text-on-surface-secondary">{{ now }}</div>
  </div>
</div>
