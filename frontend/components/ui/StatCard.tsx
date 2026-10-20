type StatCardProps = {
  value: string;
  label: string;
};

export default function StatCard({ value, label }: StatCardProps) {
  return (
    <div
    className="flex w-full max-w-xs flex-col items-center justify-center rounded-3xl border border-white/20 bg-linear-to-r from-[#C40461]/20 via-[#FFCC00]/20 to-[#C40461]/20 backdrop-blur-[2px] px-8 py-8 text-center md:w-72"
    >
      <span className="text-4xl md:text-6xl">{value}</span>
      <span className="mt-3 text-base md:text-lg">{label}</span>
    </div>
  );
}
