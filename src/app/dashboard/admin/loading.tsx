import { DorponLoader } from "@/components/dorpon-loader";

export default function AdminLoading() {
  return (
    <DorponLoader
      message="Preparing your workspace."
      compact
    />
  );
}