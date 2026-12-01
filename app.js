const INITIAL_TICKETS = [
  {
    id: "t-101",
    customerName: "Marcus Vance",
    tier: "VIP · 4 Orders",
    ltv: "$428",
    orderId: "#SH-48291",
    shopifyStatus: "Fulfilled · In Transit",
    subject: "Where is my order #SH-48291? Needed before Friday.",
    timestamp: "4m ago",
    body: "Hi team, I ordered the Studio ANC Headphones 5 days ago (Order #SH-48291) for a flight this Friday, and the tracking link hasn't moved since Monday. Can you check if it's lost or still arriving on time?",
    status: "pending",
    hasRun: false,
    userEdited: false,
    schema: {
      intent: "wismo_delivery_check",
      order_id: "#SH-48291",
      order_value_usd: 129,
      urgency: "high",
      requires_refund: false,
      policy_eligibility: "carrier_delay_credit_eligible"
    },
    tools: [
      {
        name: "shopify.getOrder('#SH-48291')",
        latency: "140ms",
        result: "Paid $129.00 · Shipped Nov 26 via UPS Ground"
      },
      {
        name: "ups.getTracking('1Z999AA10123456784')",
        latency: "210ms",
        result: "Arrived at Newark Hub · Est. delivery Thu, Dec 3 (11:00–15:00)"
      }
    ],
    verifier: {
      verdict: "PASS",
      confidence: 97,
      checks: [
        { status: "pass", text: "Tracking ETA verified directly from UPS API (no hallucinated dates)." },
        { status: "pass", text: "Policy Compliance: Delay credit ($15) within $25 auto-cap." },
        { status: "pass", text: "Tone Check: Empathetic, concise, zero unsupported promises." }
      ]
    },
    actions: [
      { id: "a1", label: "Attach Live UPS Tracking Link", selected: true, risk: false },
      { id: "a2", label: "Issue $15 Courtesy Store Credit", selected: true, risk: false },
      { id: "a3", label: "Flag Carrier Delay Alert", selected: false, risk: false }
    ],
    draftReply: `Hi Marcus,

I just checked live UPS tracking for Order #SH-48291. Your Studio ANC Headphones cleared the Newark sorting hub earlier today and are currently scheduled for delivery this Thursday, Dec 3 (between 11:00 AM and 3:00 PM) — in time for your Friday flight.

You can follow real-time updates on your UPS tracking page here: [Live Tracking #1Z999AA10123456784].

Since scanning paused for 48 hours in transit, I've also added a $15 courtesy credit to your account for your next order. Let us know if you don't see movement by tomorrow morning and we'll step in right away.

Best,
Customer Ops`
  },
  {
    id: "t-102",
    customerName: "Elena Rostova",
    tier: "Repeat · 2 Orders",
    ltv: "$189",
    orderId: "#SH-47904",
    shopifyStatus: "Delivered Nov 18",
    subject: "Left earbud won't pair after charging",
    timestamp: "18m ago",
    body: "Hey, I bought the AeroBuds Pro two weeks ago (#SH-47904). Today the right earbud connects fine, but the left earbud isn't pairing at all even after sitting in the case overnight. Do I need a replacement?",
    status: "pending",
    hasRun: false,
    userEdited: false,
    schema: {
      intent: "hardware_troubleshooting",
      order_id: "#SH-47904",
      sku: "AEROBUDS-PRO-BLK",
      warranty_status: "active_1yr",
      symptom: "left_channel_pairing_failure"
    },
    tools: [
      {
        name: "shopify.getOrder('#SH-47904')",
        latency: "115ms",
        result: "AeroBuds Pro ($89.00) · Delivered 12 days ago · Within 1-yr warranty"
      },
      {
        name: "kb.searchHardware('AeroBuds Pro left earbud pairing')",
        latency: "85ms",
        result: "SOP #HW-14: Case contact pin clean + 10s dual-bud reset resolves 78% of cases"
      }
    ],
    verifier: {
      verdict: "PASS",
      confidence: 95,
      checks: [
        { status: "pass", text: "Troubleshooting steps strictly match Hardware SOP #HW-14." },
        { status: "pass", text: "Warranty eligibility verified (12 days post-delivery)." },
        { status: "pass", text: "Fallback instant-replacement promise kept conditional on 30-sec reset." }
      ]
    },
    actions: [
      { id: "a1", label: "Send Hardware Reset SOP #HW-14", selected: true, risk: false },
      { id: "a2", label: "Pre-authorize Zero-Cost Warranty Swap", selected: true, risk: false }
    ],
    draftReply: `Hi Elena,

Sorry for the hassle with your AeroBuds Pro! Before we ship a replacement, 4 out of 5 single-earbud pairing issues clear immediately with a quick factory reset:

1. Wipe the gold charging pins on the left earbud and inside the case with a dry cloth (a tiny bit of dust blocks charging).
2. Place both earbuds back in the case with the lid open.
3. Press and hold the case button for 10 seconds until the LED flashes amber twice, then re-pair from your phone's Bluetooth settings.

Your order (#SH-47904) is well within our 1-year warranty. If the left earbud still doesn't connect after trying those 3 steps, just reply "didn't work" and I will ship a brand-new replacement immediately at no cost.

Best,
Customer Ops`
  },
  {
    id: "t-103",
    customerName: "Derek Thorne",
    tier: "First Order",
    ltv: "$59",
    orderId: "#SH-48312",
    shopifyStatus: "Delivered Yesterday",
    subject: "Box arrived crushed — speaker grille dented",
    timestamp: "31m ago",
    body: "Just opened my delivery (#SH-48312) and the outer shipping box was crushed on one side. The mini Bluetooth speaker inside has a dent on the metal grille. Pretty disappointed — can you send a new one?",
    status: "pending",
    hasRun: false,
    userEdited: false,
    schema: {
      intent: "damaged_item_replacement",
      order_id: "#SH-48312",
      order_value_usd: 59,
      under_auto_threshold: true,
      threshold_limit_usd: 100
    },
    tools: [
      {
        name: "shopify.getOrder('#SH-48312')",
        latency: "128ms",
        result: "Mini Pocket Speaker ($59.00) · Delivered Nov 29 · No prior claims"
      },
      {
        name: "policy.checkDamageRule(59)",
        latency: "32ms",
        result: "Eligible for instant $0 replacement (< $100 threshold; no return label required)"
      }
    ],
    verifier: {
      verdict: "PASS",
      confidence: 98,
      checks: [
        { status: "pass", text: "Order value ($59) is under $100 auto-replacement limit." },
        { status: "pass", text: "Customer claim history verified clean (0 prior claims)." },
        { status: "pass", text: "Carrier claim tag queued automatically for ops recovery." }
      ]
    },
    actions: [
      { id: "a1", label: "Create $0 Replacement Order", selected: true, risk: false },
      { id: "a2", label: "Skip Return Label (Under $100 Policy)", selected: true, risk: false },
      { id: "a3", label: "File Carrier Damage Claim", selected: true, risk: false }
    ],
    draftReply: `Hi Derek,

I'm really sorry your Mini Pocket Speaker arrived with a dented grille — that's definitely not the unboxing experience we want for you.

I've queued up a brand-new replacement order for #SH-48312 at $0 cost, shipping out within 24 hours with expedited tracking. No need to box up or return the damaged speaker — feel free to keep or recycle it.

You'll receive a fresh tracking email as soon as the label scans tonight.

Best,
Customer Ops`
  },
  {
    id: "t-104",
    customerName: "Olivia Bennett",
    tier: "Wholesale / High-Value",
    ltv: "$1,420",
    orderId: "#SH-48105",
    shopifyStatus: "Delivered 9 Days Ago",
    subject: "URGENT: $640 bulk order issue — refund or chargeback",
    timestamp: "47m ago",
    body: "We ordered 8 studio audio kits (#SH-48105, $640 total) for an event and 3 boxes are missing power adapters. If I don't get a full $640 refund back on my corporate Amex today, I am opening a chargeback with my bank.",
    status: "pending",
    hasRun: false,
    userEdited: false,
    schema: {
      intent: "high_value_refund_chargeback_risk",
      order_id: "#SH-48105",
      order_value_usd: 640,
      under_auto_threshold: false,
      threshold_limit_usd: 100,
      risk_flags: ["chargeback_threat", "high_dollar_amount"]
    },
    tools: [
      {
        name: "shopify.getOrder('#SH-48105')",
        latency: "145ms",
        result: "8x Studio Audio Kit ($640.00) · Corporate Amex · LTV $1,420"
      },
      {
        name: "policy.checkRefundCap(640)",
        latency: "28ms",
        result: "BLOCKED AUTO-REFUND: Exceeds $100 autonomous cap + chargeback risk detected"
      }
    ],
    verifier: {
      verdict: "ESCALATE",
      confidence: 68,
      checks: [
        { status: "warn", text: "Refund Cap Triggered: $640 exceeds $100 autonomous threshold." },
        { status: "warn", text: "Chargeback threat detected — requires human lead approval." },
        { status: "pass", text: "Holding draft prepared (offers overnight adapter shipment or partial credit)." }
      ]
    },
    actions: [
      { id: "a1", label: "Hold Auto-Refund (Requires Lead Sign-Off)", selected: true, risk: true },
      { id: "a2", label: "Overnight 3x Missing Power Adapters", selected: true, risk: false },
      { id: "a3", label: "Escalate to Senior Ops Lead", selected: true, risk: true }
    ],
    draftReply: `Hi Olivia,

I've flagged your message as top priority so we resolve this for your event immediately. I'm truly sorry 3 of the 8 kits arrived without power adapters.

Our senior operations lead is reviewing your corporate order (#SH-48105) right now. We can immediately overnight 3 replacement power adapters today at our expense—or discuss a partial/full refund option directly based on your event timeline.

Expect a direct follow-up from our senior lead within 30 minutes.

Best,
Customer Ops`
  }
];

const state = {
  tickets: structuredClone(INITIAL_TICKETS),
  activeTicketId: "t-101",
  isRunning: false,
  stats: {
    autoResolved: 86.0,
    accuracy: 96.4,
    avgDraft: 1.2,
    monthlySaved: 4200,
    completedCount: 0
  }
};

// DOM Elements
const el = {
  kpiAutoResolved: document.getElementById("kpi-auto-resolved"),
  kpiAccuracy: document.getElementById("kpi-accuracy"),
  kpiAvgDraft: document.getElementById("kpi-avg-draft"),
  kpiMonthlySaved: document.getElementById("kpi-monthly-saved"),
  btnResetDemo: document.getElementById("btn-reset-demo"),
  ticketQueueList: document.getElementById("ticket-queue-list"),
  queueCountBadge: document.getElementById("queue-count-badge"),
  customTicketForm: document.getElementById("custom-ticket-form"),
  customOrderInput: document.getElementById("custom-order-input"),
  customMessageInput: document.getElementById("custom-message-input"),
  btnTestCustom: document.getElementById("btn-test-custom"),
  customerName: document.getElementById("customer-name"),
  customerTier: document.getElementById("customer-tier"),
  customerLtv: document.getElementById("customer-ltv"),
  customerOrderId: document.getElementById("customer-order-id"),
  customerShopifyStatus: document.getElementById("customer-shopify-status"),
  ticketStatusPill: document.getElementById("ticket-status-pill"),
  ticketSubject: document.getElementById("ticket-subject"),
  ticketTimestamp: document.getElementById("ticket-timestamp"),
  ticketBody: document.getElementById("ticket-body"),
  btnRunPipeline: document.getElementById("btn-run-pipeline"),
  pipelineProgressBanner: document.getElementById("pipeline-progress-banner"),
  pipelineProgressText: document.getElementById("pipeline-progress-text"),
  composerSection: document.getElementById("composer-section"),
  actionChipsContainer: document.getElementById("action-chips-container"),
  replyTextarea: document.getElementById("reply-textarea"),
  editDiffIndicator: document.getElementById("edit-diff-indicator"),
  btnApproveExecute: document.getElementById("btn-approve-execute"),
  btnEscalateHuman: document.getElementById("btn-escalate-human"),
  approvalToast: document.getElementById("approval-toast"),
  traceEmptyState: document.getElementById("trace-empty-state"),
  traceStepsContainer: document.getElementById("trace-steps-container"),
  traceStep1: document.getElementById("trace-step-1"),
  traceSchemaJson: document.getElementById("trace-schema-json"),
  traceStep2: document.getElementById("trace-step-2"),
  traceToolCalls: document.getElementById("trace-tool-calls"),
  traceStep3: document.getElementById("trace-step-3"),
  verifierBadge: document.getElementById("verifier-badge"),
  verifierConfidenceFill: document.getElementById("verifier-confidence-fill"),
  verifierConfidenceScore: document.getElementById("verifier-confidence-score"),
  verifierChecksList: document.getElementById("verifier-checks-list"),
  traceStep4: document.getElementById("trace-step-4"),
  rsiFeedbackNote: document.getElementById("rsi-feedback-note")
};

function getActiveTicket() {
  return state.tickets.find((t) => t.id === state.activeTicketId) || state.tickets[0];
}

function statusLabel(status) {
  if (status === "resolved") return "Resolved";
  if (status === "escalated") return "Escalated";
  if (status === "ready") return "Ready to Approve";
  return "Pending";
}

function renderKpis() {
  el.kpiAutoResolved.textContent = `${state.stats.autoResolved.toFixed(1)}%`;
  el.kpiAccuracy.textContent = `${state.stats.accuracy.toFixed(1)}%`;
  el.kpiAvgDraft.textContent = `${state.stats.avgDraft.toFixed(1)}s`;
  el.kpiMonthlySaved.textContent = `$${state.stats.monthlySaved.toLocaleString()}/mo`;
}

function renderQueue() {
  el.queueCountBadge.textContent = String(state.tickets.length);
  el.ticketQueueList.innerHTML = "";

  state.tickets.forEach((t) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `ticket-card ${t.id === state.activeTicketId ? "active" : ""}`;
    btn.setAttribute("role", "option");
    btn.setAttribute("aria-selected", String(t.id === state.activeTicketId));
    btn.innerHTML = `
      <div class="ticket-card-top">
        <span class="ticket-card-name">${escapeHtml(t.customerName)}</span>
        <span class="status-pill ${t.status}">${statusLabel(t.status)}</span>
      </div>
      <div class="ticket-card-subject">${escapeHtml(t.subject)}</div>
      <div class="ticket-card-meta">
        <span class="mono">${escapeHtml(t.orderId)}</span>
        <span>${escapeHtml(t.timestamp)}</span>
      </div>
    `;
    btn.addEventListener("click", () => {
      if (state.isRunning) return;
      state.activeTicketId = t.id;
      renderAll();
    });
    el.ticketQueueList.appendChild(btn);
  });
}

function renderCenterPane() {
  const t = getActiveTicket();
  el.customerName.textContent = t.customerName;
  el.customerTier.textContent = t.tier;
  el.customerLtv.textContent = t.ltv;
  el.customerOrderId.textContent = t.orderId;
  el.customerShopifyStatus.textContent = t.shopifyStatus;

  el.ticketStatusPill.textContent = statusLabel(t.status);
  el.ticketStatusPill.className = `status-pill ${t.status}`;

  el.ticketSubject.textContent = t.subject;
  el.ticketTimestamp.textContent = t.timestamp;
  el.ticketBody.textContent = t.body;

  el.btnRunPipeline.textContent = t.hasRun ? "Re-run Agent Pipeline" : "Run Agent Pipeline";
  el.btnRunPipeline.disabled = state.isRunning;

  // Actions
  el.actionChipsContainer.innerHTML = "";
  if (t.hasRun) {
    t.actions.forEach((act) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = `action-chip ${act.selected ? "selected" : ""} ${act.risk ? "risk" : ""}`;
      chip.textContent = `${act.selected ? "✓ " : ""}${act.label}`;
      chip.addEventListener("click", () => {
        act.selected = !act.selected;
        renderCenterPane();
      });
      el.actionChipsContainer.appendChild(chip);
    });
  } else {
    el.actionChipsContainer.innerHTML = `<span class="pane-hint">Run pipeline to inspect proposed tool actions.</span>`;
  }

  // Reply box
  el.replyTextarea.value = t.hasRun ? t.draftReply : "";
  el.replyTextarea.disabled = !t.hasRun || state.isRunning;
  el.editDiffIndicator.classList.toggle("hidden", !t.userEdited);

  const canAct = t.hasRun && !state.isRunning;
  el.btnApproveExecute.disabled = !canAct;
  el.btnEscalateHuman.disabled = !canAct;

  // Toast state
  if (t.status === "resolved") {
    el.approvalToast.textContent = `Executed approved actions for ${t.orderId} and sent verified reply. Audit log saved.`;
    el.approvalToast.className = "approval-toast";
    el.approvalToast.classList.remove("hidden");
  } else if (t.status === "escalated") {
    el.approvalToast.textContent = `Escalated ${t.orderId} to Senior Ops Lead with full context + holding reply.`;
    el.approvalToast.className = "approval-toast escalated";
    el.approvalToast.classList.remove("hidden");
  } else {
    el.approvalToast.classList.add("hidden");
  }
}

function renderTracePane() {
  const t = getActiveTicket();
  if (!t.hasRun) {
    el.traceEmptyState.classList.remove("hidden");
    el.traceStepsContainer.classList.add("hidden");
    return;
  }

  el.traceEmptyState.classList.add("hidden");
  el.traceStepsContainer.classList.remove("hidden");

  // Step 1
  el.traceStep1.className = "trace-card done";
  el.traceSchemaJson.textContent = JSON.stringify(t.schema, null, 2);

  // Step 2
  el.traceStep2.className = "trace-card done";
  el.traceToolCalls.innerHTML = "";
  t.tools.forEach((tool) => {
    const row = document.createElement("div");
    row.className = "tool-row";
    row.innerHTML = `
      <div class="tool-row-top">
        <span class="mono">${escapeHtml(tool.name)}</span>
        <span class="mono">${escapeHtml(tool.latency)}</span>
      </div>
      <div class="tool-row-res">${escapeHtml(tool.result)}</div>
    `;
    el.traceToolCalls.appendChild(row);
  });

  // Step 3
  el.traceStep3.className = "trace-card done";
  const isWarn = t.verifier.verdict !== "PASS";
  el.verifierBadge.textContent = t.verifier.verdict;
  el.verifierBadge.className = `verifier-pill ${isWarn ? "warn" : ""}`;
  el.verifierConfidenceFill.style.width = `${t.verifier.confidence}%`;
  el.verifierConfidenceFill.className = `confidence-fill ${isWarn ? "warn" : ""}`;
  el.verifierConfidenceScore.textContent = `${t.verifier.confidence}%`;

  el.verifierChecksList.innerHTML = "";
  t.verifier.checks.forEach((chk) => {
    const li = document.createElement("li");
    const mark = chk.status === "pass" ? "✓" : "!";
    li.innerHTML = `<span class="check-dot ${chk.status}">${mark}</span><span>${escapeHtml(chk.text)}</span>`;
    el.verifierChecksList.appendChild(li);
  });

  // Step 4
  el.traceStep4.className = "trace-card done";
  if (t.status === "resolved" && t.userEdited) {
    el.rsiFeedbackNote.textContent = "Approved with manual edit diff. Diff captured into RSI eval set to sharpen future prompt calibration.";
  } else if (t.status === "resolved") {
    el.rsiFeedbackNote.textContent = "Zero-edit approval logged (+1 verified positive example for production eval benchmark).";
  } else if (t.status === "escalated") {
    el.rsiFeedbackNote.textContent = "Safe escalation logged. High-risk action blocked before hitting Shopify/Stripe APIs.";
  } else if (isWarn) {
    el.rsiFeedbackNote.textContent = "Verifier Gate blocked autonomous execution. Waiting for human decision.";
  } else {
    el.rsiFeedbackNote.textContent = "All Verifier Gate checks passed. Ready for 1-click human approval.";
  }
}

function renderAll() {
  renderKpis();
  renderQueue();
  renderCenterPane();
  renderTracePane();
}

async function runPipelineForActiveTicket() {
  const t = getActiveTicket();
  if (state.isRunning) return;

  state.isRunning = true;
  el.btnRunPipeline.disabled = true;
  el.pipelineProgressBanner.classList.remove("hidden");
  el.traceEmptyState.classList.add("hidden");
  el.traceStepsContainer.classList.remove("hidden");

  const stepCards = [el.traceStep1, el.traceStep2, el.traceStep3, el.traceStep4];
  stepCards.forEach((c) => {
    c.className = "trace-card";
  });

  const stages = [
    { card: el.traceStep1, label: "Step 1/4: Extracting strict JSON Schema..." },
    { card: el.traceStep2, label: "Step 2/4: Querying Shopify & Carrier APIs..." },
    { card: el.traceStep3, label: "Step 3/4: Running Independent Verifier Gate..." },
    { card: el.traceStep4, label: "Step 4/4: Preparing Human-in-the-Loop Composer..." }
  ];

  // Pre-populate trace content cleanly while stepping animations highlight each card
  t.hasRun = true;
  renderTracePane();
  stepCards.forEach((c) => {
    c.className = "trace-card";
  });

  for (const stage of stages) {
    el.pipelineProgressText.textContent = stage.label;
    stage.card.className = "trace-card running";
    await sleep(280);
    stage.card.className = "trace-card done";
  }

  if (t.status === "pending") {
    t.status = "ready";
  }
  state.isRunning = false;
  el.pipelineProgressBanner.classList.add("hidden");
  renderAll();
}

function analyzeCustomTicket(orderInput, messageText) {
  const lower = messageText.toLowerCase();
  const amountMatch = `${orderInput} ${messageText}`.match(/\$(\d+)/);
  const amount = amountMatch ? Number(amountMatch[1]) : 55;
  const orderMatch = orderInput.match(/#[A-Za-z0-9-]+/);
  const orderId = orderMatch ? orderMatch[0] : "#SH-51020";

  const isHighRisk =
    amount > 100 ||
    lower.includes("chargeback") ||
    lower.includes("lawyer") ||
    lower.includes("fraud") ||
    lower.includes("refund");

  const isWismo =
    lower.includes("where") ||
    lower.includes("tracking") ||
    lower.includes("ship") ||
    lower.includes("arrive") ||
    lower.includes("deliver");

  if (isHighRisk && amount > 100) {
    return {
      schema: {
        intent: "high_value_refund_escalation",
        order_id: orderId,
        order_value_usd: amount,
        under_auto_threshold: false,
        threshold_limit_usd: 100
      },
      tools: [
        {
          name: `shopify.getOrder('${orderId}')`,
          latency: "132ms",
          result: `Order total $${amount}.00 · Flagged for manual cap review`
        },
        {
          name: `policy.checkRefundCap(${amount})`,
          latency: "24ms",
          result: `BLOCKED AUTO-REFUND: $${amount} exceeds $100 autonomous cap`
        }
      ],
      verifier: {
        verdict: "ESCALATE",
        confidence: 71,
        checks: [
          { status: "warn", text: `Amount ($${amount}) exceeds $100 autonomous cap.` },
          { status: "warn", text: "Routed to Human Lead for approval before issuing funds." },
          { status: "pass", text: "Safe holding acknowledgment drafted with zero unauthorized promises." }
        ]
      },
      actions: [
        { id: "ca1", label: "Hold Auto-Refund (Policy Cap)", selected: true, risk: true },
        { id: "ca2", label: "Escalate to Senior Ops Lead", selected: true, risk: true }
      ],
      draftReply: `Hi there,\n\nThanks for reaching out about order ${orderId}. Because this request involves a high-value adjustment ($${amount}), I've routed it directly to our senior operations lead for priority review.\n\nWe'll follow up with an update within 30 minutes.\n\nBest,\nCustomer Ops`
    };
  }

  if (isWismo) {
    return {
      schema: {
        intent: "wismo_delivery_check",
        order_id: orderId,
        order_value_usd: amount,
        urgency: "normal",
        requires_refund: false
      },
      tools: [
        {
          name: `shopify.getOrder('${orderId}')`,
          latency: "118ms",
          result: `Fulfilled ($${amount}.00) · Carrier scan active`
        },
        {
          name: "carrier.getTracking('LIVE-SYNC')",
          latency: "190ms",
          result: "In transit at regional hub · Est. delivery within 48 hours"
        }
      ],
      verifier: {
        verdict: "PASS",
        confidence: 96,
        checks: [
          { status: "pass", text: "Delivery status verified directly from carrier API." },
          { status: "pass", text: "Zero unverified shipping guarantees." },
          { status: "pass", text: "Tone & clarity check passed." }
        ]
      },
      actions: [
        { id: "ca1", label: "Attach Live Carrier Tracking Link", selected: true, risk: false },
        { id: "ca2", label: "Enable SMS Delivery Alert", selected: false, risk: false }
      ],
      draftReply: `Hi there,\n\nI checked the live carrier feed for order ${orderId}. Your package is actively moving through the regional sorting hub and is estimated to arrive within the next 48 hours.\n\nHere is your live tracking link: [Live Tracking #${orderId.replace("#", "")}]. Let us know if you need anything else!\n\nBest,\nCustomer Ops`
    };
  }

  return {
    schema: {
      intent: "general_support_resolution",
      order_id: orderId,
      order_value_usd: amount,
      under_auto_threshold: amount <= 100
    },
    tools: [
      {
        name: `shopify.getOrder('${orderId}')`,
        latency: "112ms",
        result: `Verified order ($${amount}.00) · Eligible for standard support SOP`
      },
      {
        name: "kb.searchPolicy('support_resolution')",
        latency: "74ms",
        result: "Matched Store Support Policy v2.4"
      }
    ],
    verifier: {
      verdict: "PASS",
      confidence: 94,
      checks: [
        { status: "pass", text: "Order metadata grounded against Shopify Admin API." },
        { status: "pass", text: "No policy violations or unapproved credits." },
        { status: "pass", text: "Ready for 1-click operator approval." }
      ]
    },
    actions: [
      { id: "ca1", label: "Send Verified Resolution Reply", selected: true, risk: false },
      { id: "ca2", label: "Log Resolution Tag in Gorgias", selected: true, risk: false }
    ],
    draftReply: `Hi there,\n\nThanks for contacting us regarding order ${orderId}. I've reviewed your order details and confirmed we can take care of this right away under our standard support policy.\n\nPlease reply with a quick confirmation and I'll finalize the update on your order immediately.\n\nBest,\nCustomer Ops`
  };
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// Event Listeners
el.btnRunPipeline.addEventListener("click", runPipelineForActiveTicket);

el.replyTextarea.addEventListener("input", () => {
  const t = getActiveTicket();
  if (!t.hasRun) return;
  t.userEdited = el.replyTextarea.value.trim() !== t.draftReply.trim();
  el.editDiffIndicator.classList.toggle("hidden", !t.userEdited);
});

el.btnApproveExecute.addEventListener("click", () => {
  const t = getActiveTicket();
  if (!t.hasRun || state.isRunning) return;
  t.draftReply = el.replyTextarea.value;
  if (t.status !== "resolved") {
    t.status = "resolved";
    state.stats.completedCount += 1;
    state.stats.autoResolved = Math.min(92.0, 86.0 + state.stats.completedCount * 0.6);
    state.stats.monthlySaved += 180;
  }
  renderAll();
});

el.btnEscalateHuman.addEventListener("click", () => {
  const t = getActiveTicket();
  if (!t.hasRun || state.isRunning) return;
  t.draftReply = el.replyTextarea.value;
  t.status = "escalated";
  renderAll();
});

el.btnResetDemo.addEventListener("click", () => {
  if (state.isRunning) return;
  state.tickets = structuredClone(INITIAL_TICKETS);
  state.activeTicketId = "t-101";
  state.stats = {
    autoResolved: 86.0,
    accuracy: 96.4,
    avgDraft: 1.2,
    monthlySaved: 4200,
    completedCount: 0
  };
  renderAll();
});

el.customTicketForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (state.isRunning) return;
  const orderText = el.customOrderInput.value.trim() || "#SH-51020 ($49)";
  const msgText =
    el.customMessageInput.value.trim() ||
    "Hi, where is my order #SH-51020? Tracking hasn't updated in 3 days.";

  const analysis = analyzeCustomTicket(orderText, msgText);
  const newTicket = {
    id: `t-custom-${Date.now()}`,
    customerName: "Custom Test Buyer",
    tier: "Live Simulation",
    ltv: `$${analysis.schema.order_value_usd || 55}`,
    orderId: analysis.schema.order_id,
    shopifyStatus: "Simulated Lookup",
    subject: msgText.slice(0, 48) + (msgText.length > 48 ? "..." : ""),
    timestamp: "Just now",
    body: msgText,
    status: "pending",
    hasRun: false,
    userEdited: false,
    schema: analysis.schema,
    tools: analysis.tools,
    verifier: analysis.verifier,
    actions: analysis.actions,
    draftReply: analysis.draftReply
  };

  state.tickets.unshift(newTicket);
  state.activeTicketId = newTicket.id;
  el.customMessageInput.value = "";
  renderAll();
  await runPipelineForActiveTicket();
});

// Initialize
renderAll();
