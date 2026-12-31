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
   p.on('pageerror',error=>console.log('PAGE-ERROR',error.message));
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
     if(page==='index.html'){
      const gallery=p.locator('.compact-poster-gallery'),next=p.locator('.poster-gallery-next'),prev=p.locator('.poster-gallery-prev');
      await p.locator('#campaign-posters').scrollIntoViewIfNeeded();
      await gallery.scrollIntoViewIfNeeded();
      await p.waitForFunction(()=>document.querySelector('.compact-poster-gallery .poster-mockup')?.getAttribute('aria-label')?.startsWith('View '),null,{timeout:6000});
      await p.waitForTimeout(350);
      const initial=await gallery.evaluate(el=>{
       const r=el.getBoundingClientRect();
       const cards=[...el.querySelectorAll('.poster-mockup')].map(card=>{const c=getComputedStyle(card),b=card.getBoundingClientRect(),img=card.querySelector('img');return {opacity:c.opacity,position:c.position,left:b.left,right:b.right,height:b.height,fit:getComputedStyle(img).objectFit};});
       return {count:cards.length,height:r.height,width:r.width,visible:cards.filter(c=>c.left>=r.left-2&&c.right<=r.right+2).length,allBright:cards.every(c=>c.opacity==='1'&&c.position==='relative'&&c.fit==='contain'),maxCard:Math.max(...cards.map(c=>c.height))};
      });
      const expected=v.width<=600?2:v.width<=900?3:4;
      if(initial.count!==7||initial.visible!==expected||!initial.allBright||initial.height>initial.maxCard+36)fail(page,v.width,'Poster gallery layout '+JSON.stringify(initial));
      if(!await prev.isDisabled())fail(page,v.width,'Previous should be disabled at start');
      await next.click({timeout:3000});
      await p.waitForFunction(()=>document.querySelector('.compact-poster-gallery').scrollLeft>30,null,{timeout:4000});
      await p.waitForTimeout(400);
      if(await prev.isDisabled())fail(page,v.width,'Poster next arrow failed');
      await prev.click({timeout:3000});
      await p.waitForFunction(()=>document.querySelector('.compact-poster-gallery').scrollLeft<3,null,{timeout:4000});
      await gallery.locator('.poster-mockup').first().click({timeout:3000});
      const dialog=p.locator('#poster-lightbox');
      if(!await dialog.isVisible())fail(page,v.width,'Poster preview did not open');
      await p.keyboard.press('Escape');
      if(await dialog.isVisible())fail(page,v.width,'Poster preview did not close');
      if(v.width===1440||v.width===390&&!v.scheme){const preview=await gallery.screenshot({type:'jpeg',quality:60});console.log('GALLERY-PREVIEW',v.width,preview.toString('base64'));}
      console.log('GALLERY-CHECK',v.width,JSON.stringify(initial));
      const cards=p.locator('#insights .article-grid>a');
      await p.waitForFunction(()=>[...document.querySelectorAll('#insights .article-grid img')].every(img=>img.complete&&img.naturalWidth>=1560),null,{timeout:10000});
      await p.locator('#insights .article-grid').evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
      await p.waitForTimeout(300);
      const photos=await cards.evaluateAll(els=>els.map(el=>({href:el.getAttribute('href'),src:el.querySelector('img').getAttribute('src'),width:el.querySelector('img').naturalWidth,ratio:el.querySelector('img').getBoundingClientRect().width/el.querySelector('img').getBoundingClientRect().height})));
      if(photos.length!==3||photos.some((photo,i)=>photo.href!=='blog'+(i+1)+'.html'||!photo.src.includes('/editorial-')||photo.width<1560||Math.abs(photo.ratio-1.2)>.05))fail(page,v.width,'Editorial card photo/link mismatch '+JSON.stringify(photos));
      if(v.width===1440){await p.waitForTimeout(350);const preview=await p.locator('#insights .article-grid').screenshot({type:'jpeg',quality:60});console.log('EDITORIAL-PREVIEW',preview.toString('base64'));}
      await p.evaluate(()=>window.scrollTo(0,0));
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
     if(page==='about.html'||page==='service.html'){
      const symbols=p.locator('.professional-symbol');
      if(await symbols.count()!==4||await symbols.locator('svg').count()!==4)fail(page,v.width,'Missing professional vector icons');
      if(page==='about.html'&&await p.locator('.image-break').count())fail(page,v.width,'Decorative empty banner still present');
      if(v.width===1440){const cardGroup=p.locator(page==='about.html'?'.value-grid':'.dark-process .process-grid');await cardGroup.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));await p.waitForTimeout(400);const preview=await cardGroup.screenshot({type:'jpeg',quality:55});console.log('ICON-PREVIEW',page,preview.toString('base64'));}
     }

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
