export interface PortfolioPdfPayload {
  name: string;
  headline: string;
  email?: string;
  github?: string;
  linkedin?: string;
  streakDays: number;
  hoursLogged: number;
  roadmaps: Array<{ title: string; done: number; total: number; pct: number }>;
  certifications: Array<{ name: string; provider: string; status: string }>;
  projects: Array<{ title: string; status: string; done: number; total: number; url?: string }>;
}

/**
 * Generates a crisp, executive 1-page (auto-paginating) vector PDF proof portfolio
 * directly in the browser using dynamically imported jsPDF (zero server cost!).
 */
export async function downloadPortfolioPdf(payload: PortfolioPdfPayload): Promise<void> {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "pt", format: "a4" });

  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 42;
  const contentW = pageW - margin * 2;
  let y = 0;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageH - 56) {
      doc.addPage();
      y = 48;
    }
  };

  // Top dark branded header banner
  doc.setFillColor(15, 23, 42); // slate-900
  doc.rect(0, 0, pageW, 118, "F");
  doc.setFillColor(253, 224, 71); // yellow-300 accent strip
  doc.rect(0, 118, pageW, 5, "F");

  doc.setTextColor(253, 224, 71);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("PARALLELLEARN  ·  PROOF OF READINESS PORTFOLIO  ·  WWW.TECHNOPIE.IN", margin, 30);

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text(payload.name || "ParallelLearn Learner", margin, 62);

  doc.setTextColor(199, 210, 254); // indigo-200
  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  doc.text(payload.headline || "Career-Ready Learner", margin, 82);

  const contacts = [payload.email, payload.github, payload.linkedin].filter(Boolean).join("   |   ");
  if (contacts) {
    doc.setTextColor(203, 213, 225);
    doc.setFontSize(8.5);
    doc.text(contacts.slice(0, 120), margin, 102);
  }

  y = 148;

  // KPI strip
  const kpis = [
    { label: "STUDY STREAK", value: `${payload.streakDays} days` },
    { label: "HOURS LOGGED", value: `${payload.hoursLogged} hrs` },
    { label: "ACTIVE ROADMAPS", value: String(payload.roadmaps.length) },
    { label: "PROJECTS", value: String(payload.projects.length) },
    { label: "CERTS", value: String(payload.certifications.length) },
  ];
  const cardGap = 8;
  const cardW = (contentW - cardGap * (kpis.length - 1)) / kpis.length;

  kpis.forEach((k, i) => {
    const x = margin + i * (cardW + cardGap);
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(x, y, cardW, 48, 6, 6, "FD");
    doc.setTextColor(15, 23, 42);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text(k.value, x + cardW / 2, y + 24, { align: "center" });
    doc.setTextColor(100, 116, 139);
    doc.setFontSize(6.5);
    doc.text(k.label, x + cardW / 2, y + 38, { align: "center" });
  });

  y += 74;

  // Section helper
  const drawSectionTitle = (title: string) => {
    ensureSpace(34);
    doc.setTextColor(79, 70, 229);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text(title.toUpperCase(), margin, y);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(1);
    doc.line(margin, y + 5, pageW - margin, y + 5);
    y += 22;
  };

  // Roadmaps section
  drawSectionTitle("Roadmap Mastery");
  if (payload.roadmaps.length === 0) {
    doc.setTextColor(100, 116, 139);
    doc.setFont("helvetica", "italic");
    doc.setFontSize(9.5);
    doc.text("No roadmap topics completed yet — start tracking at parallelskills.vercel.app/roadmaps", margin, y);
    y += 24;
  } else {
    for (const rm of payload.roadmaps) {
      ensureSpace(36);
      doc.setTextColor(15, 23, 42);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10.5);
      doc.text(rm.title, margin, y);
      doc.setTextColor(5, 150, 105);
      doc.setFontSize(9.5);
      doc.text(`${rm.done}/${rm.total} (${rm.pct}%)`, pageW - margin, y, { align: "right" });

      // Progress bar
      doc.setFillColor(226, 232, 240);
      doc.roundedRect(margin, y + 6, contentW, 6, 3, 3, "F");
      const fillW = Math.max(6, (contentW * Math.min(100, rm.pct)) / 100);
      doc.setFillColor(16, 185, 129);
      doc.roundedRect(margin, y + 6, fillW, 6, 3, 3, "F");
      y += 28;
    }
  }

  y += 10;

  // Projects section
  drawSectionTitle("Shipped & Active Projects");
  if (payload.projects.length === 0) {
    doc.setTextColor(100, 116, 139);
    doc.setFont("helvetica", "italic");
    doc.setFontSize(9.5);
    doc.text("No projects tracked yet — explore guided briefs at parallelskills.vercel.app/projects", margin, y);
    y += 24;
  } else {
    for (const proj of payload.projects) {
      ensureSpace(proj.url ? 48 : 36);
      doc.setFillColor(248, 250, 252);
      doc.setDrawColor(203, 213, 225);
      const boxH = proj.url ? 42 : 32;
      doc.roundedRect(margin, y - 12, contentW, boxH, 5, 5, "FD");

      doc.setTextColor(15, 23, 42);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.text(proj.title, margin + 10, y + 2);

      doc.setTextColor(79, 70, 229);
      doc.setFontSize(8.5);
      doc.text(
        `${proj.status.toUpperCase()}  ·  ${proj.done}/${proj.total} milestones`,
        pageW - margin - 10,
        y + 2,
        { align: "right" }
      );

      if (proj.url) {
        doc.setTextColor(71, 85, 105);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);
        doc.textWithLink(proj.url.slice(0, 88), margin + 10, y + 18, { url: proj.url });
      }
      y += boxH + 8;
    }
  }

  y += 10;

  // Certifications section
  drawSectionTitle("Certifications & Credentials");
  if (payload.certifications.length === 0) {
    doc.setTextColor(100, 116, 139);
    doc.setFont("helvetica", "italic");
    doc.setFontSize(9.5);
    doc.text("No certifications tracked yet — browse guides at parallelskills.vercel.app/certifications", margin, y);
    y += 24;
  } else {
    for (const cert of payload.certifications) {
      ensureSpace(26);
      doc.setTextColor(15, 23, 42);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.5);
      const titleLines = doc.splitTextToSize(`${cert.name} (${cert.provider})`, contentW - 90);
      doc.text(titleLines, margin, y);
      doc.setTextColor(5, 150, 105);
      doc.setFontSize(8.5);
      doc.text(cert.status.toUpperCase(), pageW - margin, y, { align: "right" });
      y += titleLines.length * 12 + 8;
    }
  }

  // Branded footer on every page
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, pageH - 36, pageW - margin, pageH - 36);
    doc.setTextColor(100, 116, 139);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.text(
      `Generated ${new Date().toLocaleDateString("en-IN")}  ·  ParallelLearn by Technopie Consultant Pvt. Ltd.  ·  www.technopie.in`,
      margin,
      pageH - 22
    );
    doc.text(`Page ${p} / ${totalPages}`, pageW - margin, pageH - 22, { align: "right" });
  }

  const safeSlug = (payload.name || "learner")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  doc.save(`${safeSlug || "learner"}-parallellearn-portfolio.pdf`);
}
