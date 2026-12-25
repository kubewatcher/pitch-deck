---
theme: none
title: KubeWatcher for investors
info: The KubeWatcher investor deck. Every number has a public source.
colorSchema: light dark
favicon: /icon.svg
canvasWidth: 1280
aspectRatio: 16/9
fonts:
  sans: Open Sans Variable
  mono: JetBrains Mono Variable
  provider: none
transition: fade
exportFilename: kubewatcher-investor-deck
layout: cover
---

<div class="eyebrow">AI on call // Kubernetes</div>

# Know why production broke before anyone opens a laptop

KubeWatcher is an AI on call for Kubernetes teams. It finds the cause of a failure with evidence and prepares a fix that changes nothing until a person approves it.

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
kicker: The solution
clicks: 2
---

# An AI on call that finds the cause, then waits for your yes

<Loop class="mt-14" />

---
kicker: The product
clicks: 3
---

# It is built, and it runs on real clusters

<ProductProof class="mt-6" />

---
kicker: Traction
---

# Early, and measuring the right things

<TractionBoard class="mt-8" />

---
kicker: Why now
clicks: 2
---

# AI SRE became a category this year

<WhyNow class="mt-6" />

---
kicker: Our insight
clicks: 2
---

# The limit is trust, not intelligence

<p class="lead mt-4 max-w-[70ch]">Models already find causes well. What stops a team using them is letting them near production. We built the controls first, so a team can climb one rung at a time.</p>

<TrustLadder class="mt-8" />

---
kicker: Competition
clicks: 1
---

# Built for the small team the big players skip

<CompetitorGrid class="mt-6" />

---
kicker: Business model
clicks: 3
---

# Flat plans by cluster, and the AI paid per diagnosis

<div class="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-12 mt-8 items-start">
<div>
  <div v-for="[name, price, limit] in [
    ['Free', '$0', '2 clusters, 2 members'],
    ['Individual', '$10 / month', 'Up to 5 clusters, 5 members'],
    ['Pro', '$39 / month', 'Up to 20 clusters, 25 members'],
    ['Enterprise', 'Custom', 'Custom limits, priority in the AI queue'],
  ]" :key="name" class="grid grid-cols-[120px_140px_1fr] gap-4 py-3 border-b border-border-subtle items-baseline">
    <span class="label-xs text-on-surface-muted">{{ name }}</span>
    <span class="title-md">{{ price }}</span>
    <span class="body-sm text-on-surface-secondary">{{ limit }}</span>
  </div>
  <p class="body-md text-on-surface-secondary mt-6">Never per node: competitors charge $20 to $30 per node a month. Credits pay for the AI, and the price shows before each run. Prices are not final.</p>
</div>
<UnitEconomics />
</div>

---
kicker: Market
clicks: 3
---

# The engineer installs it. The founder or CTO pays for it.

<div class="grid grid-cols-2 gap-12 mt-8">
  <div class="border-t border-border-strong pt-4">
    <div class="label-xs text-on-surface-muted">Pays</div>
    <div class="title-md mt-2">Founder, CTO, head of engineering</div>
    <p class="body-md text-on-surface-secondary mt-2 mb-0">Will this cut the hours we lose to incidents?</p>
  </div>
  <div class="border-t border-border-strong pt-4">
    <div class="label-xs text-on-surface-muted">Installs</div>
    <div class="title-md mt-2">Platform, DevOps or SRE engineer</div>
    <p class="body-md text-on-surface-secondary mt-2 mb-0">Can this break my cluster or leak data?</p>
  </div>
</div>

<MarketSum class="mt-10" />

---
kicker: Team
---

# Who is building it

<div class="grid grid-cols-3 gap-6 mt-10">
  <div v-for="i in 3" :key="i" class="border-t border-border-strong pt-5">
    <h3><Todo>name</Todo></h3>
    <p class="body-md text-on-surface-secondary"><Todo>role and one relevant fact</Todo></p>
  </div>
</div>

<p class="lead mt-12 max-w-[70ch]">Why we built it: our own cluster kept breaking. Each time someone noticed first, pasted logs into an AI assistant and asked what was wrong. The answers were good, but late. So we built the one that notices first and has a safe fix ready.</p>

---
kicker: The ask
clicks: 1
---

# What we are raising, and what it buys

<AskTrack class="mt-12" />

---
layout: end
meta: Contact
---

# See your own incidents explained

The free plan covers two clusters, with no card and no call. Install it on a cluster and watch it work.

<p class="body-md text-on-surface-secondary mt-8">Contact <Todo>name and email</Todo></p>

---
layout: statement
kicker: Appendix
---

# For the questions that follow

How it is built and kept safe, what leaves a customer's cluster, what it catches, the competitors in detail, the unit economics, and what we have not done yet.

---
kicker: Appendix · How it is built
---

# One outbound connection, and an AI that holds no keys

<Architecture class="mt-8" />

<p class="body-md text-on-surface-secondary mt-8 max-w-none">Every read the AI asks for reaches the cluster as a signed task, which the agent checks against its own rules.</p>

---
kicker: Appendix · Six checks
clicks: 2
---

# Six checks between a suggestion and a cluster

<GatePipeline class="mt-6" />

---
kicker: Appendix · Data
clicks: 3
---

# Only what is failing, and only where the customer lets it look

<DataBoundary class="mt-6" />

---
kicker: Appendix · Coverage
---

# 21 Kubernetes failures, named

<FailureGrid class="mt-8" />

---
kicker: Appendix · Competitors
---

# Who else is here

<div class="mt-4">

| Who | What | Price | Against us |
|---|---|---|---|
| Resolve AI | Autonomous AI SRE; $1.5B, Apr 2026 | Sales led | Acts on its own |
| Traversal | Enterprise AI SRE; $1B, Nov 2026 | Sales led | Not for small teams |
| Komodor | Kubernetes AI SRE that remediates | ~$30 / node / month | Mid market and up |
| Metoro | Observability; AI opens fix PRs | $20 / node / month | Adopt their stack |
| HolmesGPT, K8sGPT | Open source, read only | Free, own model key | No approvals or signed changes |
| Datadog, AWS, Azure, PagerDuty | Agents inside their platforms | Inside the platform | Free to try for their users |

</div>

<p class="caption-xs text-on-surface-muted mt-1 mb-0">Sources: vendor pages, TechCrunch, SiliconANGLE, CNCF, TrustRadius.</p>

---
kicker: Appendix · Unit economics
---

# What a diagnosis costs us

<div class="mt-6">

| | Per diagnosis | Status |
|---|---|---|
| Routine run, AI cost | $0.0078 average ($0.0050 to $0.0110) | Measured: 9 runs, small model tier, demo failures |
| Complex run, AI cost | $0.035 to $0.045 | Estimated: the large tier is not measured yet |
| Credit price | $0.10; packs of 100 / 500 / 2,500 for $10 / $40 / $150 | Recommended, not decided |
| Routine margin (1 credit) | 87% to 92% | Before payment fees |
| Complex margin (3 credits) | 78% to 87% | Before payment fees |

</div>

<p class="body-md text-on-surface-secondary mt-6">The risk: a noisy cluster in automatic mode can use about 50 credits a day. Grouping alarms into one incident keeps it down; per cluster caps are still to build. Final prices wait for 50 to 100 real diagnoses.</p>

---
kicker: Appendix · Honest limits
---

# What we have not done yet

<div class="grid grid-cols-2 gap-x-12 gap-y-1 mt-8">
  <div v-for="[what, now] in [
    ['Accuracy numbers', 'No published measure yet; the pilots collect it.'],
    ['Certifications', 'No SOC 2 or ISO 27001 yet.'],
    ['Reliability', 'One production node; off site backups and alerting are not done.'],
    ['Slack, Teams, PagerDuty', 'Email digests and the dashboard today.'],
    ['Application signals', 'Kubernetes failures only: no 5xx rates, latency or certificate expiry.'],
    ['Fixes', 'Restart, scale and resources on Deployments, and rollback.'],
  ]" :key="what" class="py-4 border-b border-border-subtle">
    <div class="title-md">{{ what }}</div>
    <div class="body-md text-on-surface-secondary">{{ now }}</div>
  </div>
</div>
