import { redirect } from "next/navigation";

// Root "/" redirects to the primary content page
export default function RootPage() {
  redirect("/prompts");
}
