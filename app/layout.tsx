import type {Metadata} from "next";import "./globals.css";import "./search.css";import "./commerce.css";import "./pagination.css";import {SiteHeader} from "@/components/SiteHeader";import {SiteFooter} from "@/components/SiteFooter";
export const metadata:Metadata={title:{default:"Custom Market Insights",template:"%s | Custom Market Insights"},description:"Market research and industry intelligence from Custom Market Insights."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><SiteHeader/>{children}<SiteFooter/></body></html>}
