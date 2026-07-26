import { Badge } from "./badge";
import { getStatusLabel } from "@/lib/utils";

interface StatusBadgeProps {
  status: string;
  className?: string;
}

const statusVariantMap: Record<string, "default" | "secondary" | "success" | "warning" | "danger" | "info"> = {
  pending: "warning",
  in_progress: "info",
  assigned: "default",
  resolved: "success",
  closed: "secondary",
  rejected: "danger",
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <Badge variant={statusVariantMap[status] || "secondary"} className={className}>
      {getStatusLabel(status)}
    </Badge>
  );
}