"""Run from the studio root with Python 3.11+ and Playwright Chromium."""
import asyncio, json, os, re, sys
from pathlib import Path
from urllib.parse import urljoin, urlsplit
from playwright.async_api import async_playwright

BASE = "https://tkooya-09.github.io/"
source = Path("assets/app/site.js").read_text(encoding="utf-8")
items = json.loads(re.search(r"const ITEMS\s*=\s*(\[.*?\n\]);", source, re.S)[1])
assert items and len({i["id"] for i in items}) == len(items)
limit = asyncio.Semaphore(3)

async def check(browser, request, target, audio):
    async with limit:
        url = urljoin(BASE, target)
        host = urlsplit(url).hostname
        if not url.startswith("https://") or host not in {
            "tkooya-09.github.io", "comic.naver.com", "www.youtube.com",
            "land.lx.or.kr", "hygiene-onestop.vercel.app", "ai-hwaseong-judging.vercel.app"
        }:
            return "확인 필요", "새 도메인"
        page = None
        try:
            if audio or host != "tkooya-09.github.io":
                response = await request.head(url, timeout=15000)
                if response.status == 405 and host == "comic.naver.com":
                    response = await request.get(url, timeout=20000)
                mime = response.headers.get("content-type", "")
                if response.status in (404, 410):
                    return "오류", str(response.status)
                if not response.ok or (audio and not mime.startswith("audio/")):
                    return "확인 필요", f"{response.status} {mime}"
                return "응답", f"{response.status} {mime}"
            page = await browser.new_page(viewport={"width":390,"height":844}, service_workers="block")
            errors = []
            page.on("pageerror", lambda exc: errors.append(str(exc).splitlines()[0][:120]))
            async def filter_request(route):
                req = route.request
                if req.method not in ("GET", "HEAD") or req.resource_type == "media" or re.search(r'\.(mp3|wav|m4a|ogg)(\?|$)', req.url, re.I):
                    return await route.abort()
                await route.continue_()
            await page.route("**/*", filter_request)
            res = await page.goto(url, wait_until="domcontentloaded", timeout=35000)
            if not res or not res.ok:
                code = res.status if res else 0
                return ("오류" if code in (404,410) else "확인 필요"), str(code)
            await page.wait_for_timeout(1800)
            title = await page.title()
            if re.search('404|Page not found|Site not found',title,re.I):
                return "오류", title
            if errors:
                return "확인 필요", errors[0]
            visible = await page.evaluate("""() => document.body.innerText.trim().length>0 ||
              [...document.querySelectorAll('canvas,img,svg,video,iframe')].some(el=>el.clientWidth && el.clientHeight)""")
            if not visible or await page.locator("body.drive-error").count():
                return "확인 필요", "빈 화면 또는 복구 화면"
            return "첫 화면", title[:60]
        except Exception as exc:
            return "확인 필요", str(exc).splitlines()[0][:120]
        finally:
            if page:
                await page.close()

async def main():
    async with async_playwright() as pw:
        opts = {"args":["--enable-unsafe-swiftshader"]}
        if os.getenv("CHROME_BIN"):
            opts["executable_path"] = os.environ["CHROME_BIN"]
        if os.getenv("CHECK_PROXY"):
            opts["proxy"] = {"server":os.environ["CHECK_PROXY"]}
        browser = await pw.chromium.launch(**opts)
        request = await pw.request.new_context(**({"proxy":opts["proxy"]} if "proxy" in opts else {}))
        jobs = {}
        for item in items:
            for key in ("url","audio","videoPage","viewerPage","youtube"):
                target = item.get(key)
                if target and target not in jobs:
                    jobs[target] = asyncio.create_task(check(browser, request, target, key=="audio"))
        rows = []
        for item in items:
            results = []
            for key in ("url","audio","videoPage","viewerPage","youtube"):
                if item.get(key):
                    status, note = await jobs[item[key]]
                    results.append((key,status,note))
            if not results:
                results.append(("-", "기관 배포" if item.get("availability") else "오류", item.get("availability","주소 누락")))
            for key,status,note in results:
                rows.append((item["title"],key,status,note))
                print(*rows[-1],flush=True)
        await request.dispose()
        await browser.close()
    failed = sum(row[2] in ("오류","확인 필요") for row in rows)
    report = f"### 작품 {len(items)}개 · 고유 주소 {len(jobs)}개 · 확인할 항목 {failed}건\n\n외부 사이트와 음원은 HTTP 응답만 확인합니다. 첫 화면 검사는 기능 전체를 보장하지 않습니다.\n\n|작품|대상|결과|상세|\n|---|---|---|---|\n"
    import html
    for row in rows:
        report += "|"+"|".join(html.escape(x).replace("|","／").replace("\n"," ") for x in row)+"|\n"
    print(report.splitlines()[0])
    if os.getenv("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"],"a",encoding="utf-8") as file:
            file.write(report)
    return int(bool(failed))

if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
