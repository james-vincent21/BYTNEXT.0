"use client";

import { useState } from "react";

type ProxyType = "Residential" | "Datacenter" | "Mobile";
type SessionMode = "Rotating" | "Sticky";

const hostByType: Record<ProxyType, string> = {
  Residential: "residential.proxy.bytnext.example:8000",
  Datacenter: "datacenter.proxy.bytnext.example:8000",
  Mobile: "mobile.proxy.bytnext.example:8000",
};

export default function ProxyPreview() {
  const [proxyType, setProxyType] = useState<ProxyType>("Residential");
  const [session, setSession] = useState<SessionMode>("Rotating");

  return (
    <div className="proxy-console">
      <div className="proxy-console-title">BytNext <span>/</span> Proxies</div>
      <p className="proxy-console-caption">CONNECTION PREVIEW</p>
      <div className="proxy-controls">
        <label>PROXY TYPE
          <select value={proxyType} onChange={(event) => setProxyType(event.target.value as ProxyType)}>
            <option>Residential</option><option>Datacenter</option><option>Mobile</option>
          </select>
        </label>
        <label>SESSION
          <select value={session} onChange={(event) => setSession(event.target.value as SessionMode)}>
            <option>Rotating</option><option>Sticky</option>
          </select>
        </label>
      </div>
      <div className="proxy-endpoint">
        <span>EXAMPLE ENDPOINT</span>
        <strong>{hostByType[proxyType]}</strong>
        <small>AUTHENTICATED CONNECTION <i>/</i> USERNAME + PASSWORD <i>/</i> {session.toUpperCase()} SESSION</small>
      </div>
      <p className="proxy-console-note">Illustrative configuration. Endpoint and options depend on your plan.</p>
    </div>
  );
}
