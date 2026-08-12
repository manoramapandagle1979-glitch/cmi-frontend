import Link from "next/link";

function pageHref(basePath:string,page:number,params:Record<string,string|undefined>){
  const query=new URLSearchParams();
  Object.entries(params).forEach(([key,value])=>{if(value)query.set(key,value)});
  if(page>1)query.set("page",String(page));
  const suffix=query.toString();
  return suffix?`${basePath}?${suffix}`:basePath;
}

const controlClass = "inline-flex min-h-[42px] items-center justify-center rounded-full border border-line px-5 text-sm font-semibold text-ink transition-colors hover:border-primary aria-disabled:pointer-events-none aria-disabled:opacity-40";
const numberClass = "inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-full border border-line text-sm font-semibold text-ink transition-colors hover:border-primary aria-[current=page]:border-primary aria-[current=page]:bg-primary aria-[current=page]:text-white";

export function Pagination({page,totalPages,basePath="/reports",params={}}:{page:number;totalPages:number;basePath?:string;params?:Record<string,string|undefined>}){
  if(totalPages<=1)return null;
  const candidates=new Set([1,totalPages,page-2,page-1,page,page+1,page+2]);
  const pages=[...candidates].filter(value=>value>=1&&value<=totalPages).sort((a,b)=>a-b);
  let previous=0;
  return <nav className="flex flex-wrap items-center justify-between gap-4 pt-6" aria-label="Listing pagination">
    <Link className={controlClass} href={pageHref(basePath,page-1,params)} aria-disabled={page===1} tabIndex={page===1?-1:undefined}>Previous</Link>
    <div className="flex flex-wrap items-center gap-1.5">{pages.map(value=>{const gap=previous>0&&value-previous>1;previous=value;return <span className="flex items-center gap-1.5" key={value}>{gap&&<span className="px-1 text-muted" aria-hidden="true">…</span>}<Link className={numberClass} href={pageHref(basePath,value,params)} aria-current={value===page?"page":undefined}>{value}</Link></span>})}</div>
    <Link className={controlClass} href={pageHref(basePath,page+1,params)} aria-disabled={page===totalPages} tabIndex={page===totalPages?-1:undefined}>Next</Link>
  </nav>
}
