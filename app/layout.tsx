import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title:"Memory Authority | Luke Jones",
  description:"Try a search through a fictional billing incident. See how Memory Authority chooses which records an AI receives and why.",
  icons:{icon:"/icon.svg"},
  alternates:{canonical:"https://memory-authority.ljjones31.chatgpt.site/"}
};
export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en"><body>{children}</body></html>
}
