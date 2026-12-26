import Image from "next/image";
import shared from "./shared.module.css";

type Props = {
  picture?: { src: string; alt: string };
  placeholder: string;
  className: string;
  color?: string;
};

// A picture, or its placeholder text while the picture is missing.
export default function Frame({ picture, placeholder, className, color }: Props) {
  return (
    <div className={`${shared.frame} ${className}`} style={{ backgroundColor: color }}>
      {picture ? <Image src={picture.src} alt={picture.alt} fill /> : placeholder}
    </div>
  );
}
