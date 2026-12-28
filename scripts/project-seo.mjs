import fs from "node:fs";
import path from "node:path";
import { projects } from "../src/data/projects.ts";
const base="https://youssef-ashry-portfolio.vercel.app";
const page=fs.readFileSync("dist/index.html","utf8");
const esc=s=>String(s).replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;").replaceAll(">","&gt;");
for(const p of projects){
  const title=esc(p.title+" | Youssef Ashry"),desc=esc(p.description),url=base+"/projects/"+p.slug;
  const html=page.replace(/<title>.*?<\/title>/s,"<title>"+title+"</title>")
    .replace(/(<meta name="description" content=")[^"]*"/,'$1'+desc+'"')
    .replace(/(<meta property="og:title" content=")[^"]*"/,'$1'+title+'"')
    .replace(/(<meta property="og:description" content=")[^"]*"/,'$1'+desc+'"')
    .replace(/(<meta property="og:url" content=")[^"]*"/,'$1'+url+'"')
    .replace(/(<meta property="og:image" content=")[^"]*"/,'$1'+base+p.image+'"')
    .replace(/(<link rel="canonical" href=")[^"]*"/,'$1'+url+'"');
  fs.mkdirSync("dist/projects",{recursive:true});fs.writeFileSync(path.join("dist/projects",p.slug+".html"),html);
}
console.log("Generated project-specific SEO pages:",projects.length);

