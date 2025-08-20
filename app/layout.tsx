import type { Metadata } from "next";
// import { Itim } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

//const itim = Itim({
//  subsets: ["latin"],
//  weight: [ "400" ],
// });

const DSDaosaoTester = localFont({
  src:"./fonts/DSDaosaoTester.ttf"
})


export const metadata: Metadata = {
  title: "DTI-SAU Wow Wow Wow",
  description: "เว็บขายกาแฟออนไลน์ ส่งทุกที่ ทุกเวลา 24 ชั่วโมง",
  keywords : ["DTI ", "SAU" , "coffee","กาแฟ", "24 ชั่วโมง "],
  icons: {
    icon: [
      {
        url: "next.svg",
        type: "image/svg+xml"
      },
    ],
  },
  authors:[
    {
      name: "DTI SAU Team",
      url: "https://www.sautechnology.com",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={DSDaosaoTester.className}
      >
        {children}
      </body>
    </html>
  );
}
