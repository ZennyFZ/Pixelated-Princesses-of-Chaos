"use client";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Home } from "lucide-react";
import { useRouter } from "next/navigation";
import { Lillith, Lillith_Mobile } from "@/constraints/ImagePath";

export default function NotFound() {
  const router = useRouter();
  return (
    <div className="min-h-screen w-full relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={Lillith}
          alt="Character illustration"
          fill
          className="hidden md:block object-cover object-center"
          priority
        />
        <Image
          src={Lillith_Mobile}
          alt="Character illustration"
          fill
          className="md:hidden object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60"></div>
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-6">
            <h1 className="text-8xl md:text-9xl font-bold text-white drop-shadow-2xl tracking-tight">
              404
            </h1>
            <div className="h-1 w-24 mx-auto bg-white/60 mt-4"></div>
          </div>

          <div className="space-y-6 mb-8">
            <h2 className="text-2xl md:text-3xl font-semibold text-white drop-shadow-lg">
              {"The NOexistenceN of you AND me"}
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              asChild
              className="bg-white/90 hover:bg-white text-gray-900 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 px-6 py-3 backdrop-blur-sm"
            >
              <Link href="/" className="flex items-center gap-2">
                <Home className="w-4 h-4" />
                Home
              </Link>
            </Button>

            <Button
              onClick={() => router.back()}
              asChild
              variant="outline"
              className="cursor-pointer border-white/60 text-white hover:bg-white/10 hover:border-white transition-all duration-300 hover:scale-105 px-6 py-3 bg-transparent backdrop-blur-sm"
            >
              <div>
                <ArrowLeft className="w-4 h-4" />
                Go Back
              </div>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
