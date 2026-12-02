import AnimatedBackground from "../ui/AnimatedBackground";
import SiteHeader from "./SiteHeader";
import PageEnter from "./PageEnter";

export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AnimatedBackground />
      <SiteHeader />
      <PageEnter>{children}</PageEnter>
    </>
  );
}
