import Image from 'next/image';
import React from 'react';

const Hero = () => {
    return (
        <div>
            <Image
        src="/nextjs.jpg"
        alt="Next.js Logo"
        width={600}
        height={600}
        className="mt-4 mx-auto"
      />
        </div>
    );
};

export default Hero;