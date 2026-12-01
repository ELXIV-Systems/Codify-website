import PageShell from "../../components/layout/PageShell";

export default function AboutUsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PageShell>{children}</PageShell>;
}