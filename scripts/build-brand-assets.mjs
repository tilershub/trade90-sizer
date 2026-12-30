// Generate raster versions of the checked-in RATE90 artwork.
import sharp from "sharp";
import { readFile } from "node:fs/promises";
import {fileURLToPath} from "node:url";
const icon=(await readFile(new URL("../public/favicon.svg",import.meta.url),"utf8")).replace(/rx="12"/g,'rx="0"');
const root=new URL("../public/",import.meta.url);
for(const size of [180,192,512]){
 const name=size===180?"apple-touch-icon.png":`rate90-icon-${size}.png`;
 await sharp(Buffer.from(icon),{density:384}).resize(size,size).png().toFile(fileURLToPath(new URL(name,root)));
}
await sharp(fileURLToPath(new URL("og-v3.svg",root))).resize(1200,630).png().toFile(fileURLToPath(new URL("og-image.png",root)));
console.log("RATE90 brand assets generated.");
