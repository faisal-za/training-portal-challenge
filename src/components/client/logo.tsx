'use client';
import React from 'react';
import DarkLogo from "public/logo-icon.svg"
import Image from 'next/image';

const Component = () => {

    return (
        <div  >
            <Image
                src={DarkLogo}
                alt={'SVG Image'}
                width={200}
                height={100}
            />
        </div>
    );
};

export default Component;
