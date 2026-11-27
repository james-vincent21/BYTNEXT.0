"use client";

import { useEffect, useRef, useState } from "react";
import {
  LuBell,
  LuBatteryFull,
  LuCalendarDays,
  LuCheck,
  LuCircle,
  LuFolderKanban,
  LuSignal,
  LuWifi,
} from "react-icons/lu";

type PhoneTab = "Today" | "Projects" | "Updates";

const tasks = [
  ["Design review", "10:00 · Product team"],
  ["Sprint planning", "14:30 · Engineering"],
  ["Client check-in", "16:00 · Studio North"],
  ["Review deployment", "Tomorrow · Infrastructure"],
  ["Prepare launch notes", "Tomorrow · Product team"],
  ["Review analytics", "Wednesday · Growth team"],
];

export default function PhoneDemo() {
  const [activeTab, setActiveTab] = useState<PhoneTab>("Today");
  const [taskDone, setTaskDone] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const userInteracting = useRef(false);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (activeTab !== "Today" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const viewport = scrollRef.current;
    if (!viewport) return;
    let frame = 0;
    let lastTime = 0;
    let direction = 1;

    const animateScroll = (time: number) => {
      if (lastTime && !userInteracting.current) {
        const maxScroll = viewport.scrollHeight - viewport.clientHeight;
        if (maxScroll > 0) {
          const step = Math.min((time - lastTime) * 0.012, 2);
          viewport.scrollTop += direction * step;
          if (viewport.scrollTop >= maxScroll - 1) direction = -1;
          if (viewport.scrollTop <= 1) direction = 1;
        }
      }
      lastTime = time;
      frame = requestAnimationFrame(animateScroll);
    };

    frame = requestAnimationFrame(animateScroll);
    return () => {
      cancelAnimationFrame(frame);
      if (resumeTimer.current) clearTimeout(resumeTimer.current);
    };
  }, [activeTab]);

  function pauseAutoScroll() {
    userInteracting.current = true;
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => { userInteracting.current = false; }, 7000);
  }

  function selectTab(tab: PhoneTab) {
    pauseAutoScroll();
    setActiveTab(tab);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }

  return (
    <div className="iphone16" aria-label="Interactive iPhone 16 workspace demo">
      <div className="iphone-screen">
        <div className="iphone-status">
          <span>9:41</span>
          <span className="phone-status-icons"><LuSignal /><LuWifi /><LuBatteryFull /></span>
        </div>
        <div className="dynamic-island" />
        <div className="phone-scroll" ref={scrollRef} onWheel={pauseAutoScroll} onTouchStart={pauseAutoScroll} onPointerDown={pauseAutoScroll}>
          {activeTab === "Today" && (
            <>
              <div className="phone-workspace">TODAY <span>WORKSPACE</span></div>
              <h3>Your day,<br />in focus.</h3>
              <div className="phone-agenda-label">UP NEXT <span>6 ITEMS</span></div>
              {tasks.map(([title, detail], index) => (
                <div className="phone-agenda-item" key={title}>
                  <span className="phone-agenda-dot">{index === 0 && taskDone ? <LuCheck /> : <LuCircle />}</span>
                  <span><strong>{title}</strong><small>{detail}</small></span>
                </div>
              ))}
              <button className={`phone-complete ${taskDone ? "is-complete" : ""}`} onClick={() => { pauseAutoScroll(); setTaskDone(!taskDone); }}>
                {taskDone ? "Task completed" : "Mark next task done"}<LuCheck aria-hidden="true" />
              </button>
            </>
          )}
          {activeTab === "Projects" && (
            <>
              <div className="phone-workspace">WORKSPACE <span>PROJECTS</span></div>
              <h3>Work in<br />progress.</h3>
              <div className="phone-agenda-label">ACTIVE PROJECTS <span>03</span></div>
              {[
                ["Customer portal", "Design · 72%"],
                ["Analytics platform", "Build · 48%"],
                ["Mobile experience", "Discovery · 24%"],
              ].map(([name, detail], index) => <div className="phone-project" key={name}><div><strong>{name}</strong><small>{detail}</small></div><span className="phone-project-progress"><i style={{ width: `${[72, 48, 24][index]}%` }} /></span></div>)}
            </>
          )}
          {activeTab === "Updates" && (
            <>
              <div className="phone-workspace">WORKSPACE <span>UPDATES</span></div>
              <h3>What’s<br />happening.</h3>
              <div className="phone-agenda-label">RECENT UPDATES <span>4 NEW</span></div>
              {[
                ["Deployment completed", "Payments API · 9:32"],
                ["Design approved", "Mobile experience · 8:50"],
                ["Project updated", "Customer portal · 8:14"],
                ["Build passed", "Web application · 7:45"],
              ].map(([title, detail]) => <div className="phone-agenda-item" key={title}><span className="phone-activity-mark"><LuCheck /></span><span><strong>{title}</strong><small>{detail}</small></span></div>)}
            </>
          )}
        </div>
        <nav className="phone-tabbar" aria-label="Demo app navigation">
          {([
            ["Today", LuCalendarDays],
            ["Projects", LuFolderKanban],
            ["Updates", LuBell],
          ] as const).map(([tab, Icon]) => (
            <button className={activeTab === tab ? "active" : ""} key={tab} onClick={() => selectTab(tab)} aria-pressed={activeTab === tab}>
              <Icon aria-hidden="true" /><span>{tab}</span>
            </button>
          ))}
        </nav>
        <div className="phone-home-indicator" />
      </div>
    </div>
  );
}
