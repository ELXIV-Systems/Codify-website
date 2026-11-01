import Image from "next/image";

export type Partner = {
    name: string;
    logo: string;
}

export default function PartnerCard({name, logo}: Partner){
    
    const cardClass = "partner-card group block h-full rounded-2xl border border-white/10 " +
    "bg-white/5 p-4 backdrop-blur-md transition duration-300 " +
    "hover:-translate-y-1 hover:border-[#FFCC00]/60";

    return (
        <div
          className={
            ${cardClass}
          }
        >
            <Image src="/partner-logo.png" alt="Partner Logo" width={100} height={100} />
            <h3>Partner Name</h3>
        </div>
    )
}