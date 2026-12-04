'use client';
import React, { useEffect, useState } from 'react';
import logo from "@/assets/logo.png";
import Image from "next/image";
import { format } from "date-fns";
import { TypingAnnimationComponent } from '@/componetnts/TypingAnnimationComponent';
const Header = () => {
     const [date, setDate] = useState("");

    useEffect(() => {
        setDate(format(new Date(), "EEEE, MMM dd, yyyy"));
    }, []);
    return (
        <div className="text-center py-8 space-y-2">
            <TypingAnnimationComponent/>
            <Image
                src={logo}
                width={300}
                height={200}
                alt="Logo"
                className="mx-auto"
            />
            <p className="text-lg font-semibold"> Journalism Without Fear or Favour</p>
            <p className="text-gray-500">{date}</p>
        </div>
    );
};

export default Header;