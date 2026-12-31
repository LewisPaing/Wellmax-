// Public-site responsive regressions, isolated from production auth/network.
const {chromium}=require('playwright-core');
const http=require('http'), fs=require('fs'), path=require('path');
const root=process.cwd();
const types={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.woff':'font/woff','.woff2':'font/woff2','.json':'application/json','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{
  try {
    let requested=decodeURIComponent(new URL(req.url,'http://localhost').pathname), file=path.resolve(root,'.'+requested);
    if(file!==root&&!file.startsWith(root+path.sep)){res.writeHead(403);return res.end();}
    if(fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');
    if(!fs.existsSync(file)){res.writeHead(404);return res.end('Not found');}
    res.writeHead(200,{'Content-Type':types[path.extname(file).toLowerCase()]||'application/octet-stream','Cache-Control':'no-store'});
    fs.createReadStream(file).pipe(res);
  }catch(e){res.writeHead(500);res.end('Test server error');}
});
const publicPages=fs.readdirSync(root).filter(s=>s.endsWith('.html')&&!s.startsWith('google'));
const pages=[...publicPages,'portal/index.html','portal/dashboard.html','portal/admin.html'];
const viewports=[{width:320,height:700},{width:390,height:844},{width:430,height:932},{width:768,height:1024},{width:1440,height:900},{width:390,height:844,scheme:"dark"}];
const failures=[];
function fail(page,width,issue){failures.push({page,width,issue});console.log('FAIL',page,width,issue);}
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const base='http://127.0.0.1:'+server.address().port+'/';
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
 try{
  for(const v of viewports){
   const isPhone=v.width<901;
   const context=await browser.newContext({viewport:{width:v.width,height:v.height},deviceScaleFactor:1,isMobile:isPhone,hasTouch:isPhone,colorScheme:v.scheme||'light',serviceWorkers:'block'});
   // External production services, auth and analytics are never contacted.
   await context.route('**/*',async route=>{
    const u=new URL(route.request().url());
    if(u.origin!==new URL(base).origin)return route.abort();
    if(/^\/portal\/(portal|admin|admin-chat|client-chat|role-router|signup-fix)\.js$/.test(u.pathname))return route.fulfill({body:'/* isolated UI shell test */',contentType:'application/javascript'});
    return route.continue();
   });
   const p=await context.newPage();
   for(const page of pages){
    try{
     await p.goto(base+page,{waitUntil:'domcontentloaded'});
     await p.waitForFunction(()=>document.querySelector('h1')||document.querySelector('h2'),null,{timeout:3000}).catch(()=>{});
     const data=await p.evaluate(()=>{
      const h=document.querySelector('h1')||document.querySelector('h2'), nav=document.querySelector('#site-nav'), toggle=document.querySelector('.menu-toggle');
      return {viewport:innerWidth,overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,
        heading:h?.innerText?.slice(0,100),headingWidth:h?.getBoundingClientRect().width,
        navCount:nav?.querySelectorAll('a').length,hasToggle:!!toggle,
        title:document.title,glass:!!document.querySelector('link[href*="glass-ui-v1.css"]')};
     });
     if(data.overflow>2)fail(page,v.width,'Horizontal overflow '+data.overflow+'px');
     if(!data.heading)fail(page,v.width,'Missing readable heading');
     if(!data.glass)fail(page,v.width,'Shared design not loaded');
     if(data.navCount&&data.navCount!==7)fail(page,v.width,'Wrong primary navigation count '+data.navCount);
     if(isPhone&&data.hasToggle){
      const toggle=p.locator('.menu-toggle'), nav=p.locator('#site-nav');
      await toggle.click({timeout:4000});
      await p.waitForFunction(()=>{const nav=document.querySelector('#site-nav');return nav?.classList.contains('open')&&getComputedStyle(nav).visibility==='visible'&&Number(getComputedStyle(nav).opacity)>.95;},null,{timeout:4000});
      const menu=await nav.evaluate(el=>{const r=el.getBoundingClientRect(),cs=getComputedStyle(el);return {height:r.height,width:r.width,top:r.top,bottom:r.bottom,visibility:cs.visibility,links:[...el.querySelectorAll('a')].map(a=>a.getBoundingClientRect().height),scroll:el.scrollHeight,client:el.clientHeight};});
      if(menu.height<120||menu.width<200||menu.visibility!=='visible'||menu.bottom>v.height+2)fail(page,v.width,'Menu not usable '+JSON.stringify(menu));
      if(menu.links.some(h=>h<43))fail(page,v.width,'Navigation touch target below 44px');
      const hit=await nav.evaluate(el=>{const a=el.querySelector('a'),r=a.getBoundingClientRect();return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('a')===a;});
      if(!hit)fail(page,v.width,'First menu item is obscured');
      if(v.width===390&&!v.scheme&&page==='index.html'){const image=await p.screenshot({type:'jpeg',quality:45});console.log('UI-PREVIEW menu.html',image.toString('base64'));}
      await p.keyboard.press('Escape');
      if(await toggle.getAttribute('aria-expanded')!=='false')fail(page,v.width,'Escape did not close menu');
      if(await p.locator('body').evaluate(e=>e.classList.contains('menu-open')))fail(page,v.width,'Scroll lock not released');
     }
     if(isPhone&&page==='portal/dashboard.html'){
      const button=p.locator('.mobile-menu'), nav=p.locator('.dashboard-nav');
      if(!await p.locator('#sign-out').isVisible())fail(page,v.width,'Mobile sign-out is hidden');
      await button.click({timeout:3000});
      await p.waitForFunction(()=>document.querySelector('.dashboard-nav')?.classList.contains('open'),null,{timeout:3000});
      await p.waitForTimeout(380);
      const menu=await nav.boundingBox();
      if(!menu||menu.height<135||menu.x<0||menu.x+menu.width>v.width+2)fail(page,v.width,'Portal menu not visible '+JSON.stringify(menu));
      await p.keyboard.press('Escape');
      if(await button.getAttribute('aria-expanded')!=='false')fail(page,v.width,'Portal menu does not close');
     }
     // Verify the actual computed section spacing and aligned gutters, not only overflow.
     const spacing=await p.evaluate(()=>{
      const sectors=[...document.querySelectorAll('main :is(.statement,.services,.work,.process,.insights,.values,.brief-section,.case-story,.contact,.case-next,.story-dimensional)')].filter(e=>e.getBoundingClientRect().height>0);
      const pads=sectors.map(e=>{const c=getComputedStyle(e);return {name:e.className,top:parseFloat(c.paddingBlockStart),bottom:parseFloat(c.paddingBlockEnd),left:parseFloat(c.paddingInlineStart),right:parseFloat(c.paddingInlineEnd)};});
      const groups=[...document.querySelectorAll('main :is(.logo-showcase,.poster-showcase,.social-showcase)')].map(e=>{const c=getComputedStyle(e);return {name:e.className,margin:parseFloat(c.marginBlockStart),padding:parseFloat(c.paddingBlockStart)};});
      return {pads,groups};
     });
     for(const sector of spacing.pads){
      const low=v.width<=600?35:v.width<=900?39:55,max=v.width<=600?49:v.width<=900?57:81;
      if(sector.top<low||sector.top>max||sector.bottom<low||sector.bottom>max)fail(page,v.width,'Section padding out of scale '+JSON.stringify(sector));
      if(Math.abs(sector.left-sector.right)>1)fail(page,v.width,'Unbalanced section gutters '+JSON.stringify(sector));
     }
     for(const group of spacing.groups){if(group.margin<20||group.margin>45||group.padding<20||group.padding>45)fail(page,v.width,'Portfolio spacing out of scale '+JSON.stringify(group));}
     if(['index.html','about.html','service.html','blogs.html','contact.html'].includes(page))console.log('SPACING',v.width,page,JSON.stringify(spacing));
     if(page==='service.html'&&await p.locator('.service-detail-link').count()!==6)fail(page,v.width,'Missing real service links');
     console.log('PASS-CHECK',v.width,page,JSON.stringify(data));
     // A few small public screenshots in job logs only, avoiding charged artifact storage.
     if(v.width===390&&!v.scheme&&['index.html','service.html','contact.html','blog1.html','portal/index.html','portal/dashboard.html','portal/admin.html'].includes(page)){
      await p.waitForTimeout(200);
      const image=await p.screenshot({type:'jpeg',quality:48,fullPage:false});
      console.log('UI-PREVIEW',page,image.toString('base64'));
     }
    }catch(error){fail(page,v.width,String(error.message).split('\n')[0]);}
   }
   await context.close();
  }
 }finally{await browser.close();server.close();}
 console.log('RESPONSIVE SUMMARY',pages.length*viewports.length,'page/viewports',failures.length,'failures',JSON.stringify(failures));
 if(failures.length)process.exitCode=1;
})().catch(error=>{console.error(error);server.close();process.exitCode=1;});
