import SiteHeader from "../../components/layout/SiteHeader";

export default function LocationLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      {children}
    </>
  );
}