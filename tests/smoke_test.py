"""Opens each main screen in a headless browser and fails on any JavaScript error."""
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
GPU_FLAGS = ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(args=GPU_FLAGS)
    page = browser.new_page(viewport={'width': 600, 'height': 800})
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto((ROOT / 'index.html').as_uri())

    def capture(name):
        page.wait_for_timeout(1500)
        page.screenshot(path=str(ROOT / 'screenshots' / f'{name}.png'))

    capture('menu')
    page.evaluate('map()')
    capture('map')
    page.evaluate('saveData.cur = 1; puzzle()')
    capture('puzzle')
    page.evaluate('saveData.cur = 5; kiteIntro()')
    page.click('text=Start running')
    capture('kite-run')
    page.evaluate('gallery()')
    capture('terraces')
    page.evaluate('look(null)')
    capture('decorate')
    page.evaluate('final()')
    capture('finale')
    browser.close()

assert not errors, errors
print('All screens opened without errors.')
