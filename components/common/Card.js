import Link from "next/link";
import { TitleSm } from "./Title";
import { HiOutlineArrowRight } from "react-icons/hi";
import Image from "next/image";

export const Card = ({ data, caption, show, path, simplePath }) => {
  const linkHref = simplePath || `${path}/${data.id}`;

  return (
    <>
      <div className="card">
        <div className="card-img">
          <Image
            src={data.cover}
            alt={data.title}
            width={500}
            height={300}
            style={{ objectFit: "cover" }}
          />
        </div>
        <div className="card-details">
          <Link href={linkHref} className="title-link">
            <TitleSm title={data.title} />
          </Link>
          {caption && (
            <Link href={linkHref}>
              {caption}
              <HiOutlineArrowRight className="link-icon" />
            </Link>
          )}
          <div className="flex">
            <span>{data.category}</span>{" "}
            {data.date && <span> / {data.date} </span>}
          </div>

          {show && <p className="text-gray-100 ">{data.desc}</p>}
        </div>
      </div>
    </>
  );
};

export default Card;
