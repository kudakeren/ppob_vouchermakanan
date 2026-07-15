import { ReceiptText } from "lucide-react";
import { cn } from "@/lib/utils";

export function BrandLogo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="relative grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/20">
        <ReceiptText className="h-6 w-6" strokeWidth={2.6} />
        <span className="absolute -right-1 -top-1 h-4 w-4 rounded-full bg-amber-300 shadow-sm">
          <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-700" />
        </span>
      </div>
      {!compact && (
        <div className="min-w-0 leading-none">
          <p className="truncate text-base font-black tracking-normal text-emerald-700 dark:text-emerald-300 sm:text-lg">yukbayarbilling.com</p>
          <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-amber-500 max-[420px]:hidden">Billing & Voucher</p>
        </div>
      )}
    </div>
  );
}
