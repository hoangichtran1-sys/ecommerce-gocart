import { SignIn } from '@clerk/nextjs'
import { assets } from '@/assets/assets'
import Image from "next/image";

export default function Page() {
  return (
    <div className="relative min-h-screen flex items-center justify-center">
      {/* Background image */}
      <Image
        className="absolute inset-0 object-cover w-full h-full"
        src={assets.background_signin}
        alt="Background"
        fill
        priority
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="min-h-screen flex items-center justify-center">
        <SignIn appearance={{ elements: { formButtonPrimary: "bg-blue-600 hover:bg-blue-700" } }} />
      </div>
    </div>
  )
}