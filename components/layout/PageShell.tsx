import AnimatedBackground from "../ui/AnimatedBackground";
import SiteHeader from "./SiteHeader";
import { PAGE_SCROLL_ID } from "./pageScroller";

export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AnimatedBackground />
      <SiteHeader />
      <div
        id={PAGE_SCROLL_ID}
        className="page-scroll h-svh overflow-x-hidden overflow-y-auto"
      >
        {children}
      </div>
    </>
  );
}