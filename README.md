# VeriFlow: Production E-Commerce AI Support & Ops Agent Demo

Interactive demonstration of a multi-agent e-commerce customer support and operations workflow built with an **Independent Verifier Gate** and **1-Click Human-in-the-Loop Approval**.

Live Demo: https://veriflow-agent-demo.vercel.app

## Architecture Overview

Every incoming ticket passes through a 4-stage controlled pipeline before any external reply or refund executes:

1. **Structured Intake & Triage**: Strict JSON schema classification for order tracking (WISMO), troubleshooting, warranty claims, and refund requests.
2. **Live Tool Lookups**: Connects to Shopify Orders, Carrier Tracking, Hardware Knowledge Base, and Warehouse/ERP status checks.
3. **Independent Verifier Gate**: Runs deterministic policy validation, math/refund-cap verification, prompt-injection screening, and per-ticket idempotency checks.
4. **1-Click Human Approval**: High-risk actions (such as refunds above policy thresholds) hold at `pending_approval` with an itemized audit trace until approved or escalated.

## Included Scenarios

- **Ticket 1**: Delayed Shopify parcel (WISMO) -> automated lookup + policy-verified response
- **Ticket 2**: Hardware setup / pairing issue -> knowledge-base troubleshooting resolution
- **Ticket 3**: Eligible replacement / warranty workflow -> pre-verified structured draft
- **Ticket 4**: `$640` high-risk refund request -> blocked and escalated by the Verifier Gate
- **Custom Ticket Simulator**: Enter any custom customer message to inspect schema triage and verifier checks in real time

## Run Locally

Zero build tools or external dependencies required:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.
