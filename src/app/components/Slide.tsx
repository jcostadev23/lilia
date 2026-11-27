"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import allData from "../storage/allData";

const SlidePicture = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % allData.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full max-w-[480px] mx-auto overflow-hidden">
      <div
        className="flex transition-transform ease-in-out duration-1000"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {allData.map((data) => (
          <div className="flex-shrink-0 w-full" key={data.id}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/8 bg-[#121111]">
              <Image
                className="object-cover object-top"
                src={data.image1}
                fill
                sizes="480px"
                alt={"work picture"}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SlidePicture;
