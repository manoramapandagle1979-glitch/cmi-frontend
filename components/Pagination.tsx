import Link from "next/link";

function pageHref(basePath:string,page:number,params:Record<string,string|undefined>){
  const query=new URLSearchParams();
  Object.entries(params).forEach(([key,value])=>{if(value)query.set(key,value)});
  if(page>1)query.set("page",String(page));
  const suffix=query.toString();
  return suffix?`${basePath}?${suffix}`:basePath;
}

export function Pagination({page,totalPages,basePath="/reports",params={}}:{page:number;totalPages:number;basePath?:string;params?:Record<string,string|undefined>}){
  if(totalPages<=1)return null;
  const candidates=new Set([1,totalPages,page-2,page-1,page,page+1,page+2]);
  const pages=[...candidates].filter(value=>value>=1&&value<=totalPages).sort((a,b)=>a-b);
  let previous=0;
  return <nav className="pagination" aria-label="Listing pagination">
    <Link className={`page-control ${page===1?"disabled":""}`} href={pageHref(basePath,page-1,params)} aria-disabled={page===1} tabIndex={page===1?-1:undefined}>Previous</Link>
    <div className="page-numbers">{pages.map(value=>{const gap=previous>0&&value-previous>1;previous=value;return <span className="page-slot" key={value}>{gap&&<span className="page-gap" aria-hidden="true">…</span>}<Link className="page-number" href={pageHref(basePath,value,params)} aria-current={value===page?"page":undefined}>{value}</Link></span>})}</div>
    <Link className={`page-control ${page===totalPages?"disabled":""}`} href={pageHref(basePath,page+1,params)} aria-disabled={page===totalPages} tabIndex={page===totalPages?-1:undefined}>Next</Link>
  </nav>
}
