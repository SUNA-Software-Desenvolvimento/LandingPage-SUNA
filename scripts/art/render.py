import asyncio, sys, json, pathlib
TEMPLATE=str(pathlib.Path(__file__).with_name('template.html').resolve())
from playwright.async_api import async_playwright
jobs=json.loads(sys.argv[1]); out=pathlib.Path(sys.argv[2]); out.mkdir(parents=True,exist_ok=True)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        for j in jobs:
            pg=await b.new_page(viewport={'width':j['w'],'height':j['h']})
            q='&'.join(f'{k}={v}' for k,v in j.items() if k!='name')
            await pg.goto(f'file://{TEMPLATE}?{q}'); await pg.wait_for_timeout(300)
            title=await pg.title()
            await pg.locator('#c').screenshot(path=str(out/(j['name']+'.png')), omit_background=True)
            print(j['name'],title[:200]); await pg.close()
        await b.close()
asyncio.run(main())
