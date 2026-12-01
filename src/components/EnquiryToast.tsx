"use client";

import Link from "next/link";
import { useEnquiry } from "./EnquiryProvider";

export function EnquiryToast() {
  const { toast } = useEnquiry();
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-5 z-[60] flex justify-center px-4">
      {toast && (
        <div className="pointer-events-auto flex items-center gap-4 rounded-full bg-ink px-5 py-3 text-white shadow-lift">
          <span>{toast}</span>
          <Link href="/enquiry" className="font-display text-lg font-bold uppercase text-sun">
            View list
          </Link>
        </div>
      )}
    </div>
  );
}
