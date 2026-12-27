import type { Metadata } from "next";
import { PostcodeCheckerTool } from "@/components/postcode-checker-tool";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Embeddable England PRS Deadline Checker" },
  description: "Free zero-cookie England landlord register postcode deadline checker widget.",
  robots: { index: false, follow: false },
};

export default function EmbedWidgetRoutePage() {
  return (
    <div className="mx-auto max-w-xl space-y-3">
      <div className="rounded-2xl bg-[#0A2E25] p-4 text-white">
        <p className="text-xs font-extrabold tracking-wider text-[#E8B931] uppercase">
          Free England Landlord Register Deadline Check
        </p>
        <div className="mt-2.5">
          <PostcodeCheckerTool compact />
        </div>
        <p className="mt-2.5 text-[11px] text-emerald-100/80">
          Powered by{" "}
          <a href={`${site.url}/`} target="_blank" rel="noreferrer" className="font-bold text-[#E8B931] underline">
            PRSRegisterCheck.co.uk
          </a>{" "}
          · {site.disclaimer}
        </p>
      </div>
    </div>
  );
}
