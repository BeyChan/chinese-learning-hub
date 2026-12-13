/**
 * 北云学堂 · 跨模块通用打印与隔空导出引擎（主站组卷与同步习字帖共用）
 * 参考 AIEnglish print-engine.js 设计：零构建依赖，兼容 file:// 与静态 HTTP。
 * 关键原则：所有系统打印必须在用户点击同步栈内直接触发 window.print()，
 * 严禁在 print() 前插入 await / setTimeout / postMessage 异步跳转，确保 iOS Safari 手势激活不丢失。
 */
(function (global) {
  "use strict";

  const MOBILE_PRINT_TIP =
    "连接与设备相同的 Wi-Fi；iPhone 可在 Safari 直接使用「系统打印 (AirPrint)」。微信、App 或主屏幕桌面模式若无法弹窗，请点击「导出 / 隔空打印」，在系统分享菜单中选择“打印”或“存储到文件”。";

  function sanitizeFilename(title) {
    const clean = String(title || "北云学堂练习纸").replace(/[^\w\u4e00-\u9fa5\-]+/g, "_").replace(/^_+|_+$/g, "");
    return clean || "北云学堂练习纸";
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isWeChat() {
    const ua = (global.navigator && global.navigator.userAgent) || "";
    return /micromessenger/i.test(ua);
  }

  function isIosStandalone() {
    const standalone = global.navigator && global.navigator.standalone;
    if (standalone) return true;
    try {
      return !!(global.matchMedia && global.matchMedia("(display-mode: standalone)").matches);
    } catch (_) {
      return false;
    }
  }

  function isNativeApp() {
    if (typeof global.Capacitor !== "undefined") {
      if (typeof global.Capacitor.isNativePlatform === "function") {
        return global.Capacitor.isNativePlatform();
      }
      return true;
    }
    const ua = (global.navigator && global.navigator.userAgent) || "";
    return /Capacitor|MobileApp/i.test(ua);
  }

  function isIosDevice() {
    const ua = (global.navigator && global.navigator.userAgent) || "";
    return (
      /iPad|iPhone|iPod/i.test(ua) ||
      (global.navigator && global.navigator.platform === "MacIntel" && global.navigator.maxTouchPoints > 1)
    );
  }

  function isInIframe() {
    try {
      return global.self !== global.top;
    } catch (_) {
      return true;
    }
  }

  function notify(onNotice, message) {
    if (typeof onNotice === "function") {
      onNotice(String(message || ""));
    }
  }

  /**
   * 将多张 JPEG 字节图像封装为标准 A4（595.28 x 841.89 pt）%PDF-1.4 二进制流
   * @param {{ width: number, height: number, data: Uint8Array }[]} images
   * @returns {Uint8Array|null}
   */
  function createPdf(images) {
    if (!Array.isArray(images) || !images.length) return null;

    let currentId = 2;
    const pageEntries = images.map((img) => ({
      pageId: ++currentId,
      contentId: ++currentId,
      imgId: ++currentId,
      img
    }));
    const pageObjIds = pageEntries.map((e) => e.pageId);
    const catalogId = 1;
    const pagesId = 2;

    const chunks = [];
    let byteLen = 0;
    const offsets = [];

    function addChunk(str) {
      const len = str.length;
      const buf = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        buf[i] = str.charCodeAt(i) & 0xff;
      }
      chunks.push(buf);
      byteLen += len;
    }

    function addObj(id, str) {
      offsets[id] = byteLen;
      addChunk(id + " 0 obj\n" + str + "\nendobj\n");
    }

    addChunk("%PDF-1.4\n");
    addObj(catalogId, "<< /Type /Catalog /Pages " + pagesId + " 0 R >>");
    addObj(
      pagesId,
      "<< /Type /Pages /Kids [" +
        pageObjIds.map((id) => id + " 0 R").join(" ") +
        "] /Count " +
        pageObjIds.length +
        " >>"
    );

    for (let i = 0; i < pageEntries.length; i++) {
      const entry = pageEntries[i];
      const img = entry.img;
      addObj(
        entry.pageId,
        "<< /Type /Page /Parent " +
          pagesId +
          " 0 R /MediaBox [0 0 595.28 841.89] /Contents " +
          entry.contentId +
          " 0 R /Resources << /XObject << /Im1 " +
          entry.imgId +
          " 0 R >> >> >>"
      );
      const stream = "q 595.28 0 0 841.89 0 0 cm /Im1 Do Q";
      addObj(entry.contentId, "<< /Length " + stream.length + " >>\nstream\n" + stream + "\nendstream");

      offsets[entry.imgId] = byteLen;
      addChunk(
        entry.imgId +
          " 0 obj\n<< /Type /XObject /Subtype /Image /Width " +
          img.width +
          " /Height " +
          img.height +
          " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " +
          img.data.length +
          " >>\nstream\n"
      );
      chunks.push(img.data);
      byteLen += img.data.length;
      addChunk("\nendstream\nendobj\n");
    }

    const xrefOffset = byteLen;
    let xref = "xref\n0 " + (currentId + 1) + "\n0000000000 65535 f \n";
    for (let i = 1; i <= currentId; i++) {
      xref += String(offsets[i]).padStart(10, "0") + " 00000 n \n";
    }
    addChunk(xref);
    addChunk(
      "trailer\n<< /Size " + (currentId + 1) + " /Root " + catalogId + " 0 R >>\nstartxref\n" + xrefOffset + "\n%%EOF"
    );

    const totalBuf = new Uint8Array(byteLen);
    let offset = 0;
    for (let i = 0; i < chunks.length; i++) {
      totalBuf.set(chunks[i], offset);
      offset += chunks[i].length;
    }
    return totalBuf;
  }

  /**
   * 调用按页 Canvas 绘制器生成多页 A4 PDF 字节数组
   */
  function canvasesToPdf(renderCanvas, pageCount) {
    if (typeof renderCanvas !== "function" || !pageCount) return null;
    const images = [];
    for (let i = 0; i < pageCount; i++) {
      const canvas = renderCanvas(i);
      if (!canvas || typeof canvas.toDataURL !== "function") continue;
      const dataUrl = canvas.toDataURL("image/jpeg", 0.92);
      const commaIdx = dataUrl.indexOf(",");
      if (commaIdx < 0) continue;
      const binary = atob(dataUrl.slice(commaIdx + 1));
      const len = binary.length;
      const bytes = new Uint8Array(len);
      for (let j = 0; j < len; j++) {
        bytes[j] = binary.charCodeAt(j);
      }
      images.push({ width: canvas.width, height: canvas.height, data: bytes });
    }
    if (!images.length) return null;
    return createPdf(images);
  }

  function triggerBlobDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }

  function downloadPdf(pdfBytes, title, onNotice) {
    if (!pdfBytes) return false;
    const safeTitle = sanitizeFilename(title);
    const blob = new Blob([pdfBytes], { type: "application/pdf" });
    triggerBlobDownload(blob, `${safeTitle}.pdf`);
    notify(onNotice, `已导出 A4 PDF 文件（${safeTitle}.pdf），可在文件或打印应用中直接打印。`);
    return true;
  }

  function buildStandaloneHtml({ title, pagesHtml, cssText, rootVars }) {
    const safeTitle = escapeHtml(title || "北云学堂练习纸");
    const varStyle = rootVars
      ? Object.entries(rootVars)
          .map(([k, v]) => `${k}: ${v};`)
          .join(" ")
      : "";
    return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${safeTitle} - A4 打印练习纸</title>
  <style>
    :root { ${varStyle} }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 0 0 32px;
      background: #eef2f8;
      display: flex;
      flex-direction: column;
      align-items: center;
      font-family: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, sans-serif;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .by-standalone-bar {
      position: sticky;
      top: 0;
      z-index: 9999;
      width: 100%;
      max-width: 210mm;
      background: #ffffff;
      border-bottom: 1px solid #d9e1ec;
      padding: 12px 18px;
      margin-bottom: 18px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      box-shadow: 0 8px 24px rgba(27, 67, 138, 0.08);
    }
    .by-standalone-bar span {
      font-size: 14px;
      color: #172033;
      font-weight: 600;
    }
    .by-standalone-bar button {
      background: #1b438a;
      color: #ffffff;
      border: none;
      padding: 9px 18px;
      border-radius: 999px;
      font-size: 13.5px;
      font-weight: 700;
      cursor: pointer;
      min-height: 40px;
    }
    ${cssText || ""}
    @page { size: A4 portrait; margin: 0; }
    @media print {
      .by-standalone-bar { display: none !important; }
      body { background: #ffffff !important; padding: 0 !important; }
      .a4-page { box-shadow: none !important; margin: 0 !important; page-break-after: always; break-after: page; }
      .a4-page:last-child { page-break-after: auto; break-after: auto; }
    }
  </style>
</head>
<body>
  <div class="by-standalone-bar">
    <span>${safeTitle} · A4 打印练习纸</span>
    <button type="button" onclick="window.print()">立即调起系统打印 (AirPrint)</button>
  </div>
  ${pagesHtml || ""}
  <script>
    window.addEventListener("DOMContentLoaded", function () {
      setTimeout(function () {
        try { window.print(); } catch (_) {}
      }, 350);
    });
  <\/script>
</body>
</html>`;
  }

  function downloadStandaloneHtml(html, title, onNotice) {
    if (!html) return false;
    try {
      const safeTitle = sanitizeFilename(title);
      const blob = new Blob([html], { type: "text/html;charset=utf-8" });
      triggerBlobDownload(blob, `${safeTitle}.html`);
      notify(onNotice, `已为您导出独立练习纸（${safeTitle}.html），可使用系统浏览器打开并连接 AirPrint 打印。`);
      return true;
    } catch (_) {
      notify(onNotice, "当前环境限制了导出，请使用系统浏览器打开本站。");
      return false;
    }
  }

  /**
   * 导出 PDF / 呼出系统隔空打印分享面板（iOS 分享菜单自带 AirPrint“打印”）
   */
  async function exportOrSharePrint({ title, pageCount, renderCanvas, buildStandaloneHtml: makeHtml, onNotice }) {
    if (!pageCount) {
      notify(onNotice, "当前没有可打印的内容，请先选择练习内容。");
      return false;
    }

    const safeTitle = sanitizeFilename(title);

    // 1. Capacitor 原生 App 若已桥接 PrintPlugin，优先调用原生打印
    if (global.Capacitor && global.Capacitor.Plugins && global.Capacitor.Plugins.PrintPlugin) {
      try {
        await global.Capacitor.Plugins.PrintPlugin.print();
        return true;
      } catch (capErr) {
        console.warn("[BeiyunPrint] Capacitor PrintPlugin error:", capErr);
      }
    }

    // 2. 纯前端 Canvas 生成真实多页 A4 PDF 文稿
    let pdfBytes = null;
    try {
      pdfBytes = canvasesToPdf(renderCanvas, pageCount);
    } catch (pdfErr) {
      console.warn("[BeiyunPrint] PDF generation failed:", pdfErr);
    }

    if (pdfBytes) {
      try {
        if (typeof global.File === "function" && global.navigator && typeof global.navigator.share === "function") {
          const pdfBlob = new Blob([pdfBytes], { type: "application/pdf" });
          const pdfFile = new File([pdfBlob], `${safeTitle}.pdf`, { type: "application/pdf" });
          if (!global.navigator.canShare || global.navigator.canShare({ files: [pdfFile] })) {
            await global.navigator.share({
              title: title || "北云学堂练习纸",
              files: [pdfFile]
            });
            return true;
          }
        }
      } catch (shareErr) {
        if (shareErr && shareErr.name === "AbortError") {
          return false;
        }
        console.warn("[BeiyunPrint] navigator.share failed, falling back to PDF download:", shareErr);
      }

      try {
        return downloadPdf(pdfBytes, title, onNotice);
      } catch (dlErr) {
        console.warn("[BeiyunPrint] PDF download failed:", dlErr);
      }
    }

    // 3. 降级为独立纯净 A4 HTML 文件导出
    if (typeof makeHtml === "function") {
      const html = makeHtml();
      if (html) return downloadStandaloneHtml(html, title, onNotice);
    }
    notify(onNotice, "当前环境暂不支持直接导出，请在 Safari 或 Chrome 浏览器中打开使用。");
    return false;
  }

  function applyVars(el, vars) {
    if (!el || !vars) return;
    Object.entries(vars).forEach(([key, val]) => {
      el.style.setProperty(key, val);
    });
  }

  function invokeWindowPrintWithFallback(win, opts, cleanup) {
    let beforePrintFired = false;
    let cleaned = false;
    const safeCleanup = () => {
      if (cleaned) return;
      cleaned = true;
      if (typeof cleanup === "function") cleanup();
    };
    const onBeforePrint = () => {
      beforePrintFired = true;
    };
    const onAfterPrint = () => {
      win.removeEventListener("beforeprint", onBeforePrint);
      win.removeEventListener("afterprint", onAfterPrint);
      safeCleanup();
    };

    try {
      win.addEventListener("beforeprint", onBeforePrint, { once: true });
      win.addEventListener("afterprint", onAfterPrint, { once: true });
    } catch (_) {}

    const fallbackTimer = setTimeout(() => {
      try {
        win.removeEventListener("beforeprint", onBeforePrint);
        win.removeEventListener("afterprint", onAfterPrint);
      } catch (_) {}
      safeCleanup();
    }, 90000);

    let printSucceeded = false;
    const t0 = Date.now();
    try {
      if (typeof win.focus === "function") win.focus();
      win.print();
      printSucceeded = true;
    } catch (err) {
      console.warn("[BeiyunPrint] window.print failed:", err);
    }

    // iOS 主屏幕 PWA（standalone）中 window.print() 可能既不抛错也不弹窗（瞬时返回）
    const silentIosStandaloneReturn = isIosStandalone() && !beforePrintFired && Date.now() - t0 < 200;
    if (!printSucceeded || silentIosStandaloneReturn) {
      clearTimeout(fallbackTimer);
      try {
        win.removeEventListener("beforeprint", onBeforePrint);
        win.removeEventListener("afterprint", onAfterPrint);
      } catch (_) {}
      safeCleanup();
      exportOrSharePrint(opts);
      return false;
    }
    return true;
  }

  /**
   * 统一系统打印入口：
   * - 同步保留用户点击激活手势；
   * - iframe 内自动同步写入顶层文档 #beiyunPrintPortal 后调用 window.top.print()；
   * - 微信 / 原生 App / iOS PWA 静默失效自动走 PDF 隔空打印降级。
   */
  function systemPrint(opts) {
    const options = opts || {};
    const { pageCount, getPortalHtml, getPortalVars, bodyClass, onNotice } = options;

    if (!pageCount || pageCount <= 0) {
      notify(onNotice, "当前没有可打印的内容，请先选择需要打印的项目。");
      return false;
    }

    if (isWeChat()) {
      notify(onNotice, "微信内无法直接调起系统打印，已为您准备 PDF 文件，请在系统菜单打印或点击右上角“在浏览器打开”。");
      exportOrSharePrint(Object.assign({}, options, { onNotice: null }));
      return false;
    }

    notify(onNotice, "");

    if (isNativeApp()) {
      exportOrSharePrint(options);
      return false;
    }

    // 处于同源 iframe 中：同步挂载顶层打印门户并调用 window.top.print()
    if (isInIframe() && typeof getPortalHtml === "function") {
      let topWin = null;
      let topDoc = null;
      let canAccessTop = false;
      try {
        topWin = global.top;
        topDoc = topWin && topWin.document;
        canAccessTop = !!(topWin && topDoc && topDoc.body && typeof topWin.print === "function");
      } catch (_) {
        canAccessTop = false;
      }

      if (canAccessTop) {
        let portal = topDoc.getElementById("beiyunPrintPortal");
        if (!portal) {
          portal = topDoc.createElement("div");
          portal.id = "beiyunPrintPortal";
          portal.setAttribute("aria-hidden", "true");
          topDoc.body.appendChild(portal);
        }
        applyVars(portal, typeof getPortalVars === "function" ? getPortalVars() : null);
        portal.innerHTML = getPortalHtml();
        topDoc.body.classList.add("beiyun-portal-printing");

        return invokeWindowPrintWithFallback(topWin, options, () => {
          topDoc.body.classList.remove("beiyun-portal-printing");
          portal.innerHTML = "";
        });
      }
    }

    // 顶层窗口（独立字帖页、主站组卷打印，或 file:// 跨域 iframe 回退）
    const activeBodyClass = bodyClass || "";
    if (activeBodyClass && document.body) {
      document.body.classList.add(activeBodyClass);
    }

    return invokeWindowPrintWithFallback(global, options, () => {
      if (activeBodyClass && document.body) {
        document.body.classList.remove(activeBodyClass);
      }
    });
  }

  global.BeiyunPrint = {
    MOBILE_PRINT_TIP,
    isWeChat,
    isIosStandalone,
    isNativeApp,
    isIosDevice,
    isInIframe,
    createPdf,
    canvasesToPdf,
    downloadPdf,
    buildStandaloneHtml,
    downloadStandaloneHtml,
    exportOrSharePrint,
    systemPrint
  };
})(typeof window !== "undefined" ? window : globalThis);
