import Image from "next/image";

const FS = {
  container:
    "flex flex-col items-center mt-8 h-svh text-white " +
    "border border-gray-500",
  header: "flex flex-col items-center m-4",
  h: "text-2xl wide:text-6xl md:text-5xl text-bold ",
  headerh: "text-[#FFCC30E6]",
  p: "",
  founders:
    "group flex flex-col md:flex-row m-4 border border-2 border-red-400 " +
    "gap-8 md:gap-12 wide:gap-16",
  founder: "flex flex-col items-center  border " + "w-[320px] wide:w-[52]",
  img: "w-full h-auto",
  caption:
    "flex flex-col w-full border opacity-0 group-hover:opacity-100 " +
    "transition-opacity duration-300",
  captionh: "text-md md:text-lg wide:text-xl ",
  captionP: "text-md md:text-lg wide:text-xl ",
};

export default function Founders() {
  return (
    <div className={FS.container}>
      <div className={FS.header}>
        <h2 className={FS.h}>
          Meet the <span className={FS.headerh}>Founders</span>
        </h2>
        <p className={FS.p}>
          Netify was born in 2022 from a simple belief: top-tier education
          shouldn&apos;t be locked behind traditional doors.
        </p>
      </div>

      <div className={FS.founders}>
        <figure className={FS.founder}>
          <Image
            src="/images/founders/sir-jawid.jpeg"
            alt="Sir Jawid Founder"
            width={873}
            height={1280}
            className={FS.img}
          />

          <figcaption className={FS.caption}>
            <h3 className={FS.captionh}>Sir Jawid Hazara</h3>
            <p className={FS.captionP}>
              Sir Jawid Hazara is the Netify founder in 2022. He is a hard
              worker.
            </p>
          </figcaption>
        </figure>

        <figure className={FS.founder}>
          <Image
            src="/images/founders/sir-Ali-Reza.jpeg"
            alt="Sir Ali Reza Founder"
            width={873}
            height={1280}
            className={FS.img}
          />

          <figcaption className={FS.caption}>
            <h3 className={FS.captionh}>Sir Ali Reza</h3>
            <p className={FS.captionP}>
              Sir Ali Reza is the Netify founder in 2022. He is a hard worker.
            </p>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
