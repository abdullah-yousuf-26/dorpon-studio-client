import { DorponLoader } from "@/components/dorpon-loader";

export default function DashboardLoading() {
  return (
    <DorponLoader
      message="Preparing your workspace."
      compact
    />
  );
}