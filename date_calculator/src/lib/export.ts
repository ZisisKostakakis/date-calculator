import { jsPDF } from "jspdf";
import type { Pair, CalculateResponse } from "@/types";

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

interface ExportConfig {
  anchorMonth: number;
  anchorDay: number;
  minDays: number;
  mergeOverlaps: boolean;
  showHeatmap: boolean;
  pairsForCalc: Pair[];
}

export function exportPDF(result: CalculateResponse, config: ExportConfig) {
  const { anchorMonth, anchorDay, minDays, mergeOverlaps, showHeatmap, pairsForCalc } = config;
  const years = Object.keys(result.totals || {}).sort();
  const sum = years.reduce((acc, y) => acc + (result.totals?.[y] || 0), 0);
  const avg = years.length ? Math.round(sum / years.length) : 0;

  const formatDate = (dateStr: string) => {
    const [y, m, d] = dateStr.split("-");
    return `${monthNames[parseInt(m, 10) - 1]} ${parseInt(d, 10)}, ${y}`;
  };

  const formatNumber = (num: number) => num.toLocaleString();

  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  const maxWidth = pageWidth - 2 * margin;
  let yPos = 30;
  const lineHeight = 8;

  const addText = (text: string, fontSize = 12, isBold = false) => {
    if (yPos > 270) {
      doc.addPage();
      yPos = 30;
    }
    doc.setFontSize(fontSize);
    doc.setFont("helvetica", isBold ? "bold" : "normal");
    const lines = doc.splitTextToSize(text, maxWidth);
    doc.text(lines, margin, yPos);
    yPos += lines.length * lineHeight + 3;
  };

  addText("Date Calculator Results", 18, true);
  addText(`Generated: ${new Date().toLocaleString()}`, 10);
  yPos += 5;

  addText("Configuration", 14, true);
  addText(`Anchor Period: ${monthNames[anchorMonth - 1]} ${anchorDay}`);
  addText(`Threshold: ${formatNumber(minDays)} days per period`);
  addText(`Merge Overlaps: ${mergeOverlaps ? "Yes" : "No"}`);
  addText(`Show Heatmap: ${showHeatmap ? "Yes" : "No"}`);
  yPos += 5;

  addText("Date Ranges", 14, true);
  if (pairsForCalc.length === 0) {
    addText("(No date ranges specified)");
  } else {
    pairsForCalc.forEach((p, idx) => {
      addText(`${idx + 1}. ${p.start} to ${p.end}`);
      addText(`   ${formatDate(p.start)} to ${formatDate(p.end)}`, 10);
    });
  }
  yPos += 5;

  if (result.errors && result.errors.length > 0) {
    addText("Errors", 14, true);
    result.errors.forEach((err, idx) => {
      addText(`${idx + 1}. ${err}`);
    });
    yPos += 5;
  }

  addText("Summary", 14, true);
  const statusText = result.overall_pass ? "PASS" : "FAIL";
  addText(`Overall Status: ${statusText}`, 12, true);
  addText(`Requirement: \u2265 ${formatNumber(minDays)} days per period`, 10);
  addText(`Total Days: ${formatNumber(sum)}`);
  addText(`Average per Period: ${formatNumber(avg)} days`);
  addText(`Periods Tracked: ${formatNumber(years.length)}`);
  yPos += 5;

  if (years.length > 0) {
    addText("Period Breakdown", 14, true);
    years.forEach((y, idx) => {
      const d = result.totals[y];
      const endYear = parseInt(y.split("-")[1], 10);
      const isLeap =
        endYear % 4 === 0 && (endYear % 100 !== 0 || endYear % 400 === 0);
      const denom = isLeap ? 366 : 365;
      const pct = Math.round((d / denom) * 100);
      const pass = result.passes && result.passes[y];
      const heat =
        result.heatmap && result.heatmap[y]
          ? new Set<string>(result.heatmap[y])
          : undefined;

      const periodLabel = `${monthNames[anchorMonth - 1]} ${y}`;
      const periodStatus = pass ? "PASS" : "FAIL";

      addText(`Period ${idx + 1}: ${periodLabel}`, 12, true);
      addText(`Status: ${periodStatus}`);
      addText(`Days: ${d} / ${denom} (${pct}%)`);

      if (heat && showHeatmap) {
        const heatDates = Array.from(heat).sort();
        addText(`Active Dates: ${heatDates.length} days`, 10);
        if (heatDates.length <= 15) {
          addText(`Dates: ${heatDates.join(", ")}`, 9);
        } else {
          const firstFew = heatDates.slice(0, 5).join(", ");
          const lastFew = heatDates.slice(-5).join(", ");
          addText(`Dates: ${firstFew} ... ${lastFew}`, 9);
          addText(`(showing first and last 5 of ${heatDates.length} dates)`, 9);
        }
      }
      yPos += 3;
    });
  }

  doc.save(
    `date-calculator-results-${new Date().toISOString().split("T")[0]}.pdf`
  );
}

export function exportToMarkdown(pairs: Pair[], totals: Record<string, number>): string {
  const years = Object.keys(totals).sort();
  const rows = years.map((y) => `| ${y} | ${totals[y]} |`);
  return ["| Period | Days |", "| --- | --- |", ...rows].join("\n");
}

export function exportCSV(result: CalculateResponse, minDays: number) {
  const years = Object.keys(result.totals || {}).sort();
  const rows: string[] = ["Period,Days,Total Days in Period,Percentage,Pass/Fail"];

  for (const y of years) {
    const d = result.totals[y];
    const endYear = parseInt(y.split("-")[1], 10);
    const isLeap =
      endYear % 4 === 0 && (endYear % 100 !== 0 || endYear % 400 === 0);
    const denom = isLeap ? 366 : 365;
    const pct = Math.round((d / denom) * 100);
    const pass = result.passes && result.passes[y] ? "Pass" : "Fail";
    rows.push(`${y},${d},${denom},${pct}%,${pass}`);
  }

  const sum = years.reduce((acc, y) => acc + (result.totals?.[y] || 0), 0);
  const avg = years.length ? Math.round(sum / years.length) : 0;
  rows.push("");
  rows.push(`Total,,,,${sum} days`);
  rows.push(`Average,,,,${avg} days/period`);
  rows.push(`Threshold,,,,${minDays} days`);
  rows.push(`Overall,,,,${result.overall_pass ? "PASS" : "FAIL"}`);

  const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `date-calculator-results-${new Date().toISOString().split("T")[0]}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
