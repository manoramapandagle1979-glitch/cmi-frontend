import { ListingPage, type ListingParams } from "@/components/ListingPage";
export const metadata={title:"Press releases"};
export default function Page({searchParams}:{searchParams:Promise<ListingParams>}){
  return <ListingPage resource="press-releases" basePath="/press-releases" title="Press releases" description="Filter CMI research announcements and newly published market findings." searchParams={searchParams}/>;
}
