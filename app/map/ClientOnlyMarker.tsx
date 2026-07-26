

"use client";

import { Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { getCategoryColor } from "@/lib/utils";
import { Issue } from "@/types";

interface ClientOnlyMarkerProps {
  issue: Issue;
  onClick: () => void;
}

const getMarkerSize = (severity: string): number => {
  switch (severity) {
    case "critical": return 40;
    case "high": return 34;
    case "medium": return 30;
    default: return 26;
  }
};

export function ClientOnlyMarker({ issue, onClick }: ClientOnlyMarkerProps) {
  const createCustomIcon = (color: string, size: number = 32) =>
    L.divIcon({
      className: "custom-div-icon",
      html: `<div style="position: relative;">
        <div style="
          background-color: ${color};
          width: ${size}px;
          height: ${size}px;
          border-radius: 50% 50% 50% 0;
          border: 3px solid white;
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
          transform: rotate(-45deg);
          display: flex;
          align-items: center;
          justify-content: center;
        ">
          <div style="
            width: ${size * 0.35}px;
            height: ${size * 0.35}px;
            background-color: white;
            border-radius: 50%;
            transform: rotate(45deg);
          "></div>
        </div>
      </div>`,
      iconSize: [size, size],
      iconAnchor: [size / 2, size],
      popupAnchor: [0, -size],
    });

  return (
    <Marker
      position={[issue.gpsCoordinates.lat, issue.gpsCoordinates.lng]}
      icon={createCustomIcon(getCategoryColor(issue.category), getMarkerSize(issue.severity))}
      eventHandlers={{ click: onClick }}
    >
      <Popup>
        <div className="p-1 min-w-[180px]">
          <p className="font-semibold text-sm text-gray-900 dark:text-white mb-1">
            {issue.trackingId}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400 capitalize mb-1">
            {issue.category.replace(/_/g, " ")}
          </p>
          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
            issue.status === 'resolved' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 
            issue.status === 'in_progress' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' : 
            'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
          }`}>
            {issue.status.replace(/_/g, " ")}
          </span>
        </div>
      </Popup>
    </Marker>
  );
}