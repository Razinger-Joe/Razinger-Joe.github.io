---
title: "48 Hours, One Architecture, 1st Place: Winning the Kenya Re #AI4Insurance Hackathon"
date: 2025-11-30 09:00:00 +0300
categories: [Engineering, Hackathons]
tags: [ai, machine-learning, python, rest-api, leadership, insurtech]
pin: true
description: >-
  How Team Code254 designed, built, and pitched an Autonomous Underwriter Decision
  Support System in 48 hours to win 1st place at the Kenya Re AI for Insurance Hackathon.
---

Every hackathon starts the same way: a room full of sharp builders, a ticking clock, and an industry problem that looks simple on paper until you try to engineer a working solution under pressure.

At the **Kenya Reinsurance Corporation (Kenya Re) #AI4Insurance Hackathon**, **Team Code254** walked in with a clear goal—build something practical, defensible, and genuinely useful for real-world underwriting teams. Forty-eight hours later, we walked away with **1st Place** and the **KES 200,000 grand prize**.

Here is the story of what we built, the engineering decisions that mattered most, and what leading a team through a high-stakes sprint taught me.

---

## The Problem: Information Overload in Underwriting

Insurance and reinsurance underwriters sit at the center of risk decisions. Every policy application brings a wave of structured and unstructured data—historical claims, risk factors, policy terms, and domain rules.

When that review process is largely manual:
- **Turnaround slows down** as underwriters sift through repetitive checks.
- **Risk signals get buried** in volume and inconsistent formatting.
- **Decision speed becomes a bottleneck** for both insurers and customers.

Our challenge wasn't to "replace" underwriters—it was to give them an **autonomous decision support system** that handles the heavy lifting so human experts can focus on judgment calls.

---

## What We Built: Autonomous Underwriter Decision Support System

As **Technical Lead** for Team Code254, I owned the system architecture and guided the team from whiteboard to working demo across three core layers:

### 1. Data Pipelines That Respect Real-World Messiness
Garbage in, garbage out. Before touching a model, we built clean data pipelines to ingest, validate, and normalize policy records into features ready for scoring. In a 48-hour sprint, getting the data contract right early saves hours of debugging on day two.

### 2. ML Risk-Scoring Engine
Using **Python** and **scikit-learn**, we trained and integrated a risk-scoring engine capable of evaluating policy profiles consistently and surfacing clear risk indicators. Rather than treating the model as a black box, we focused on outputs that an underwriter can actually act on.

### 3. Production-Style REST API Layer
A model sitting in a notebook doesn't win an enterprise hackathon—and it certainly doesn't help an underwriting team. We wrapped the scoring engine in a **REST API** designed to plug cleanly into existing underwriting workflows.

> **The Result:** On our evaluation dataset, the prototype reduced policy risk assessment from slow manual review down to **~30 seconds per policy**.

---

## Why Architecture Won the Room

In hackathons, it is tempting to spend 80% of your time polishing slides or chasing flashy UI effects. We took the opposite approach:

1. **Scope ruthlessly.** We locked our MVP boundary in the first few hours—data pipeline, scoring engine, REST endpoint, and a clear demo flow—and cut everything that didn't serve that core loop.
2. **Design for integration.** Industry judges look for systems that could realistically live inside an organization's stack. Exposing decisions through a clean API made the business value immediately obvious.
3. **Prepare for the pitch like an engineering review.** When we presented to the panel of industry judges, we didn't just show screens—we walked through *how* a policy moves from raw input to scored decision and *why* it cuts operational friction.

---

## Lessons for Builders & Teams

Looking back, three takeaways stand out from that weekend:

- **Clarity beats complexity.** A clean, end-to-end working pipeline outperforms an over-engineered half-finished concept every single time.
- **Leadership in a sprint is about unblocking.** My biggest job as Technical Lead wasn't writing every line of code—it was keeping our interfaces aligned so the data, ML, and API pieces snapped together without last-minute chaos.
- **Domain empathy matters.** Understanding *why* underwriters struggle with manual review shaped better technical choices than guessing from the outside.

---

## Moving Forward

Winning the **Kenya Re #AI4Insurance Hackathon** reinforced what I love most about software engineering: combining **solid backend architecture, applied AI, and security-minded system design** to solve real operational problems.

If you're building in **Software Engineering, Cybersecurity, DevSecOps, or Applied AI**—or just want to talk architecture and hackathons—feel free to connect with me on [LinkedIn](https://linkedin.com/in/josef-razinger) or check out my work on [GitHub](https://github.com/Razinger-Joe).
