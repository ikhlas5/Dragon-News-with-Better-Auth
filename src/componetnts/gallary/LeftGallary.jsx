
"use client";

import Image from "next/image";
import Link from "next/link";
import { FaRegCalendarAlt } from "react-icons/fa";
import { format } from "date-fns";

const posts = [
    {
        id: 1,
        image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902",
        title: "Bayern Slams Authorities Over Flight Delay to Club World Cup",
        category: "Sports",
        date: "Jan 4, 2022",
    },
    {
        id: 2,
        image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac",
        title: "Bayern Slams Authorities Over Flight Delay to Club World Cup",
        category: "Sports",
        date: "Jan 4, 2022",
    },
    {
        id: 3,
        image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211",
        title: "Bayern Slams Authorities Over Flight Delay to Club World Cup",
        category: "Sports",
        date: "Jan 4, 2022",
    },
];

export default function LeftGallary() {
    return (
        <div className="w-full  space-y-3">
            {posts.map((post) => (
                <article key={post.id} className="w-full">
                    <Link href="#" className="block">
                        <Image
                            src={post.image}
                            alt={post.title}
                            className=" rounded-sm object-cover"
                            width={500}
                            height={80}
                        />

                        <h3 className="mt-2 text-[11px] font-semibold leading-[15px] text-black">
                            {post.title}
                        </h3>
                    </Link>

                    <div className="mt-1.5 flex items-center gap-2 text-[9px] text-gray-500">
                        <span>{post.category}</span>

                        <span className="flex items-center gap-1">
                            <FaRegCalendarAlt className="text-[9px]" />
                            {/* <p>{format(new Date(), "EEEE, MMM dd, yyyy")}</p> */}
                            <p>{post.date}</p>
                        </span>
                    </div>
                </article>
            ))}
        </div>
    );
}
