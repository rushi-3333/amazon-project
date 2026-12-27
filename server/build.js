import {cpSync,mkdirSync,rmSync} from "node:fs";
rmSync("dist",{recursive:true,force:true});
mkdirSync("dist");
for(const file of ["amazon.html", "checkout.html", "orders.html", "images", "scripts", "styles", "data"])cpSync(file,"dist/"+file,{recursive:true});
cpSync("amazon.html","dist/index.html");
