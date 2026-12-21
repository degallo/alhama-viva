# Regenera las capturas del recorrido de la diapositiva 9 (public/presentacion/tour/).
# Uso: npm run build && npx vite preview --port 4173, y en otra terminal: python3 scripts/capturas-tour.py
# Imprime la posición del cursor de cada escena (x, y): cópiala en el array `tour` de src/pages/presentacion/diapositivas.tsx.
# Requiere: pip install playwright pillow
import asyncio, json, io
from PIL import Image
from playwright.async_api import async_playwright
B='http://localhost:4173/alhama-viva/#'
H=1500
async def main():
    out=[]
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--no-sandbox'])
        ctx = await b.new_context(viewport={'width':1440,'height':900}, reduced_motion='reduce')
        pg = await ctx.new_page()
        async def escena(nombre, ruta, ancla, objetivo, prep=None, margen=110):
            await pg.goto(B+ruta, wait_until='networkidle'); await pg.wait_for_timeout(1200)
            if prep: await prep()
            # quitar el aviso fijo y la animación de entrada
            await pg.evaluate("window.scrollTo(0,0)"); await pg.wait_for_timeout(400)
            a = await pg.locator(ancla).first.bounding_box()
            y0 = max(0, int(a['y'] - margen))
            total = await pg.evaluate('document.documentElement.scrollHeight')
            y0 = min(y0, max(0, total - H))
            t = await pg.locator(objetivo).first.bounding_box()
            png = await pg.screenshot(full_page=True, clip={'x':0,'y':y0,'width':1440,'height':H})
            Image.open(io.BytesIO(png)).convert('RGB').save(f'public/presentacion/tour/{nombre}.webp', quality=78, method=5)
            out.append({'n':nombre,'x':round((t['x']+t['width']/2)/1440,4),'y':round((t['y']-y0+t['height']/2)/H,4)})
        await escena('inicio','/', 'body', 'a:has-text("Ver casas disponibles")', margen=0)
        await escena('casas','/casas', 'h1', '.filtros label:has-text("Conexión")')
        await escena('ficha','/casas/casa-01', '.ficha__cabecera', 'button:has-text("Solicitar estancia")', margen=40)
        await escena('ofrece','/ofrece-tu-casa', '.pasos-form', 'button:has-text("Siguiente")', margen=60)
        async def prep_prueba():
            await pg.click('button:has-text("Ver casas recomendadas")'); await pg.wait_for_timeout(800)
        await escena('prueba','/prueba', '#recomendaciones', '.recomendada >> nth=0', prep=prep_prueba, margen=60)
        await escena('panel','/panel', '.mensajeria', '.chat__form input', margen=60)
        await escena('transparencia','/transparencia', '.indicadores', '.indicadores .tarjeta >> nth=2', margen=40)
        await b.close()
    print(json.dumps(out))
asyncio.run(main())
