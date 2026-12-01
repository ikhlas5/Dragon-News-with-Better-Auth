"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import bg from '@/assets/bg.png';
export default function PromoBanner() {
  const pathname = usePathname();

  // শুধু Home Page ("/") হলেই দেখাবে, /details/[id] বা অন্য কোনো পেজে দেখাবে না
  if (pathname.startsWith("/details/")) {
    return null;
  }

  return (
    <div className="my-3">
      <Image
        src={bg} // আপনার ইমেজের সঠিক পাথ দিন
        alt="Home Banner"
        width={190}
        height={350}
        className="w-full h-auto rounded-sm object-cover"
      />
    </div>
  );
}