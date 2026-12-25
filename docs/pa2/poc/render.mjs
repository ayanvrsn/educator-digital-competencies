import {chromium} from 'playwright-core';
const b=await chromium.launch({channel:'chrome'});
for (const name of ['context','data','container','sequence']) {
 const p=await b.newPage({deviceScaleFactor:2});
 await p.goto(new URL('../diagrams/'+name+'.svg',import.meta.url).href);
 await p.locator('svg').screenshot({path:'diagrams/'+name+'.png'});
}
await b.close();
