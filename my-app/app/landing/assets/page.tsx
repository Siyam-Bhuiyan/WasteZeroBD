import { redirect } from "next/navigation";

// This folder only holds images now; the old page that lived here moved into the app.
export default function AssetsPage() {
  redirect("/user");
}
