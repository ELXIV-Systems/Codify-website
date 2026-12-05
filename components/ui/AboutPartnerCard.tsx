import Image from "next/image";

export type Partner = {
  name: string;
  logo: string;
};

const styles = {
  card: "h-full p-1 bg-white/5 rounded-2xl border border-white/20 md:p-2 wide:p-3 backdrop-blur-md transition duration-300 partner-card group hover:border-[#FFCC00]/60 hover:bg-[#FFCC00]/5 hover:backdrop-blur-lg",
  logoBox: "relative overflow-hidden h-30 w-full bg-white rounded-xl wide:h-50",
  logo: "object-contain p-3",
  name: "mt-1 text-center text-sm font-semibold text-white md:mt-2 md:text-[16px] wide:mt-3 wide:text-3xl",
};

export default function PartnerCard({ name, logo }: Partner) {
  return (
    <div className={styles.card}>
      <div className={styles.logoBox}>
        <Image src={logo} alt={`${name} logo`} fill className={styles.logo} />
      </div>
      <p className={styles.name}>{name}</p>
    </div>
  );
}