import Image from "next/image"

export default function LeadershipManagement() {
    return (
        <div>
            <h2>Leadership & Management</h2>
            <Image src="/images/leaders/leader-1.png" alt="leader 1" width={300} height={300}></Image>
            <Image src="/images/leaders/leader-2.png" alt="leader 2" width={300} height={300}></Image>
            <Image src="/images/leaders/leader-3.jpg" alt="leader 3" width={300} height={300}></Image>
        </div>
        
    )

}