import { Database } from "lucide-react";
const icons:Record<string,string>={"TypeScript":"typescript","JavaScript":"javascript","React":"react","Node.js":"nodejs","NestJS":"nest","Angular":"angular","Python":"python","Docker":"docker","Git":"git","HTML5":"html","CSS3":"css","Tailwind CSS":"tailwindcss","PHP":"php","Laravel":"laravel","Prisma":"prisma","npm":"npm"};
export function TechnologyIcon({name}:{name:string}){
  const icon=icons[name];
  if(icon)return <img className="technology-icon" src={"/images/technologies/"+icon+".svg"} width="20" height="20" alt="" loading="lazy"/>;
  if(["PostgreSQL","MongoDB","MySQL","SQL Server","SQL"].includes(name))return <Database className="technology-icon fallback-icon" size={16} aria-hidden="true"/>;
  return null;
}
