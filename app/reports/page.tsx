import { ListingPage, type ListingParams } from "@/components/ListingPage";
export const metadata = { title: "Market research reports" };
export default function Page({searchParams}:{searchParams:Promise<ListingParams>}){
  return <ListingPage resource="reports" basePath="/reports" title="Market research reports" description="Filter the complete report catalog by keyword and category, then sort it for the way you research." searchParams={searchParams}/>;
}
