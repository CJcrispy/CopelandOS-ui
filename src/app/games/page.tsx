import { redirect } from "next/navigation";

import { ROUTES } from "@/shared/constants/routes";

export default function GamesRedirect() {
  redirect(ROUTES.collections.games);
}
