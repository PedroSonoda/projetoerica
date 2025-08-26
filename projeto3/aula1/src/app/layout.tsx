import { Header } from "@/components/header";
import "./globals.css";
import Image from "next/image"


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      
      <body

          className={`antialiased`} >
           <Header />
      
        {children}
      </body>
    </html>
  )
}
