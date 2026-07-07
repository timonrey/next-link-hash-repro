"use client";

import { useEffect, useRef, useState } from "react";

const panelStyle = {
  position: "sticky",
  top: 0,
  zIndex: 20,
  background: "#111827",
  color: "#f9fafb",
  padding: "16px",
  borderBottom: "1px solid #374151",
};

const codeStyle = {
  display: "block",
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
  fontFamily: "ui-monospace, SFMono-Regular, monospace",
  fontSize: "12px",
  lineHeight: 1.5,
};

const listStyle = {
  margin: "12px 0 0",
  paddingLeft: "20px",
  maxHeight: "180px",
  overflow: "auto",
};

const getLocationSnapshot = () => {
  if (typeof window === "undefined") {
    return "";
  }

  return window.location.href;
};

export default function UrlDebugger() {
  const [currentUrl, setCurrentUrl] = useState("");
  const [events, setEvents] = useState([]);
  const eventCounter = useRef(0);

  useEffect(() => {
    const updateUrl = () => {
      setCurrentUrl(getLocationSnapshot());
    };

    const logEvent = (label) => {
      eventCounter.current += 1;
      setEvents((previousEvents) =>
        [
          {
            id: eventCounter.current,
            message: `${new Date().toISOString()} ${label} -> ${getLocationSnapshot()}`,
          },
          ...previousEvents,
        ].slice(0, 12),
      );
      updateUrl();
    };

    const deferLogEvent = (label) => {
      queueMicrotask(() => {
        logEvent(label);
      });
    };

    updateUrl();
    logEvent("mount");

    const originalPushState = window.history.pushState.bind(window.history);
    const originalReplaceState = window.history.replaceState.bind(
      window.history,
    );

    window.history.pushState = function pushState(state, unused, url) {
      const result = originalPushState(state, unused, url);
      deferLogEvent(`pushState(${String(url)})`);
      return result;
    };

    window.history.replaceState = function replaceState(state, unused, url) {
      const result = originalReplaceState(state, unused, url);
      deferLogEvent(`replaceState(${String(url)})`);
      return result;
    };

    const onHashChange = () => deferLogEvent("hashchange");
    const onPopState = () => deferLogEvent("popstate");

    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("popstate", onPopState);

    return () => {
      window.history.pushState = originalPushState;
      window.history.replaceState = originalReplaceState;
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  return (
    <aside style={panelStyle}>
      <strong>URL debugger</strong>
      <span style={codeStyle}>{currentUrl}</span>
      <ol style={listStyle}>
        {events.map((eventItem) => (
          <li key={eventItem.id} style={codeStyle}>
            {eventItem.message}
          </li>
        ))}
      </ol>
    </aside>
  );
}
