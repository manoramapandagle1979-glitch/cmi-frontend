import { ListingPage, type ListingParams } from "@/components/ListingPage";
export const metadata={title:"Analyst insights"};
export default function Page({searchParams}:{searchParams:Promise<ListingParams>}){
  return <ListingPage resource="blogs" basePath="/blog" title="Analyst insights" description="Filter market signals, sector commentary, and research perspectives from the CMI archive." searchParams={searchParams}/>;
}
