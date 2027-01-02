// Frame rate of a page in Safari's engine: swift safari-fps.swift <url> ['<javascript that starts the animation>']
// A small window opens for a few seconds, because hidden windows are slowed down.
import Cocoa
import WebKit

let action = CommandLine.arguments.count > 2 ? CommandLine.arguments[2] : ""
let script = """
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const record = async (ms) => {
  const times = [], start = performance.now();
  while (performance.now() - start < ms) times.push(await new Promise(requestAnimationFrame));
  const gaps = times.slice(1).map((t, i) => t - times[i]).sort((a, b) => a - b);
  return `about ${Math.round(1000 / gaps[gaps.length >> 1])} frames per second, longest gap ${Math.round(gaps.at(-1))} ms`;
};
await wait(3000);
const still = await record(1000);
if (!action) return 'standing still: ' + still;
await new Function('return (async () => {' + action + '})()')();
return 'standing still: ' + still + '\\nin motion: ' + await record(1000);
"""

final class Delegate: NSObject, WKNavigationDelegate {
    func webView(_ view: WKWebView, didFinish navigation: WKNavigation!) {
        view.callAsyncJavaScript(script, arguments: ["action": action], in: nil, in: .page) { result in
            switch result { case .success(let text): print(text); exit(0); case .failure(let error): print("failed:", error); exit(1) }
        }
    }
    func webView(_ view: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) { print("could not load:", error.localizedDescription); exit(1) }
}

guard CommandLine.arguments.count > 1, let url = URL(string: CommandLine.arguments[1]) else { print("usage: swift safari-fps.swift <url> ['<javascript>']"); exit(1) }
print("Low Power Mode:", ProcessInfo.processInfo.isLowPowerModeEnabled ? "on" : "off", "| screen up to", NSScreen.main?.maximumFramesPerSecond ?? 0, "Hz")
let app = NSApplication.shared
app.setActivationPolicy(.accessory)
let configuration = WKWebViewConfiguration()
configuration.websiteDataStore = .nonPersistent()
let window = NSWindow(contentRect: NSRect(x: 120, y: 120, width: 1280, height: 800), styleMask: [.titled], backing: .buffered, defer: false)
let view = WKWebView(frame: window.contentLayoutRect, configuration: configuration)
let delegate = Delegate()
view.navigationDelegate = delegate
window.contentView = view
window.level = .floating
window.orderFrontRegardless()
view.load(URLRequest(url: url))
DispatchQueue.main.asyncAfter(deadline: .now() + 30) { print("no answer after 30 seconds"); exit(1) }
app.run()
