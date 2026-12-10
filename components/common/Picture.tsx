import Image from "next/image";
import React, { FC, MouseEventHandler, RefObject } from "react";

interface PitureProps {
  src: string;
  alt: string;
  className: string;
  priority: boolean;
  /** Rendered width hint so the browser downloads the right size, e.g. "160px" */
  sizes?: string;
  imgRef?: RefObject<HTMLImageElement>;
  onClick?: MouseEventHandler<HTMLImageElement>;
}

const Picture: FC<PitureProps> = ({
  src,
  alt,
  className,
  priority = false,
  sizes = "100vw",
  imgRef,
  onClick,
}) => {
  return (
    <Image
      onClick={onClick}
      ref={imgRef}
      src={src}
      alt={alt}
      width="0"
      height="0"
      sizes={sizes}
      className={className}
      priority={priority}
    />
  );
};

export default Picture;
