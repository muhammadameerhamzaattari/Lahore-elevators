"use client";
import { useState } from "react";
import Image from "next/image";
// Parent must be "relative" with a size. Shows a safe fallback if a photo file is missing.
export default function Img({ src, alt, priority = false, sizes = "(min-width:1024px) 50vw, 100vw", className = "" }) {
  const [bad, setBad] = useState(false);
  return <Image src={bad || !src ? "/images/fallback.svg" : src} alt={alt} fill priority={priority} sizes={sizes} unoptimized={bad || /^https?:/.test(src || "")} onError={() => setBad(true)} className={`object-cover ${className}`} />;
}
