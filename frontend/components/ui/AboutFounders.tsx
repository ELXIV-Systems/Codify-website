import Image from "next/image";

const FS = {
  container: "flex flex-col items-center justify-center mt-8",
  header: "text-white",
  h: "text-white",
  p: "text-white",
  founders: "flex",
  founder: "flex flex-col",
  img: "w-[320px]",
  caption: "flex",
  captionh: "text-white",
  captionP: "text-white",
};

export default function Founders() {
  return (
    <div className={FS.container}>
      <div className={FS.header}>
        <h2 className={FS.h}>Meet the Founders</h2>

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
