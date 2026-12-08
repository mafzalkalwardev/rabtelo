import { Suspense } from "react";
import { Desk } from "@/components/desk";

export default function DeskPage() {
  return (
    <Suspense fallback={<main className="desk">Opening your desk…</main>}>
      <Desk />
    </Suspense>
  );
}
