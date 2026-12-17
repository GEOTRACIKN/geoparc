import React, { FormEvent, useEffect, useState } from "react";
import type { ReportHistoryRow } from "./ReportHistoryTable";

const url = (process.env.REACT_APP_BACKEND_URL || "").replace(/\/$/, "") + "/api/geop/reports/mission";

async function request(path: string, options?: RequestInit) {
  const response = await fetch(url + path, { ...options, credentials: "include" });
  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.message || "Le rapport mission est indisponible.");
  }
  return response;
}

export default function MissionReportPanel({ onCreated, onBusy }: {
  onCreated: (report: ReportHistoryRow) => void;
  onBusy: (busy: boolean) => void;
}) {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [subParkId, setSubParkId] = useState("");
  const [parks, setParks] = useState<{ id: number; name: string }[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    request("/sub-parks").then((response) => response.json()).then(({ list }) => setParks(list))
      .catch((failure: Error) => setError(failure.message));
  }, []);

  async function generate(event: FormEvent) {
    event.preventDefault();
    setError("");
    onBusy(true);
    try {
      const response = await request("", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fromDate, toDate, subParkId: subParkId ? Number(subParkId) : null, format: "xlsx" }),
      });
      const file = await response.blob();
      onCreated({
        id_report: Date.now(),
        report_key: "missions_report",
        report_name: "Rapport missions",
        category: "Missions",
        parameters_json: { fromDate, toDate, subPark: parks.find((park) => String(park.id) === subParkId)?.name ?? "Tous" },
        format: "Excel",
        status: "completed",
        file_url: URL.createObjectURL(file),
        created_at: new Date().toISOString(),
        username: localStorage.getItem("Geopusername"),
      });
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Erreur de génération.");
    } finally {
      onBusy(false);
    }
  }

  return (
    <form id="mission-report-form" onSubmit={generate}>
      {error && <p role="alert">{error}</p>}
      <div className="d-flex flex-wrap gap-2 align-items-end">
        <label>Du<input className="form-control" type="date" required value={fromDate}
          onChange={(event) => setFromDate(event.target.value)} /></label>
        <label>Au<input className="form-control" type="date" required min={fromDate} value={toDate}
          onChange={(event) => setToDate(event.target.value)} /></label>
        <label>Sous-parc<select className="form-select" value={subParkId}
          onChange={(event) => setSubParkId(event.target.value)}>
          <option value="">Tous</option>
          {parks.map((park) => <option key={park.id} value={park.id}>{park.name}</option>)}
        </select></label>
      </div>
    </form>
  );
}
