'use client';
import React from 'react';
import { FaFacebookF, FaGithub, FaGoogle, FaInstagram, FaTwitter } from 'react-icons/fa';
import { socialLinks } from '@/lib/socialsLinkData/socialData';
import Link from 'next/link';
import RightGallary from '../gallary/RightGallary';
import PromoBanner from '../gallary/PromoBanner';
import { authClient } from '@/lib/auth-client';
const RightSidebar = () => {
  const handleGoogleSignin = async () => {
    const data = await authClient.signIn.social({
      provider: "google",
    });

    console.log(data, "data");
  };

  const handleGithubSignin = async () => {
    const data = await authClient.signIn.social({
      provider: "github",
    });

    console.log(data, "data");
  };
  return (
    <div>
      <h2 className="font-bold text-lg mb-4">Login with</h2>
      <div className="flex flex-col gap-2">
        <button onClick={handleGoogleSignin} className="btn border-blue-500 text-blue-500">
          <FaGoogle />
          Login with google
        </button>
        <button onClick={handleGithubSignin} className="btn">
          <FaGithub />
          Login with github
        </button>
      </div>
      {/* Social Links options-1 */}
      {/* <section className="w-full my-4 bg-white font-sans">
        <h2 className="mb-3 text-lg font-bold leading-4 text-[#333333]">
          Find Us On
        </h2>

        <div className="overflow-hidden rounded-[5px] border border-[#e7e7e7] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          {socialLinks.map(({ name, href, Icon, iconClass }, index) => (
            <Link
              key={name}
              href={href}
              target="_blank"
              rel="noreferrer"
              className={`flex h-[42px] items-center gap-[9px] px-[12px] text-[11px] text-[#777777] transition-colors hover:bg-[#fafafa] hover:text-[#444444] ${index !== socialLinks.length - 1
                  ? "border-b border-[#eeeeee]"
                  : ""
                }`}
            >
              <span className="flex h-[16px] w-[16px] shrink-0 items-center justify-center rounded-full bg-[#f7f8fa]">
                <Icon className={`text-[10px] ${iconClass}`} aria-hidden="true" />
              </span>
              <span className='text-md font-bold'>{name}</span>
            </Link>
          ))}
        </div>
      </section> */}
      {/* Social Links options-2 */}

      <div className="w-full  bg-white">
        <h3 className="mb-3 text-lg font-bold text-[#333]">
          Find Us On
        </h3>

        <div className="overflow-hidden rounded-md border border-gray-200">
          <Link
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-[42px] items-center gap-3 border-b border-gray-100 px-3 text-[11px] text-gray-500 hover:bg-gray-50"
          >
            <FaFacebookF className="text-[#4267B2]" />
            Facebook
          </Link>

          <Link
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-[42px] items-center gap-3 border-b border-gray-100 px-3 text-[11px] text-gray-500 hover:bg-gray-50"
          >
            <FaTwitter className="text-[#1DA1F2]" />
            Twitter
          </Link>

          <Link
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-[42px] items-center gap-3 px-3 text-[11px] text-gray-500 hover:bg-gray-50"
          >
            <FaInstagram className="text-[#D96B83]" />
            Instagram
          </Link>
        </div>
      </div>
      <RightGallary />
      <PromoBanner/>
    </div>
  );
};

export default RightSidebar;