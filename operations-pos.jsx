import { useState } from "react";

const pipelines = [
  {
    id: "domain",
    code: "01",
    label: "Domain Setup",
    color: "#4FC3F7",
    accent: "#0288D1",
    icon: "🌐",
    objective: "Create deliverability-optimized domains and inboxes ready for cold email campaigns.",
    steps: [
      {
        id: 1,
        title: "Domain Acquisition",
        detail: "Buy secondary domains (not client's main domain). Keep names natural and similar.",
        rules: ["Avoid spammy names", "Avoid too many hyphens", "1 domain = 2–3 inboxes"],
        checklist: ["Domains purchased", "Names are readable & professional"],
      },
      {
        id: 2,
        title: "DNS Configuration",
        detail: "Set up SPF, DKIM, and DMARC records for each domain.",
        rules: ["SPF: v=spf1 include:_spf.google.com ~all", "DMARC: p=none + rua email"],
        checklist: ["SPF added", "DKIM verified", "DMARC configured"],
      },
      {
        id: 3,
        title: "Inbox Creation",
        detail: "Create 2–3 inboxes per domain using real first names (not info@ or sales@).",
        rules: ["Use realistic names e.g. john@, emma@", "Store credentials securely"],
        checklist: ["Inboxes created", "Credentials stored"],
      },
      {
        id: 4,
        title: "Inbox Configuration",
        detail: "Set up profile picture, realistic name, and email signature per inbox.",
        rules: ["Match timezone with target audience", "Signature must look human"],
        checklist: ["Profile picture set", "Signature configured", "Timezone matched"],
      },
      {
        id: 5,
        title: "Domain Health Check",
        detail: "Verify DNS propagation, blacklist status, and deliverability readiness.",
        rules: ["Check for SPF/DKIM errors", "Confirm not blacklisted"],
        checklist: ["DNS propagated", "Not blacklisted", "Ready for warmup"],
      },
    ],
    mistakes: ["Using main domain", "Too many inboxes per domain", "Skipping DNS setup", "Fake inbox names", "Sending too early"],
    nextStep: "warmup",
  },
  {
    id: "warmup",
    code: "02",
    label: "Warmup Phase",
    color: "#FFB74D",
    accent: "#F57C00",
    icon: "🔥",
    objective: "Gradually build sender reputation for new domains and inboxes to ensure high deliverability.",
    tools: ["Zapmail — initial warmup & health checks", "Lemwarm — ongoing interaction-based warmup"],
    steps: [
      {
        id: 1,
        title: "Initial Warmup (Zapmail)",
        detail: "Activate warmup immediately after inbox creation. Monitor spam placement.",
        rules: ["Never skip this step", "Ensure DNS fully working first"],
        checklist: ["Warmup activated", "No DNS errors", "Not landing in spam"],
      },
      {
        id: 2,
        title: "Progressive Volume Ramp",
        detail: "Increase sending volume gradually over 2–3 weeks.",
        rules: ["Day 1–3: 5–10/day", "Day 4–7: 10–20/day", "Week 2+: 20–40/day", "Never spike volume suddenly"],
        checklist: ["Volume schedule defined", "No sudden spikes"],
      },
      {
        id: 3,
        title: "Lemwarm Integration",
        detail: "Connect inboxes to Lemwarm to simulate real interactions (opens, replies, mark important).",
        rules: ["Must be active throughout warmup", "Confirm replies are happening"],
        checklist: ["Lemwarm active", "Replies happening", "Emails auto-removed from spam"],
      },
      {
        id: 4,
        title: "Manual Activity Simulation",
        detail: "Perform light manual actions to mimic human behavior.",
        rules: ["Send real emails between inboxes", "Reply manually", "Open emails"],
        checklist: ["Manual sends done", "Replies sent"],
      },
      {
        id: 5,
        title: "Monitoring & Health Checks",
        detail: "Monitor spam rate, open rate, and reply activity daily.",
        rules: ["Red flag: emails in spam", "Red flag: no replies", "Red flag: sudden drops"],
        checklist: ["Daily monitoring active", "No spam flags", "Performance stable"],
      },
      {
        id: 6,
        title: "Warmup Completion",
        detail: "Inboxes are ready when placement is stable, volume consistent, and no spam flags.",
        rules: ["Typical duration: 2–3 weeks", "Do NOT rush this step"],
        checklist: ["Consistent inbox placement", "Stable volume", "No spam flags", "Ready for campaigns"],
      },
    ],
    mistakes: ["Sending too early", "Increasing volume too fast", "Skipping Lemwarm", "No monitoring", "Ignoring spam signals"],
    nextStep: "icp",
  },
  {
    id: "icp",
    code: "03",
    label: "ICP & Enrichment",
    color: "#CE93D8",
    accent: "#7B1FA2",
    icon: "🎯",
    objective: "Identify the right target audience and build a high-quality enriched lead list ready for outreach.",
    steps: [
      {
        id: 0,
        title: "Pre-Work (MANDATORY)",
        detail: "Review onboarding notes, CRM docs, and align with Sales before defining ICP.",
        rules: ["Do NOT define ICP blindly", "Escalate if unclear", "Align with Sales team first"],
        checklist: ["Onboarding notes reviewed", "CRM checked", "Sales team aligned"],
        mandatory: true,
      },
      {
        id: 1,
        title: "ICP Definition",
        detail: "Define industry, company size, geography, and job titles.",
        rules: ["Must be approved internally", "Based on existing data — not assumptions"],
        checklist: ["ICP defined", "Approved internally"],
      },
      {
        id: 2,
        title: "Lead Sourcing",
        detail: "Source only leads that strictly match the ICP.",
        rules: ["Zero tolerance for irrelevant companies", "Quality > quantity"],
        checklist: ["Leads match ICP", "No irrelevant companies included"],
      },
      {
        id: 3,
        title: "Data Enrichment",
        detail: "Enrich leads with name, company, job title, and email.",
        rules: ["Enrichment logic must be approved", "Data must be consistent"],
        checklist: ["All fields filled", "Data consistent and clean"],
      },
      {
        id: 4,
        title: "Personalization Layers",
        detail: "Add personalization: Basic (name/company), Medium (role/industry), Advanced (custom insights).",
        rules: ["Must be accurate", "Must feel natural — not robotic"],
        checklist: ["Variables added", "No broken fields"],
      },
      {
        id: 5,
        title: "Data Cleaning",
        detail: "Remove duplicates, missing emails, and bad fits.",
        checklist: ["No duplicates", "No missing emails", "Clean dataset ready"],
      },
      {
        id: 6,
        title: "Pre-Export Review",
        detail: "Check formatting and completeness before passing to validation.",
        checklist: ["Formatting verified", "Ready for email validation"],
      },
    ],
    mistakes: ["Bad ICP definition", "Poor personalization", "Dirty data", "Over-enrichment"],
    nextStep: "validation",
  },
  {
    id: "validation",
    code: "04",
    label: "Email Validation",
    color: "#80CBC4",
    accent: "#00796B",
    icon: "✅",
    objective: "Ensure all email addresses are valid and safe to contact to protect deliverability.",
    tools: ["NeverBounce — email verification & list cleaning", "Clay — enrichment + built-in validation workflows"],
    steps: [
      {
        id: 0,
        title: "Choose Validation Scenario",
        detail: "Scenario 1: Leads from Clay → validate in Clay. Scenario 2: Client-provided list → validate in NeverBounce.",
        rules: ["If data originates in Clay → validate in Clay", "If data comes from outside → validate in NeverBounce", "NEVER skip validation"],
        checklist: ["Scenario identified", "Correct tool selected"],
        mandatory: true,
      },
      {
        id: 1,
        title: "Import Lead List",
        detail: "Upload enriched lead list into NeverBounce (if applicable).",
        rules: ["CSV format required", "All required fields must be present"],
        checklist: ["File uploaded", "Correct format (CSV)", "All fields present"],
      },
      {
        id: 2,
        title: "Run Verification",
        detail: "Start verification. Emails categorized as: Valid, Invalid, Catch-all, Risky/Unknown.",
        checklist: ["Verification complete", "Results categorized"],
      },
      {
        id: 3,
        title: "Filter Results",
        detail: "Keep Valid emails. Catch-all is optional based on policy. Remove Invalid and Risky/Unknown.",
        rules: ["Always remove Invalid", "Remove Risky/Unknown unless explicitly approved"],
        checklist: ["Valid emails kept", "Invalid removed", "Policy applied to catch-all"],
      },
      {
        id: 4,
        title: "Export Clean List",
        detail: "Export only approved emails into a clean dataset.",
        checklist: ["Clean dataset exported", "No invalid emails included"],
      },
      {
        id: 5,
        title: "Quality Check",
        detail: "Final check on bounce risk, formatting, and random samples.",
        checklist: ["Bounce risk acceptable", "Formatting verified", "Random samples spot-checked", "Ready for campaign import"],
      },
    ],
    mistakes: ["Skipping validation", "Keeping risky emails", "Not filtering properly", "Uploading wrong dataset"],
    nextStep: "campaign",
  },
  {
    id: "campaign",
    code: "05",
    label: "Campaign Creation",
    color: "#EF9A9A",
    accent: "#C62828",
    icon: "📧",
    objective: "Create, launch, and continuously optimize cold email campaigns to generate replies and meetings.",
    steps: [
      {
        id: 0,
        title: "Pre-Work Check (MANDATORY)",
        detail: "Verify all upstream steps are complete before starting campaign.",
        rules: ["ICP defined ✓", "Leads enriched ✓", "Emails validated ✓", "Domains warmed ✓", "If ANY missing — STOP and fix upstream"],
        checklist: ["ICP confirmed", "Leads ready", "Validation done", "Domains warmed"],
        mandatory: true,
      },
      {
        id: 1,
        title: "Campaign Structure",
        detail: "Build a sequence of 3–5 emails spaced 2–4 days apart.",
        rules: ["Email 1: Initial outreach", "Email 2: Follow-up", "Email 3: Value add", "Email 4+: Breakup", "Each email must stand alone"],
        checklist: ["Sequence created", "Timing set"],
      },
      {
        id: 2,
        title: "Copywriting",
        detail: "Write copy following: Relevance > Creativity. Clarity > Cleverness. Short > Long (50–120 words).",
        rules: ["Structure: Personalization → Reason → Value → CTA", "Simple language", "Easy to read"],
        checklist: ["Clear value prop", "Simple language", "50–120 words per email"],
      },
      {
        id: 3,
        title: "Personalization",
        detail: "Apply personalization layers: Basic (name/company), Medium (role/industry), Advanced (custom insights).",
        rules: ["Must be accurate", "Must feel natural"],
        checklist: ["Variables working", "No broken fields"],
      },
      {
        id: 4,
        title: "Campaign Setup (Lemlist)",
        detail: "Configure sending limits (start low), schedule (business hours), and inbox rotation.",
        checklist: ["Sending limits set", "Schedule configured", "Inboxes assigned"],
      },
      {
        id: 5,
        title: "Internal Validation",
        detail: "Review copy, personalization, links, and tone internally before client.",
        checklist: ["Copy reviewed", "Links checked", "Tone approved", "Feedback applied"],
      },
      {
        id: 6,
        title: "Client Validation",
        detail: "Send draft to client and obtain explicit written approval.",
        rules: ["DO NOT launch without client approval — non-negotiable"],
        checklist: ["Draft sent to client", "Approval received"],
      },
      {
        id: 7,
        title: "Final Pre-Launch Check",
        detail: "Final verification: leads imported correctly, variables working, domains still warmed.",
        checklist: ["Leads imported correctly", "Variables working", "Domains confirmed warm"],
      },
      {
        id: 8,
        title: "Launch & Monitor",
        detail: "Launch and monitor closely for first 48 hours. Watch bounce rate (<3%), reply rate, and spam signals.",
        checklist: ["Campaign launched", "48h monitoring active"],
      },
      {
        id: 9,
        title: "Ongoing Optimization",
        detail: "Daily monitoring first week. Weekly analysis. A/B test one variable at a time.",
        rules: ["Never ignore poor performance", "Never scale failing campaigns", "Double down on winners"],
        checklist: ["Daily monitoring", "Weekly analysis", "A/B tests running", "Winners identified"],
      },
    ],
    mistakes: ["Long emails", "Generic messaging", "Aggressive CTAs", "No follow-ups", "Broken variables", "Launching without approval"],
    nextStep: null,
  },
];

const statusColors = {
  "not-started": { bg: "#1a1a2e", border: "#333", label: "Not Started", dot: "#555" },
  "in-progress": { bg: "#1a2a1a", border: "#4CAF50", label: "In Progress", dot: "#4CAF50" },
  "blocked": { bg: "#2a1a1a", border: "#f44336", label: "Blocked", dot: "#f44336" },
  "complete": { bg: "#1a1a2a", border: "#2196F3", label: "Complete", dot: "#2196F3" },
};

export default function POS() {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedPipeline, setSelectedPipeline] = useState(null);
  const [pipelineStatus, setPipelineStatus] = useState({
    domain: "not-started", warmup: "not-started", icp: "not-started",
    validation: "not-started", campaign: "not-started",
  });
  const [checkedItems, setCheckedItems] = useState({});
  const [expandedStep, setExpandedStep] = useState(null);

  const toggleCheck = (key) => {
    setCheckedItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const setStatus = (id, status) => {
    setPipelineStatus(prev => ({ ...prev, [id]: status }));
  };

  const pipeline = pipelines.find(p => p.id === selectedPipeline);

  const completedCount = Object.values(pipelineStatus).filter(s => s === "complete").length;
  const inProgressCount = Object.values(pipelineStatus).filter(s => s === "in-progress").length;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0d0d1a",
      color: "#e0e0e0",
      fontFamily: "'Courier New', monospace",
      fontSize: "13px",
    }}>
      {/* Top bar */}
      <div style={{
        background: "#111125",
        borderBottom: "1px solid #2a2a4a",
        padding: "0 24px",
        display: "flex",
        alignItems: "center",
        gap: "32px",
        height: "52px",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: 8, height: 8, borderRadius: "50%",
            background: "#4FC3F7", boxShadow: "0 0 8px #4FC3F7",
          }} />
          <span style={{ color: "#4FC3F7", fontWeight: "bold", letterSpacing: "0.15em", fontSize: "12px" }}>
            OPS SYSTEM v1.0
          </span>
        </div>
        <div style={{ flex: 1 }} />
        <div style={{ display: "flex", gap: "4px", fontSize: "11px", color: "#666" }}>
          <span style={{ color: "#4CAF50" }}>■</span> {completedCount} COMPLETE
          <span style={{ marginLeft: 12, color: "#FFB74D" }}>■</span> {inProgressCount} ACTIVE
          <span style={{ marginLeft: 12, color: "#555" }}>■</span> {5 - completedCount - inProgressCount} PENDING
        </div>
      </div>

      {/* Nav */}
      <div style={{
        background: "#0f0f20",
        borderBottom: "1px solid #1e1e3a",
        padding: "0 24px",
        display: "flex",
        gap: "0",
      }}>
        {["overview", "pipeline", "reference"].map(tab => (
          <button key={tab} onClick={() => { setActiveTab(tab); if (tab !== "pipeline") setSelectedPipeline(null); }}
            style={{
              background: "none", border: "none", cursor: "pointer",
              padding: "12px 20px",
              color: activeTab === tab ? "#4FC3F7" : "#555",
              borderBottom: activeTab === tab ? "2px solid #4FC3F7" : "2px solid transparent",
              fontFamily: "inherit", fontSize: "11px", letterSpacing: "0.1em",
              textTransform: "uppercase", transition: "all 0.15s",
            }}>
            {tab}
          </button>
        ))}
      </div>

      <div style={{ padding: "24px", maxWidth: 1100, margin: "0 auto" }}>

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div>
            <div style={{ marginBottom: 24 }}>
              <div style={{ color: "#666", fontSize: "11px", letterSpacing: "0.1em", marginBottom: 4 }}>OPERATIONAL OVERVIEW</div>
              <div style={{ color: "#e0e0e0", fontSize: "18px", fontWeight: "bold" }}>Cold Email Operations Pipeline</div>
              <div style={{ color: "#555", marginTop: 6, fontSize: "12px" }}>
                5-stage pipeline from domain setup to campaign optimization. Each stage is a prerequisite for the next.
              </div>
            </div>

            {/* Pipeline flow */}
            <div style={{ display: "flex", gap: "8px", marginBottom: 32, alignItems: "center", flexWrap: "wrap" }}>
              {pipelines.map((p, i) => {
                const s = pipelineStatus[p.id];
                const sc = statusColors[s];
                return (
                  <div key={p.id} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <div
                      onClick={() => { setActiveTab("pipeline"); setSelectedPipeline(p.id); }}
                      style={{
                        background: sc.bg,
                        border: `1px solid ${sc.border}`,
                        borderRadius: 6,
                        padding: "10px 14px",
                        cursor: "pointer",
                        transition: "all 0.15s",
                        minWidth: 130,
                      }}
                      onMouseEnter={e => e.currentTarget.style.borderColor = p.color}
                      onMouseLeave={e => e.currentTarget.style.borderColor = sc.border}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: 4 }}>
                        <span style={{ fontSize: "14px" }}>{p.icon}</span>
                        <span style={{ color: p.color, fontSize: "10px", letterSpacing: "0.1em" }}>{p.code}</span>
                      </div>
                      <div style={{ color: "#ccc", fontSize: "12px", fontWeight: "bold" }}>{p.label}</div>
                      <div style={{ display: "flex", alignItems: "center", gap: "4px", marginTop: 6 }}>
                        <div style={{ width: 5, height: 5, borderRadius: "50%", background: sc.dot }} />
                        <span style={{ color: sc.dot, fontSize: "10px" }}>{sc.label}</span>
                      </div>
                    </div>
                    {i < pipelines.length - 1 && (
                      <span style={{ color: "#333", fontSize: "18px" }}>→</span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Status cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 }}>
              {pipelines.map(p => {
                const s = pipelineStatus[p.id];
                const sc = statusColors[s];
                return (
                  <div key={p.id} style={{
                    background: "#111125",
                    border: `1px solid ${s === "not-started" ? "#1e1e3a" : sc.border}`,
                    borderRadius: 8,
                    padding: "14px",
                    borderLeft: `3px solid ${p.color}`,
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                      <div>
                        <div style={{ color: p.color, fontSize: "10px", letterSpacing: "0.1em" }}>{p.code} — {p.icon}</div>
                        <div style={{ color: "#ccc", fontWeight: "bold", fontSize: "13px", marginTop: 2 }}>{p.label}</div>
                      </div>
                    </div>
                    <div style={{ fontSize: "11px", color: "#555", marginBottom: 10 }}>
                      {p.steps.length} steps
                    </div>
                    <div style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}>
                      {["not-started", "in-progress", "blocked", "complete"].map(st => (
                        <button key={st} onClick={() => setStatus(p.id, st)}
                          style={{
                            background: s === st ? statusColors[st].dot : "#1a1a2e",
                            border: `1px solid ${s === st ? statusColors[st].dot : "#2a2a4a"}`,
                            color: s === st ? "#000" : "#555",
                            padding: "2px 6px", borderRadius: 3, cursor: "pointer",
                            fontSize: "9px", fontFamily: "inherit", letterSpacing: "0.05em",
                          }}>
                          {st.replace("-", " ")}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* PIPELINE TAB */}
        {activeTab === "pipeline" && !selectedPipeline && (
          <div>
            <div style={{ color: "#666", fontSize: "11px", letterSpacing: "0.1em", marginBottom: 16 }}>SELECT A PIPELINE STAGE</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 }}>
              {pipelines.map(p => (
                <div key={p.id}
                  onClick={() => setSelectedPipeline(p.id)}
                  style={{
                    background: "#111125",
                    border: "1px solid #1e1e3a",
                    borderLeft: `3px solid ${p.color}`,
                    borderRadius: 8, padding: "18px 14px", cursor: "pointer",
                    transition: "all 0.15s",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = "#161630"; e.currentTarget.style.borderColor = p.color; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "#111125"; e.currentTarget.style.borderColor = "#1e1e3a"; e.currentTarget.style.borderLeftColor = p.color; }}
                >
                  <div style={{ fontSize: "24px", marginBottom: 8 }}>{p.icon}</div>
                  <div style={{ color: p.color, fontSize: "10px", letterSpacing: "0.1em" }}>{p.code}</div>
                  <div style={{ color: "#ccc", fontWeight: "bold", fontSize: "14px", margin: "4px 0 8px" }}>{p.label}</div>
                  <div style={{ color: "#555", fontSize: "11px" }}>{p.steps.length} steps · Click to open</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "pipeline" && selectedPipeline && pipeline && (
          <div>
            {/* Back + header */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: 20 }}>
              <button onClick={() => setSelectedPipeline(null)} style={{
                background: "none", border: "1px solid #2a2a4a", color: "#666",
                padding: "4px 10px", borderRadius: 4, cursor: "pointer",
                fontFamily: "inherit", fontSize: "11px",
              }}>← Back</button>
              <span style={{ color: "#333" }}>|</span>
              <span style={{ color: pipeline.color, fontSize: "11px", letterSpacing: "0.1em" }}>{pipeline.code}</span>
              <span style={{ color: "#ccc", fontWeight: "bold" }}>{pipeline.icon} {pipeline.label}</span>
            </div>

            <div style={{
              background: "#111125", border: `1px solid ${pipeline.color}33`,
              borderLeft: `3px solid ${pipeline.color}`,
              borderRadius: 8, padding: "14px 16px", marginBottom: 20, fontSize: "12px", color: "#999",
            }}>
              <span style={{ color: pipeline.color, fontSize: "10px", letterSpacing: "0.1em" }}>OBJECTIVE — </span>
              {pipeline.objective}
            </div>

            {pipeline.tools && (
              <div style={{ display: "flex", gap: "8px", marginBottom: 20, flexWrap: "wrap" }}>
                {pipeline.tools.map(t => (
                  <div key={t} style={{
                    background: "#0f0f20", border: "1px solid #2a2a4a",
                    borderRadius: 4, padding: "5px 10px", fontSize: "11px", color: "#888",
                  }}>
                    🔧 {t}
                  </div>
                ))}
              </div>
            )}

            {/* Steps */}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {pipeline.steps.map((step, idx) => {
                const key = `${pipeline.id}-${step.id}`;
                const isExpanded = expandedStep === key;
                const totalChecks = step.checklist?.length || 0;
                const doneChecks = step.checklist?.filter((_, ci) => checkedItems[`${key}-${ci}`]).length || 0;
                const allDone = totalChecks > 0 && doneChecks === totalChecks;

                return (
                  <div key={key} style={{
                    background: allDone ? "#0d1a0d" : "#111125",
                    border: `1px solid ${allDone ? "#2a4a2a" : step.mandatory ? pipeline.color + "55" : "#1e1e3a"}`,
                    borderLeft: `3px solid ${allDone ? "#4CAF50" : step.mandatory ? pipeline.color : "#2a2a4a"}`,
                    borderRadius: 8, overflow: "hidden",
                  }}>
                    <div
                      onClick={() => setExpandedStep(isExpanded ? null : key)}
                      style={{
                        padding: "12px 14px", cursor: "pointer", display: "flex",
                        alignItems: "center", gap: "10px",
                      }}
                    >
                      <div style={{
                        width: 22, height: 22, borderRadius: "50%", flexShrink: 0,
                        background: allDone ? "#4CAF50" : "#1a1a2e",
                        border: `1px solid ${allDone ? "#4CAF50" : "#333"}`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: "10px", color: allDone ? "#000" : "#555",
                        fontWeight: "bold",
                      }}>
                        {allDone ? "✓" : (idx + 1)}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <span style={{ color: allDone ? "#4CAF50" : "#ccc", fontWeight: "bold", fontSize: "13px" }}>
                            {step.title}
                          </span>
                          {step.mandatory && (
                            <span style={{
                              background: pipeline.color + "22", color: pipeline.color,
                              fontSize: "9px", padding: "1px 5px", borderRadius: 3, letterSpacing: "0.08em",
                            }}>MANDATORY</span>
                          )}
                        </div>
                        {!isExpanded && (
                          <div style={{ color: "#555", fontSize: "11px", marginTop: 2 }}>{step.detail}</div>
                        )}
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        {totalChecks > 0 && (
                          <span style={{ color: allDone ? "#4CAF50" : "#555", fontSize: "10px" }}>
                            {doneChecks}/{totalChecks}
                          </span>
                        )}
                        <span style={{ color: "#444", fontSize: "12px" }}>{isExpanded ? "▲" : "▼"}</span>
                      </div>
                    </div>

                    {isExpanded && (
                      <div style={{ padding: "0 14px 14px 46px", borderTop: "1px solid #1e1e3a" }}>
                        <div style={{ paddingTop: 12, color: "#888", fontSize: "12px", marginBottom: 12, lineHeight: 1.6 }}>
                          {step.detail}
                        </div>

                        {step.rules && (
                          <div style={{ marginBottom: 12 }}>
                            <div style={{ color: "#555", fontSize: "10px", letterSpacing: "0.1em", marginBottom: 6 }}>RULES</div>
                            {step.rules.map((r, i) => (
                              <div key={i} style={{ color: "#777", fontSize: "11px", marginBottom: 3, paddingLeft: 8, borderLeft: "2px solid #2a2a4a" }}>
                                {r}
                              </div>
                            ))}
                          </div>
                        )}

                        {step.checklist && (
                          <div>
                            <div style={{ color: "#555", fontSize: "10px", letterSpacing: "0.1em", marginBottom: 6 }}>CHECKLIST</div>
                            {step.checklist.map((item, ci) => {
                              const ck = `${key}-${ci}`;
                              const checked = !!checkedItems[ck];
                              return (
                                <div key={ci}
                                  onClick={() => toggleCheck(ck)}
                                  style={{
                                    display: "flex", alignItems: "center", gap: "8px",
                                    padding: "5px 0", cursor: "pointer",
                                  }}>
                                  <div style={{
                                    width: 14, height: 14, borderRadius: 3, flexShrink: 0,
                                    background: checked ? "#4CAF50" : "#1a1a2e",
                                    border: `1px solid ${checked ? "#4CAF50" : "#333"}`,
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    fontSize: "9px", color: "#000",
                                  }}>
                                    {checked ? "✓" : ""}
                                  </div>
                                  <span style={{ color: checked ? "#4CAF50" : "#888", fontSize: "12px", textDecoration: checked ? "line-through" : "none" }}>
                                    {item}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Common mistakes */}
            <div style={{
              background: "#1a0f0f", border: "1px solid #3a1a1a", borderRadius: 8,
              padding: "14px", marginTop: 16,
            }}>
              <div style={{ color: "#f44336", fontSize: "10px", letterSpacing: "0.1em", marginBottom: 8 }}>⚠ COMMON MISTAKES</div>
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                {pipeline.mistakes.map((m, i) => (
                  <span key={i} style={{
                    background: "#2a1010", border: "1px solid #3a1a1a",
                    color: "#cc7777", fontSize: "11px", padding: "3px 8px", borderRadius: 4,
                  }}>{m}</span>
                ))}
              </div>
            </div>

            {pipeline.nextStep && (
              <div style={{ marginTop: 12, textAlign: "right" }}>
                <button
                  onClick={() => setSelectedPipeline(pipeline.nextStep)}
                  style={{
                    background: "#111125", border: `1px solid ${pipelines.find(p => p.id === pipeline.nextStep)?.color}`,
                    color: pipelines.find(p => p.id === pipeline.nextStep)?.color,
                    padding: "8px 16px", borderRadius: 6, cursor: "pointer",
                    fontFamily: "inherit", fontSize: "11px", letterSpacing: "0.08em",
                  }}>
                  Next Stage: {pipelines.find(p => p.id === pipeline.nextStep)?.label} →
                </button>
              </div>
            )}
          </div>
        )}

        {/* REFERENCE TAB */}
        {activeTab === "reference" && (
          <div>
            <div style={{ color: "#666", fontSize: "11px", letterSpacing: "0.1em", marginBottom: 16 }}>QUICK REFERENCE</div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div style={{ background: "#111125", border: "1px solid #1e1e3a", borderRadius: 8, padding: 16 }}>
                <div style={{ color: "#4FC3F7", fontSize: "10px", letterSpacing: "0.1em", marginBottom: 10 }}>PIPELINE SEQUENCE</div>
                {pipelines.map((p, i) => (
                  <div key={p.id} style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: 8 }}>
                    <span style={{ color: p.color, fontSize: "11px", minWidth: 20 }}>{p.code}</span>
                    <span style={{ fontSize: "12px" }}>{p.icon}</span>
                    <span style={{ color: "#aaa", fontSize: "12px" }}>{p.label}</span>
                    {i < pipelines.length - 1 && <span style={{ color: "#333", marginLeft: "auto" }}>↓</span>}
                  </div>
                ))}
              </div>

              <div style={{ background: "#111125", border: "1px solid #1e1e3a", borderRadius: 8, padding: 16 }}>
                <div style={{ color: "#FFB74D", fontSize: "10px", letterSpacing: "0.1em", marginBottom: 10 }}>KEY TOOLS</div>
                {[
                  { tool: "Clay", use: "ICP enrichment & validation" },
                  { tool: "NeverBounce", use: "Email list verification" },
                  { tool: "Lemlist", use: "Campaign sending & sequences" },
                  { tool: "Zapmail", use: "Initial inbox warmup" },
                  { tool: "Lemwarm", use: "Ongoing warmup interactions" },
                ].map(({ tool, use }) => (
                  <div key={tool} style={{ marginBottom: 7, display: "flex", gap: "8px" }}>
                    <span style={{ color: "#FFB74D", fontSize: "12px", minWidth: 90 }}>{tool}</span>
                    <span style={{ color: "#555", fontSize: "12px" }}>{use}</span>
                  </div>
                ))}
              </div>

              <div style={{ background: "#111125", border: "1px solid #1e1e3a", borderRadius: 8, padding: 16 }}>
                <div style={{ color: "#80CBC4", fontSize: "10px", letterSpacing: "0.1em", marginBottom: 10 }}>CRITICAL RULES</div>
                {[
                  "Never launch without client approval",
                  "Never send to unvalidated lists",
                  "Never use the client's main domain",
                  "Never skip warmup phase",
                  "Never define ICP blindly — align with Sales",
                  "Never scale failing campaigns",
                  "Never spike sending volume suddenly",
                ].map((rule, i) => (
                  <div key={i} style={{ display: "flex", gap: "6px", marginBottom: 5 }}>
                    <span style={{ color: "#f44336", fontSize: "11px" }}>✗</span>
                    <span style={{ color: "#888", fontSize: "11px" }}>{rule}</span>
                  </div>
                ))}
              </div>

              <div style={{ background: "#111125", border: "1px solid #1e1e3a", borderRadius: 8, padding: 16 }}>
                <div style={{ color: "#CE93D8", fontSize: "10px", letterSpacing: "0.1em", marginBottom: 10 }}>PERFORMANCE THRESHOLDS</div>
                {[
                  { metric: "Bounce Rate", target: "< 3%", note: "Pause if exceeded" },
                  { metric: "Warmup Duration", target: "2–3 weeks", note: "Do not rush" },
                  { metric: "Email Length", target: "50–120 words", note: "Per email in sequence" },
                  { metric: "Sequence Length", target: "3–5 emails", note: "Spaced 2–4 days apart" },
                  { metric: "Inboxes per Domain", target: "2–3 max", note: "Scale with domains" },
                  { metric: "Warmup Day 1–3", target: "5–10 emails/day", note: "Per inbox" },
                ].map(({ metric, target, note }) => (
                  <div key={metric} style={{ marginBottom: 8 }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ color: "#aaa", fontSize: "11px" }}>{metric}</span>
                      <span style={{ color: "#CE93D8", fontSize: "11px", fontWeight: "bold" }}>{target}</span>
                    </div>
                    <div style={{ color: "#444", fontSize: "10px" }}>{note}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
