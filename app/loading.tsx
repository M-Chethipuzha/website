import { MWCLoader } from "@/components/brand/MWCLoader";

/** Route-transition fallback: the MWC mark draws itself while a page loads. */
export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <MWCLoader className="h-8 w-auto text-accent-600 dark:text-accent-400" />
    </div>
  );
}
