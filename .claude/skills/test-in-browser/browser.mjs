// Drives a headless Chrome over the DevTools Protocol. No packages, Node 22 or newer.
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const CHROME = process.env.CHROME ?? [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
].find((file) => fs.existsSync(file))
const OUT = process.env.OUT ?? process.cwd()
const KEYS = { Enter: 13, Escape: 27, Tab: 9, ' ': 32, ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40 }

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export async function tab({ w = 1280, h = 800, theme, touch = false, reduced = false, js = true, storage = {} }, run) {
  if (!CHROME) throw new Error('Chrome not found. Set CHROME to its path.')
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'test-in-browser-'))
  const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' })
  let socket
  try {
    // Chrome picks a free port and writes it down
    const portFile = path.join(profile, 'DevToolsActivePort')
    for (let i = 0; i < 100 && !(fs.existsSync(portFile) && fs.readFileSync(portFile, 'utf8').includes('\n')); i++) await sleep(100)
    const port = fs.readFileSync(portFile, 'utf8').split('\n')[0]
    const page = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json()
    socket = new WebSocket(page.webSocketDebuggerUrl)
    await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject })

    let id = 0
    const waiting = new Map()
    socket.onmessage = ({ data }) => {
      const message = JSON.parse(data)
      if (message.id) { waiting.get(message.id)(message); waiting.delete(message.id) }
      else if (message.method === 'Runtime.exceptionThrown' || (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error')) console.log('PAGE ERROR', JSON.stringify(message.params).slice(0, 300))
    }
    const send = async (method, params = {}) => {
      const answer = await new Promise((resolve) => { waiting.set(++id, resolve); socket.send(JSON.stringify({ id, method, params })) })
      if (answer.error) throw new Error(`${method}: ${answer.error.message}`)
      return answer.result
    }
    const ev = async (expression) => {
      const { result, exceptionDetails } = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true, userGesture: true })
      if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text)
      return result.value
    }
    const size = (width, height = h) => send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 500 })
    // The middle of the first visible match
    const middle = async (selector) => {
      const point = await ev(`(() => { const e = [...document.querySelectorAll(${JSON.stringify(selector)})].find((e) => e.checkVisibility()); if (!e) return null; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] })()`)
      if (!point) throw new Error(`Nothing visible matches ${selector}`)
      return point
    }
    const mouse = (type, x, y, pressed) => send('Input.dispatchMouseEvent', { type, x, y, button: pressed ? 'left' : 'none', buttons: pressed && type !== 'mouseReleased' ? 1 : 0, clickCount: pressed ? 1 : 0 })
    const finger = (type, x, y) => send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
    const STEPS = 8

    const tools = {
      send, ev, size,
      go: async (url, ms = 2500) => { await send('Page.navigate', { url }); await sleep(ms) },
      shot: async (name) => fs.writeFileSync(path.join(OUT, `${name}.jpg`), Buffer.from((await send('Page.captureScreenshot', { format: 'jpeg', quality: 82 })).data, 'base64')),
      hover: async (selector) => { const [x, y] = await middle(selector); await mouse('mouseMoved', x, y) },
      click: async (selector) => { const [x, y] = await middle(selector); await mouse('mouseMoved', x, y); await mouse('mousePressed', x, y, true); await mouse('mouseReleased', x, y, true) },
      drag: async (selector, dx, dy) => {
        const [x, y] = await middle(selector)
        await mouse('mousePressed', x, y, true)
        for (let i = 1; i <= STEPS; i++) { await mouse('mouseMoved', x + dx * i / STEPS, y + dy * i / STEPS, true); await sleep(16) }
        await mouse('mouseReleased', x + dx, y + dy, true)
      },
      tap: async (selector) => { const [x, y] = await middle(selector); await finger('touchStart', x, y); await finger('touchEnd') },
      swipe: async (selector, dx, dy) => {
        const [x, y] = await middle(selector)
        await finger('touchStart', x, y)
        for (let i = 1; i <= STEPS; i++) { await finger('touchMove', x + dx * i / STEPS, y + dy * i / STEPS); await sleep(16) }
        await finger('touchEnd')
      },
      key: async (name) => { for (const type of ['keyDown', 'keyUp']) await send('Input.dispatchKeyEvent', { type, key: name, code: name === ' ' ? 'Space' : name, windowsVirtualKeyCode: KEYS[name] ?? name.toUpperCase().charCodeAt(0), ...(type === 'keyDown' && name === 'Enter' ? { text: '\r' } : {}) }) },
      // About a bad phone connection. Call it before go(), or the page may already have loaded the next one.
      slow: async () => { await send('Network.enable'); await send('Network.emulateNetworkConditions', { offline: false, latency: 800, downloadThroughput: 60000, uploadThroughput: 30000 }) },
    }

    await send('Page.enable')
    await send('Runtime.enable')
    await size(w, h)
    await send('Emulation.setEmulatedMedia', { features: [
      { name: 'prefers-reduced-motion', value: reduced ? 'reduce' : 'no-preference' },
      ...(theme ? [{ name: 'prefers-color-scheme', value: theme }] : []),
    ] })
    if (touch) await send('Emulation.setTouchEmulationEnabled', { enabled: true })
    if (!js) await send('Emulation.setScriptExecutionDisabled', { value: true })
    // Many sites keep the theme here. Only set when empty, so a page can still change it.
    const values = { ...(theme ? { theme } : {}), ...storage }
    await send('Page.addScriptToEvaluateOnNewDocument', { source: `try { for (const [k, v] of Object.entries(${JSON.stringify(values)})) localStorage.getItem(k) ?? localStorage.setItem(k, v) } catch {}` })
    await run(tools)
  } finally {
    socket?.close()
    const gone = new Promise((resolve) => chrome.once('exit', resolve))
    chrome.kill()
    await Promise.race([gone, sleep(3000)])
    fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
  }
}

/** Puts pictures from OUT side by side into one file. */
export async function sheet(name, names, height = 800) {
  const html = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'sheet-')), 'sheet.html')
  fs.writeFileSync(html, `<body style="margin:0;display:flex;width:max-content;gap:8px;background:#888">${names.map((n) => `<img height="${height}" src="${pathToFileURL(path.join(OUT, `${n}.jpg`))}">`).join('')}`)
  try {
    await tab({ h: height }, async (t) => {
      await t.go(pathToFileURL(html).href, 300)
      await t.size(Math.ceil(await t.ev('document.body.scrollWidth')), height)
      await t.shot(name)
    })
  } finally { fs.rmSync(path.dirname(html), { recursive: true }) }
}
