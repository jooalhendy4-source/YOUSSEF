import { getCurrentUser } from "@/app/actions";
import UserRegistration from "@/components/UserRegistration";
import { redirect } from "next/navigation";

export const revalidate = 0;

export default async function ExamsPage() {
  const user = await getCurrentUser();
  if (!user) {
    return <UserRegistration />;
  }

  // Redirect to home page where subjects are listed
  redirect("/");
}
