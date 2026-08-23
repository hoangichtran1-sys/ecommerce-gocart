import StoreLayout from "@/components/store/StoreLayout";
import { SignedIn, SignedOut, SignIn } from "@clerk/nextjs";
import { assets } from '@/assets/assets'
import Image from "next/image";

export const metadata = {
    title: "GoCart. - Store Dashboard",
    description: "GoCart. - Store Dashboard",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <SignedIn>
                <StoreLayout>
                    {children}
                </StoreLayout>
            </SignedIn>
            <SignedOut>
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
                    <div className="min-h-screen flex items-center justify-center">
                        <SignIn fallbackRedirectUrl="/store" routing="hash" appearance={{ elements: { formButtonPrimary: "bg-blue-600 hover:bg-blue-700" } }} />
                    </div>
                </div>
            </SignedOut>
        </>
    );
}
