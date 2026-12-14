import React from "react";
import { formatDistanceToNow } from "date-fns";
import { Server } from "lucide-react";
import {
  getControllerDisplayStatus,
  type ClusterController,
} from "@/lib/clusterControllerStatus";

interface ClusterControllersDashboardProps {
  controllers: ClusterController[];
}

const STATUS_STYLES = {
  active: {
    label: "Active",
    className: "bg-emerald-500/20 text-ds-success border-emerald-500/30",
  },
  standby: {
    label: "Standby",
    className: "bg-ds-brand/20 text-ds-link border-ds-focus/30",
  },
  stale: {
    label: "Stale",
    className: "bg-amber-500/20 text-ds-warning border-amber-500/30",
  },
} as const;

function formatHeartbeat(lastHeartbeat: string | null): string {
  if (!lastHeartbeat) {
    return "Never";
  }

  const date = new Date(lastHeartbeat);
  if (Number.isNaN(date.getTime())) {
    return "Unknown";
  }

  return formatDistanceToNow(date, { addSuffix: true });
}

const ClusterControllersDashboard: React.FC<ClusterControllersDashboardProps> = ({
  controllers,
}) => {
  const activeCount = controllers.filter((controller) => controller.isActive)
    .length;

  if (controllers.length === 0) {
    return (
      <div className="bg-ds-surface-raised backdrop-blur-sm border border-ds-border/50 rounded-2xl p-6 shadow-2xl w-full h-full flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-teal-600 rounded-lg flex items-center justify-center">
              <Server className="w-6 h-6 text-ds-text" strokeWidth={2} />
            </div>
            <h1 className="text-2xl font-bold text-ds-text">
              Cluster Controllers
            </h1>
          </div>
        </div>
        <div className="flex items-center justify-center h-48">
          <div className="text-center">
            <Server
              className="w-16 h-16 text-ds-text-muted mx-auto mb-4"
              strokeWidth={1.5}
            />
            <p className="text-ds-text-muted text-lg mb-2">
              No cluster controllers registered
            </p>
            <p className="text-ds-text-subtle text-sm">
              No controller instances are currently registered in the cluster
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-ds-surface-raised backdrop-blur-sm border border-ds-border/50 rounded-2xl p-6 shadow-2xl w-full h-full flex flex-col hover:bg-ds-surface-raised transition-all duration-300">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-teal-600 rounded-lg flex items-center justify-center">
            <Server className="w-6 h-6 text-ds-text" strokeWidth={2} />
          </div>
          <h1 className="text-2xl font-bold text-ds-text">
            Cluster Controllers
          </h1>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-ds-text">
            {controllers.length}
          </div>
          <div className="text-sm text-ds-text-muted">
            {activeCount} active
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b border-ds-border/50 text-left text-ds-text-muted">
              <th className="py-3 pr-4 font-medium">Host</th>
              <th className="py-3 pr-4 font-medium">Status</th>
              <th className="py-3 font-medium">Last Heartbeat</th>
            </tr>
          </thead>
          <tbody>
            {controllers.map((controller) => {
              const status = getControllerDisplayStatus(controller);
              const statusStyle = STATUS_STYLES[status];

              return (
                <tr
                  key={controller.uuid}
                  className="border-b border-ds-border/30 last:border-b-0"
                >
                  <td className="py-3 pr-4 text-ds-text">
                    {controller.host || "—"}
                  </td>
                  <td className="py-3 pr-4">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusStyle.className}`}
                    >
                      {statusStyle.label}
                    </span>
                  </td>
                  <td className="py-3 text-ds-text-muted">
                    {formatHeartbeat(controller.lastHeartbeat)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ClusterControllersDashboard;
