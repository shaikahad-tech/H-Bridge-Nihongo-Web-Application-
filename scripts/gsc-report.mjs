import fs from "node:fs";
import path from "node:path";
import { parse } from "csv-parse/sync";
const site = "https://hbridgeedu.vercel.app/";
const today = new Date().toISOString().slice(0,10);
const ago = days => new Date(Date.now()-days*86400000).toISOString().slice(0,10);
const periods = [["current",29,2],["previous",57,30],["quarter",91,2]];
const dir = process.argv[process.argv.indexOf("--csv")+1];
let api;
if (process.argv.includes("--api")) {
  const { google } = await import("googleapis");
  const credentials = JSON.parse(Buffer.from(process.env.GSC_SERVICE_ACCOUNT_JSON || "", "base64").toString());
  api = google.searchconsole({version:"v1",auth:new google.auth.GoogleAuth({credentials,scopes:["https://www.googleapis.com/auth/webmasters.readonly"]})});
} else if (!process.argv.includes("--csv") || !dir) throw Error("Use --api or --csv <export directory>");
const rows = [];
for (const [period,start,end] of periods) {
  if (api) {
    for (let startRow=0;;startRow+=25000) {
      const {data} = await api.searchanalytics.query({siteUrl:site,requestBody:{startDate:ago(start),endDate:ago(end),dimensions:["query","page"],rowLimit:25000,startRow}});
      for (const r of data.rows || []) rows.push({period,kind:"pair",query:r.keys[0],page:r.keys[1],...r});
      if ((data.rows?.length || 0)<25000) break;
    }
  } else {
    const folder = period==="current" && fs.existsSync(path.join(dir,"Queries.csv")) ? dir : path.join(dir,period);
    if (!fs.existsSync(folder)) continue;
    for (const name of ["Queries","Pages","Countries","Devices"]) {
      const file = path.join(folder,name+".csv");
      if (!fs.existsSync(file)) continue;
      for (const r of parse(fs.readFileSync(file),{columns:true,bom:true,skip_empty_lines:true})) {
        const key=Object.values(r)[0];
        rows.push({period,kind:name,query:name==="Queries"?key:"",page:name==="Pages"?key:"",key,clicks:Number(r.Clicks),impressions:Number(r.Impressions),ctr:parseFloat(r.CTR)/100,position:Number(r.Position)});
      }
    }
  }
}
if (!rows.some(r=>r.period==="current")) throw Error("No current-period rows available");
const csv = cells => cells.map(v=>'"'+String(v??"").replaceAll('"','""')+'"').join(",");
const write = (file,lines)=>fs.writeFileSync(file,lines.map(csv).join("\n")+"\n");
fs.mkdirSync("seo/gsc",{recursive:true});
const fields=["period","kind","query","page","key","clicks","impressions","ctr","position"];
write("seo/gsc/queries.csv",[fields,...rows.map(r=>fields.map(k=>r[k]))]);
const id = r=>JSON.stringify([r.kind,r.query,r.page,r.key]);
const previous = new Map(rows.filter(r=>r.period==="previous").map(r=>[id(r),r]));
const current=rows.filter(r=>r.period==="current" && ["Queries","Pages","pair"].includes(r.kind)).sort((a,b)=>b.impressions-a.impressions);
const peersByPosition=new Map();
const pagesByQuery=new Map();
const positionKey=r=>r.kind+"/"+Math.round(r.position);
for(const r of current) {
  const k=positionKey(r), peer=peersByPosition.get(k)||{clicks:0,impressions:0};
  peer.clicks+=r.clicks; peer.impressions+=r.impressions; peersByPosition.set(k,peer);
  if(r.kind==="pair") {
    const pages=pagesByQuery.get(r.query)||new Set();
    pages.add(r.page); pagesByQuery.set(r.query,pages);
  }
}
const backlog=[];
for (const r of current) {
  if(r.impressions<10) continue;
  const old=previous.get(id(r));
  const add=(signal,action)=>backlog.push([backlog.length+1,r.query||r.page,signal,action,r.impressions+" impressions","M","open"]);
  if(r.position>=8 && r.position<=20) add("Position 8–20","Improve explanation and internal links");
  const peer=peersByPosition.get(positionKey(r));
  if(r.position<=10 && peer.impressions>r.impressions && r.ctr<0.5*(peer.clicks-r.clicks)/(peer.impressions-r.impressions)) add("Low CTR against position peers","Review title and description");
  if(old && r.impressions>old.impressions && r.clicks<=old.clicks) add("Growing impressions, flat clicks","Check snippet and search intent");
  if(r.kind==="pair" && pagesByQuery.get(r.query).size>1) add("Multiple landing pages","Compare page intent before merging");
}
write("seo/BACKLOG.csv",[["id","query/page","signal","action","expected impact","effort","status"],...backlog]);
const summary=periods.map(([p])=>{
  const items=rows.filter(r=>r.period===p && ["Queries","pair"].includes(r.kind));
  return items.length ? p+": "+items.reduce((s,r)=>s+r.clicks,0)+" query clicks, "+items.reduce((s,r)=>s+r.impressions,0)+" query impressions." : p+": export unavailable.";
});
fs.writeFileSync("seo/gsc/"+today+"-insights.md",["# Search performance",...summary,"Review the ranked backlog and inspect landing-page intent before creating content. CSV query and page exports are independent totals.","Search Console omits anonymized queries, lags about two days and retains 16 months. Archive exports monthly. API totals can differ from the UI."].join("\n\n")+"\n");
