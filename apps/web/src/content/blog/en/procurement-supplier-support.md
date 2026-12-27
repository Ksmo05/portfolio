---
title: "Procurement Supplier Support: managing issues across SAP S/4HANA and SAP Ariba"
description: "How I investigate and track procurement issues across SAP S/4HANA and SAP Ariba and measure the share of cases resolved outside Ariba."
date: "2026-12-27"
category: "Procurement"
tags:
  - Procure-to-Pay
  - Process Improvement
  - Digital Transformation
  - Data Analytics
  - SAP S/4HANA
  - SAP Ariba
featuredProject: "Procurement Supplier Support"
featuredImage: "/blog/procurement-supplier-support.webp"
featuredImageAlt: "Procurement issue cards, a magnifying glass over a flowchart and a dashboard with charts and a clock."
---

*A personal tool for tracking procurement issues from initial report to resolution and understanding why some cases are resolved outside SAP Ariba.*

## 1. The problem I wanted to solve

I built **Procurement Supplier Support** during my first three months in Procurement at Palladium Hotel Group. I wanted one place to keep the information I need to manage Procure-to-Pay (P2P) issues involving SAP S/4HANA and SAP Ariba.

The challenge is that **the system where an issue surfaces doesn’t always tell me where it started**. To investigate it, I need to relate what I see in both platforms to the stage of the purchasing process where the problem arose.

## 2. How the tool helps

When I return to an open case, I can tell what was reported, what I’ve checked and what still needs attention. Once I’ve resolved it, I can revisit the reasoning behind the solution and draw on it in future investigations.

## 3. How I designed the resolution workflow

I started with a **flowchart in draw.io** to map out what to check at each step and how the outcome would guide the next decision. I then used Copilot to help generate HTML and JavaScript based on that design and brought the code into Visual Studio Code.

- **Guided form.** It helps me record and classify the issue, then work through the checks needed to resolve it.
- **Knowledge base.** I can link unusual issues to resolved cases and assess which parts of an earlier investigation are still relevant.
- **Dashboard.** It brings together four measures of workload, resolution time and Ariba use.

## 4. How I investigate an issue across both systems

I start by identifying the stage of the P2P cycle where the issue surfaced. The workflow then guides me as I compare the information I review in SAP S/4HANA and SAP Ariba. That comparison helps me narrow down where the discrepancy arose and decide what to check next.

When I close a case, I distinguish the cause from how I resolved it. **Consulting SAP S/4HANA during an investigation doesn’t mean I resolved the issue outside Ariba.** What matters for this measure is whether I used Ariba to resolve it.

The tool structures the investigation and helps me track progress. I carry out the checks in both platforms and decide how to resolve the issue.

## 5. What the dashboard measures

- **Open issues:** the number of cases awaiting resolution.
- **Resolution time:** how long it takes to resolve each issue.
- **Suppliers with the most open issues:** where the outstanding work is concentrated, without implying that the supplier caused the issue.
- **Percentage of issues resolved outside SAP Ariba:** how many of every 100 resolved issues were closed without using Ariba.

## 6. Why I want fewer cases resolved outside Ariba

**My goal is to reduce the share of issues resolved outside SAP Ariba.** The percentage lets me track progress. To understand what gets in the way of using the platform, I review the cases resolved outside it and look for recurring barriers.

## 7. What I learned

I learned to look at resolution time and Ariba use together. Resolving cases faster doesn’t tell me whether I’m making better use of the platform. When assessing a change, I want to know whether it helps me resolve more cases in Ariba without increasing resolution times.

## 8. Training to prevent recurring issues

My next step is to review recurring cases and decide what training would help suppliers and internal users most.

I’d then compare how often those issues arise before and after each session to see whether they become less frequent.

> **Scope and confidentiality.** This case describes a personal initiative, not an official Palladium Hotel Group rollout. No supplier data, company documents, internal figures, screenshots, code or internal procedures are shared.
