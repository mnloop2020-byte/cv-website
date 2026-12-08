import type { ReactNode } from "react";
import type { Project } from "../data/projects.ts";
import { assetUrl } from "../data/asset.ts";

function BrowserFrame({ children }: { children: ReactNode }) {
  return (
    <div className="frame">
      <div className="fbar" aria-hidden="true"><i /><i /><i /></div>
      {children}
    </div>
  );
}

/** Temporary drawn phone UI for AI Business Manager, until real screenshots arrive. */
function BusinessPhone() {
  return (
    <div className="phone" aria-hidden="true">
      <div className="scr">
        <div className="ph">مبيعات اليوم<b>12,450 SAR</b></div>
        <div className="r"><span>فاتورة #1042</span><em>4,250</em></div>
        <div className="r"><span>فاتورة #1041</span><em>1,980</em></div>
        <div className="r"><span>شراء #318</span><em>12,600</em></div>
        <div className="r"><span>زيت زيتون 1 لتر</span><em className="w">4 متبقي</em></div>
        <div className="r"><span>مرتجع #57</span><em>-320</em></div>
      </div>
    </div>
  );
}

/** Temporary drawn dashboard for AI CFO System, until real dashboard screenshots arrive. */
function CfoDashboard() {
  const bars = [38, 52, 45, 68, 60, 82, 74, 92];
  return (
    <BrowserFrame>
      <div className="dash" aria-hidden="true">
        <div className="kp"><div>Revenue<b>$84.2k</b></div><div>Runway<b>7.5 mo</b></div><div>Unpaid<b>12</b></div></div>
        <div className="ch">{bars.map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
        <div className="ag">Cash Flow Agent · Collecting 12 unpaid invoices adds 1.4 months of runway.</div>
      </div>
    </BrowserFrame>
  );
}

export default function ProjectVisual({ project }: { project: Project }) {
  const v = project.visual;
  if (!v) return null;
  if (v.kind === "phone") return <BusinessPhone />;
  if (v.kind === "dashboard") return <CfoDashboard />;
  const main = (
    <BrowserFrame>
      <img src={assetUrl(v.src)} alt={project.title} loading="lazy" />
    </BrowserFrame>
  );
  if (!v.overlay) return main;
  // Two windows: a second page tilted behind the main screenshot.
  return (
    <div className="duo">
      <div className="duo-back" aria-hidden="true">
        <BrowserFrame><img src={assetUrl(v.overlay)} alt="" loading="lazy" /></BrowserFrame>
      </div>
      <div className="duo-front">{main}</div>
    </div>
  );
}
