import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  getBlogs,
  getClients,
  getEnquiries,
  getJobs,
  getServices,
  getSettings,
} from "@/lib/db";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }

  return (
    <AdminDashboardClient
      initialSettings={getSettings()}
      initialBlogs={getBlogs(false)}
      initialServices={getServices(false)}
      initialClients={getClients(false)}
      initialJobs={getJobs(false)}
      initialEnquiries={getEnquiries()}
    />
  );
}
