'use client';
import React from 'react';
import DarkLogo from "public/logo-icon.svg"
import Image from 'next/image';

const Logo = () => {

    return (
        <Image
            src={ DarkLogo}
            alt={'SVG Image'}
        />
    );
};

export default Logo;
