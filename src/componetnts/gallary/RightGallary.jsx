import Image from 'next/image';
import React from 'react';
import swimming from '@/assets/swimming.png';
import classpic from '@/assets/class.png';
import playground from '@/assets/playground.png';


const RightGallary = () => {
    return (
        <div className="  bg-slate-200 mt-4">
            <Image height={300} width={400} src={swimming} alt="gallary-1" />
            <Image height={300} width={400} src={classpic} alt="gallary-2" />
            <Image height={300} width={400} src={playground} alt="gallary-3" />
            {/* <Image height={300} width={400} src={bg} alt="gallary-4" /> */}
        </div>
    );
};

export default RightGallary;