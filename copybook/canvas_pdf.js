/**
 * 同步习字帖 · 纯 Canvas 2D A4 PDF 分页渲染器
 * 用于移动端（iOS Safari / PWA / 微信 / Capacitor）生成高保真矢量感 A4 PDF，
 * 完全规避 SVG foreignObject 在 iOS Canvas 上的污染限制。
 */
(function (global) {
  "use strict";

  const W = 1240; // 210mm @ 150dpi
  const H = 1754; // 297mm @ 150dpi
  const MM = W / 210;
  const PT = MM * (25.4 / 72);

  const FONT_UI = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, sans-serif';
  const FONT_KAI = '"Kaiti SC", "STKaiti", "KaiTi", "Songti SC", serif';
  const FONT_PINYIN = '"Century Gothic", "Futura", "Comic Sans MS", "Chalkboard SE", Arial, sans-serif';

  function hexToRgba(hex, alpha) {
    const clean = String(hex || "#c84b31").replace("#", "");
    const full = clean.length === 3
      ? clean.split("").map((c) => c + c).join("")
      : clean.padEnd(6, "0").slice(0, 6);
    const r = parseInt(full.slice(0, 2), 16) || 0;
    const g = parseInt(full.slice(2, 4), 16) || 0;
    const b = parseInt(full.slice(4, 6), 16) || 0;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function createA4Canvas() {
    if (typeof document === "undefined" || typeof document.createElement !== "function") return null;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    return canvas;
  }

  function drawDashedLine(ctx, x1, y1, x2, y2, dash, color, width) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width || 1;
    if (dash && dash.length) ctx.setLineDash(dash);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  function fitText(ctx, text, maxWidth) {
    const s = String(text || "");
    if (ctx.measureText(s).width <= maxWidth) return s;
    let lo = 0;
    let hi = s.length;
    while (lo < hi) {
      const mid = Math.ceil((lo + hi) / 2);
      if (ctx.measureText(s.slice(0, mid) + "…").width <= maxWidth) lo = mid;
      else hi = mid - 1;
    }
    return s.slice(0, lo) + "…";
  }

  function drawA4Chrome(ctx, { title, subtitle, scoreField, showStudentBar, gridColor, footerLeft, pageIndex, totalPages }) {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);

    const padX = 12 * MM;
    const padTop = 11 * MM;
    const padBottom = 9 * MM;
    const contentW = W - padX * 2;
    const color = gridColor || "#c84b31";

    // 页眉标题
    const headerBaselineY = padTop + 5.2 * MM;
    ctx.textBaseline = "alphabetic";
    ctx.textAlign = "left";

    let cursorX = padX;
    ctx.fillStyle = "#1c2420";
    ctx.font = `600 ${Math.round(12 * PT)}px ${FONT_KAI}`;
    const brandText = "北云学堂 · ";
    ctx.fillText(brandText, cursorX, headerBaselineY);
    cursorX += ctx.measureText(brandText).width;

    ctx.font = `700 ${Math.round(13.5 * PT)}px ${FONT_KAI}`;
    const maxTitleW = showStudentBar ? contentW * 0.48 : contentW * 0.72;
    const mainTitle = fitText(ctx, title || "", maxTitleW);
    ctx.fillText(mainTitle, cursorX, headerBaselineY);
    cursorX += ctx.measureText(mainTitle).width + 2.2 * MM;

    if (subtitle) {
      ctx.fillStyle = "#5e6a63";
      ctx.font = `${Math.round(8 * PT)}px ${FONT_UI}`;
      ctx.fillText(subtitle, cursorX, headerBaselineY);
    }

    // 学生信息栏（右对齐）
    if (showStudentBar) {
      ctx.textAlign = "right";
      ctx.font = `${Math.round(8.2 * PT)}px ${FONT_UI}`;
      let rx = padX + contentW;

      if (scoreField) {
        ctx.strokeStyle = "#6b756f";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(rx - 8.5 * MM, headerBaselineY + 0.6 * MM);
        ctx.lineTo(rx, headerBaselineY + 0.6 * MM);
        ctx.stroke();
        rx -= 9.3 * MM;
        ctx.fillStyle = "#3a443e";
        ctx.fillText(scoreField, rx, headerBaselineY);
        rx -= ctx.measureText(scoreField).width + 2.5 * MM;
      } else {
        ctx.fillStyle = color;
        ctx.font = `${Math.round(9 * PT)}px ${FONT_UI}`;
        const stars = "☆☆☆☆☆";
        ctx.fillText(stars, rx, headerBaselineY);
        rx -= ctx.measureText(stars).width + 1 * MM;
        ctx.fillStyle = "#3a443e";
        ctx.font = `${Math.round(8.2 * PT)}px ${FONT_UI}`;
        ctx.fillText("评价", rx, headerBaselineY);
        rx -= ctx.measureText("评价").width + 2.5 * MM;
      }

      const fields = [
        { label: "日期", lineW: 11 * MM },
        { label: "姓名", lineW: 11 * MM },
        { label: "班级", lineW: 8.5 * MM }
      ];
      fields.forEach((f) => {
        ctx.strokeStyle = "#6b756f";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(rx - f.lineW, headerBaselineY + 0.6 * MM);
        ctx.lineTo(rx, headerBaselineY + 0.6 * MM);
        ctx.stroke();
        rx -= f.lineW + 0.8 * MM;
        ctx.fillStyle = "#3a443e";
        ctx.fillText(f.label, rx, headerBaselineY);
        rx -= ctx.measureText(f.label).width + 2.5 * MM;
      });
    }

    const headerBottomY = padTop + 8 * MM;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(padX, headerBottomY);
    ctx.lineTo(padX + contentW, headerBottomY);
    ctx.stroke();

    // 页脚
    const footerLineY = H - padBottom - 5.2 * MM;
    ctx.strokeStyle = "rgba(0, 0, 0, 0.14)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padX, footerLineY);
    ctx.lineTo(padX + contentW, footerLineY);
    ctx.stroke();

    const footerTextY = H - padBottom - 1.2 * MM;
    ctx.fillStyle = "#6b756f";
    ctx.font = `${Math.round(7.8 * PT)}px ${FONT_UI}`;
    ctx.textAlign = "left";
    ctx.fillText(String(footerLeft || "").replace(/\u00a0/g, " "), padX, footerTextY);
    ctx.textAlign = "right";
    ctx.fillText(`第 ${pageIndex + 1} 页 / 共 ${totalPages} 页`, padX + contentW, footerTextY);

    return {
      padX,
      contentW,
      bodyTopY: headerBottomY + 3 * MM,
      bodyBottomY: footerLineY - 2 * MM
    };
  }

  function drawGridLines(ctx, x, y, size, gridType, gridColor) {
    if (gridType === "mi") {
      drawDashedLine(ctx, x + size / 2, y, x + size / 2, y + size, [4, 4], hexToRgba(gridColor, 0.55), 1.2);
      drawDashedLine(ctx, x, y + size / 2, x + size, y + size / 2, [4, 4], hexToRgba(gridColor, 0.55), 1.2);
      drawDashedLine(ctx, x, y, x + size, y + size, [3, 4], hexToRgba(gridColor, 0.4), 1);
      drawDashedLine(ctx, x + size, y, x, y + size, [3, 4], hexToRgba(gridColor, 0.4), 1);
    } else if (gridType === "hui") {
      drawDashedLine(ctx, x + size / 2, y, x + size / 2, y + size, [3, 4], hexToRgba(gridColor, 0.35), 1);
      drawDashedLine(ctx, x, y + size / 2, x + size, y + size / 2, [3, 4], hexToRgba(gridColor, 0.35), 1);
      ctx.save();
      ctx.strokeStyle = hexToRgba(gridColor, 0.55);
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 3]);
      ctx.strokeRect(x + size * 0.2, y + size * 0.14, size * 0.6, size * 0.72);
      ctx.restore();
    } else {
      drawDashedLine(ctx, x + size / 2, y, x + size / 2, y + size, [4, 4], hexToRgba(gridColor, 0.55), 1.2);
      drawDashedLine(ctx, x, y + size / 2, x + size, y + size / 2, [4, 4], hexToRgba(gridColor, 0.55), 1.2);
    }
  }

  function drawCharInfoBar(ctx, x, y, width, leftText, rightText) {
    ctx.save();
    ctx.textBaseline = "middle";
    ctx.font = `${Math.round(7.8 * PT)}px ${FONT_UI}`;
    let rightW = 0;
    if (rightText) {
      ctx.fillStyle = "#3a443e";
      ctx.textAlign = "right";
      ctx.fillText(rightText, x + width - 0.5 * MM, y + 2 * MM);
      rightW = ctx.measureText(rightText).width + 4 * MM;
    }
    if (leftText) {
      ctx.fillStyle = "#3a443e";
      ctx.textAlign = "left";
      ctx.fillText(fitText(ctx, leftText, Math.max(40, width - rightW - 1 * MM)), x + 0.5 * MM, y + 2 * MM);
    }
    ctx.restore();
  }

  function renderCharPage({ pageItems, pageIndex, totalPages, state }) {
    const canvas = createA4Canvas();
    if (!canvas) return null;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    const color = state.gridColor || "#c84b31";
    const traceOpacity = Number(state.traceOpacity || 30) / 100;
    const chrome = drawA4Chrome(ctx, {
      title: (state.sheetTitle || "").trim() || "一年级语文上册同步字帖",
      subtitle: "统编教材",
      showStudentBar: state.showStudentBar !== false,
      gridColor: color,
      footerLeft: "头正 · 身直 · 臂开 · 足安  |  先描红，再临摹",
      pageIndex,
      totalPages
    });

    const x0 = chrome.padX;
    const contentW = chrome.contentW;
    const rowGap = 2.6 * MM;
    const hasInfoBar = state.showMeta || state.showOrder || state.showWords;
    const cellSize = contentW / (Number(state.cols) || 10);
    const traceLimit = Math.min(Number(state.traceCount) || 0, (Number(state.cols) || 10) - 1);
    const fontPxMap = { 8: 17.5 * MM, 10: 14.2 * MM, 12: 11.8 * MM };
    const hanziFontPx = fontPxMap[state.cols] || 14.2 * MM;

    let y = chrome.bodyTopY;

    pageItems.forEach((item) => {
      if (item.type === "header") {
        const badgeText = String(item.title || "");
        ctx.save();
        ctx.font = `700 ${Math.round(8.5 * PT)}px ${FONT_UI}`;
        const bw = ctx.measureText(badgeText).width + 4.4 * MM;
        const bh = 5 * MM;
        const by = y + 0.5 * MM;
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(x0, by, bw, bh, 1.2 * MM);
        ctx.stroke();
        ctx.fillStyle = color;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(badgeText, x0 + bw / 2, by + bh / 2);
        drawDashedLine(ctx, x0 + bw + 2.5 * MM, by + bh / 2, x0 + contentW, by + bh / 2, [4, 4], hexToRgba(color, 0.45), 1);
        ctx.restore();
        y += 6 * MM + rowGap;
        return;
      }

      if (item.type === "pinyin") {
        const d = item.data;
        if (hasInfoBar) {
          const left = [
            state.showMeta ? `类别：${d.category || ""}  位置：${d.zone || ""}` : "",
            state.showOrder && d.tip ? `书写：${d.tip}` : ""
          ].filter(Boolean).join("    ");
          const right = state.showWords && d.tones ? `四声：${d.tones}` : "";
          drawCharInfoBar(ctx, x0, y, contentW, left, right);
          y += 5.2 * MM;
        }
        const stripH = 15 * MM;
        ctx.save();
        ctx.fillStyle = hexToRgba(color, 0.045);
        ctx.fillRect(x0, y + stripH / 3, contentW, stripH / 3);
        drawDashedLine(ctx, x0, y + stripH / 3, x0 + contentW, y + stripH / 3, [6, 5], hexToRgba(color, 0.72), 1.3);
        drawDashedLine(ctx, x0, y + (stripH * 2) / 3, x0 + contentW, y + (stripH * 2) / 3, [6, 5], hexToRgba(color, 0.72), 1.3);
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.4;
        ctx.strokeRect(x0, y, contentW, stripH);

        const isWide = String(d.char || "").length >= 3;
        const slotCount = isWide ? 6 : 8;
        const slotW = contentW / slotCount;
        const pyTraceLimit = Math.min(Number(state.traceCount) || 0, slotCount - 1);
        const pySize = isWide ? 9.4 * MM : 10.6 * MM;

        ctx.font = `500 ${Math.round(pySize)}px ${FONT_PINYIN}`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        for (let i = 0; i < slotCount; i++) {
          const sx = x0 + i * slotW;
          if (i > 0) {
            drawDashedLine(ctx, sx, y, sx, y + stripH, [3, 3], "rgba(128,128,128,0.25)", 1);
          }
          if (i === 0) {
            ctx.fillStyle = "#161b18";
            ctx.fillText(d.char, sx + slotW / 2, y + stripH * 0.48);
          } else if (i <= pyTraceLimit) {
            if (state.fontStyle === "hollow") {
              ctx.strokeStyle = `rgba(22, 27, 24, ${Math.min(1, traceOpacity + 0.2)})`;
              ctx.lineWidth = 1.1;
              ctx.strokeText(d.char, sx + slotW / 2, y + stripH * 0.48);
            } else {
              ctx.fillStyle = `rgba(22, 27, 24, ${traceOpacity})`;
              ctx.fillText(d.char, sx + slotW / 2, y + stripH * 0.48);
            }
          }
        }
        ctx.restore();
        y += stripH + rowGap;
        return;
      }

      // 汉字田字格描红行
      const d = item.data;
      if (hasInfoBar) {
        const metaParts = [];
        if (state.showMeta) {
          if (d.radical) metaParts.push(`部首：${d.radical}`);
          if (d.strokes) metaParts.push(`笔画：${d.strokes}画`);
          if (d.structure) metaParts.push(`结构：${d.structure}`);
        }
        if (state.showOrder && d.order) metaParts.push(`笔顺：${d.order}`);
        const left = metaParts.length ? metaParts.join("  ") : `自定义练习字：${d.char}`;
        const right = (state.showWords && d.words && d.words.length)
          ? `组词：${d.words.join("、")}`
          : (metaParts.length ? "" : "组词：________________");
        drawCharInfoBar(ctx, x0, y, contentW, left, right);
        y += 5.2 * MM;
      }

      const pyH = state.showPinyin ? 6.2 * MM : 0;
      const boxY = y + pyH;
      const cols = Number(state.cols) || 10;

      for (let c = 0; c < cols; c++) {
        const cx = x0 + c * cellSize;
        if (state.showPinyin) {
          drawDashedLine(ctx, cx, y + pyH / 3, cx + cellSize, y + pyH / 3, [3, 3], hexToRgba(color, 0.5), 1);
          drawDashedLine(ctx, cx, y + (pyH * 2) / 3, cx + cellSize, y + (pyH * 2) / 3, [3, 3], hexToRgba(color, 0.5), 1);
          ctx.strokeStyle = color;
          ctx.lineWidth = 1.3;
          ctx.strokeRect(cx, y, cellSize, pyH);
          if (d.pinyin && (c === 0 || (c === 1 && traceLimit >= 1))) {
            ctx.save();
            ctx.font = `500 ${Math.round(9 * PT)}px ${FONT_PINYIN}`;
            ctx.fillStyle = c === 0 ? "#1c2420" : "rgba(28, 36, 32, 0.35)";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(d.pinyin, cx + cellSize / 2, y + pyH * 0.46);
            ctx.restore();
          }
        }

        drawGridLines(ctx, cx, boxY, cellSize, state.gridType, color);
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.3;
        ctx.strokeRect(cx, boxY, cellSize, cellSize);

        if (c === 0 || c <= traceLimit) {
          ctx.save();
          ctx.font = `${Math.round(hanziFontPx)}px ${FONT_KAI}`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          if (c === 0) {
            ctx.fillStyle = "#161b18";
            ctx.fillText(d.char, cx + cellSize / 2, boxY + cellSize * 0.51);
          } else if (state.fontStyle === "hollow") {
            ctx.strokeStyle = `rgba(22, 27, 24, ${Math.min(1, traceOpacity + 0.18)})`;
            ctx.lineWidth = 1.2;
            ctx.strokeText(d.char, cx + cellSize / 2, boxY + cellSize * 0.51);
          } else {
            ctx.fillStyle = `rgba(22, 27, 24, ${traceOpacity})`;
            ctx.fillText(d.char, cx + cellSize / 2, boxY + cellSize * 0.51);
          }
          ctx.restore();
        }
      }

      y += pyH + cellSize + rowGap;
    });

    return canvas;
  }

  function renderWordsPage({ pageItems, pageIndex, totalPages, meta, wordStyle, wordShowAnswers, gridColor, traceOpacity, showStudentBar }) {
    const canvas = createA4Canvas();
    if (!canvas) return null;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    const color = gridColor || "#c84b31";
    const modeLabel = wordStyle === "trace" ? "描红练字版" : "空白默写卷";
    const chrome = drawA4Chrome(ctx, {
      title: (meta && meta.wordTitle) || "看拼音写词语卷",
      subtitle: (meta && meta.wordSubtitle) || modeLabel,
      scoreField: "得分",
      showStudentBar: showStudentBar !== false,
      gridColor: color,
      footerLeft: `${modeLabel} · 书写工整、不写错别字`,
      pageIndex,
      totalPages
    });

    const boxSize = 13.5 * MM;
    const charGap = 1.2 * MM;
    const blockGapX = 6 * MM;
    const blockGapY = 7 * MM;
    const pyH = 5.7 * MM;

    let curX = chrome.padX;
    let curY = chrome.bodyTopY + 2 * MM;
    const maxRight = chrome.padX + chrome.contentW;

    (pageItems || []).forEach((it) => {
      const chars = Array.from(it.word || "");
      const pys = String(it.pinyin || "").trim().split(/\s+/);
      const blockW = chars.length * boxSize + Math.max(0, chars.length - 1) * charGap;

      if (curX > chrome.padX && curX + blockW > maxRight + 0.5) {
        curX = chrome.padX;
        curY += pyH + boxSize + blockGapY;
      }

      chars.forEach((ch, cIdx) => {
        const bx = curX + cIdx * (boxSize + charGap);
        const pyText = pys[cIdx] || "";
        if (pyText) {
          ctx.save();
          ctx.font = `${Math.round(9.5 * PT)}px ${FONT_PINYIN}`;
          ctx.fillStyle = "#374151";
          ctx.textAlign = "center";
          ctx.textBaseline = "bottom";
          ctx.fillText(pyText, bx + boxSize / 2, curY + pyH - 1.2 * MM);
          ctx.restore();
        }

        const boxTop = curY + pyH;
        drawDashedLine(ctx, bx, boxTop + boxSize / 2, bx + boxSize, boxTop + boxSize / 2, [4, 4], hexToRgba(color, 0.45), 1);
        drawDashedLine(ctx, bx + boxSize / 2, boxTop, bx + boxSize / 2, boxTop + boxSize, [4, 4], hexToRgba(color, 0.45), 1);
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(bx, boxTop, boxSize, boxSize);

        if (wordStyle === "trace") {
          ctx.save();
          ctx.font = `${Math.round(27 * PT)}px ${FONT_KAI}`;
          ctx.fillStyle = `rgba(17, 24, 39, ${Number(traceOpacity || 0.3)})`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(ch, bx + boxSize / 2, boxTop + boxSize * 0.52);
          ctx.restore();
        }
      });

      curX += blockW + blockGapX;
    });

    if (wordShowAnswers && pageItems && pageItems.length) {
      const answerStr = "本页参考答案：" + pageItems.map((it, i) => `${i + 1}.${it.word}`).join("　");
      ctx.save();
      ctx.font = `${Math.round(8.5 * PT)}px ${FONT_UI}`;
      const lines = [];
      let curLine = "";
      for (const ch of answerStr) {
        if (ctx.measureText(curLine + ch).width > chrome.contentW) {
          lines.push(curLine);
          curLine = ch;
        } else {
          curLine += ch;
        }
      }
      if (curLine) lines.push(curLine);

      const lineH = 4.6 * MM;
      const ansTop = chrome.bodyBottomY - lines.length * lineH - 2 * MM;
      drawDashedLine(ctx, chrome.padX, ansTop - 2 * MM, maxRight, ansTop - 2 * MM, [4, 4], "#cbd5e1", 1);
      ctx.fillStyle = "#64748b";
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      lines.forEach((line, idx) => {
        ctx.fillText(line, chrome.padX, ansTop + idx * lineH);
      });
      ctx.restore();
    }

    return canvas;
  }

  function renderPoetryPage({ pageCells, pageIndex, totalPages, item, poetryStyle, title, subtitle, gridColor, traceOpacity, showStudentBar }) {
    const canvas = createA4Canvas();
    if (!canvas) return null;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    const color = gridColor || "#c84b31";
    const chrome = drawA4Chrome(ctx, {
      title: title || "古诗文硬笔临摹纸",
      subtitle: subtitle || "",
      showStudentBar: showStudentBar !== false,
      gridColor: color,
      footerLeft: "字距均匀 · 行气贯通 · 标点占格 · 卷面整洁",
      pageIndex,
      totalPages
    });

    let y = chrome.bodyTopY;
    if (pageIndex === 0 && item) {
      y += 2 * MM;
      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillStyle = "#111827";
      ctx.font = `700 ${Math.round(18 * PT)}px ${FONT_KAI}`;
      ctx.fillText(item.title || "", chrome.padX + chrome.contentW / 2, y);
      y += 8 * MM;
      if (item.author) {
        ctx.fillStyle = "#4b5563";
        ctx.font = `${Math.round(10 * PT)}px ${FONT_UI}`;
        ctx.fillText(item.author, chrome.padX + chrome.contentW / 2, y);
        y += 6 * MM;
      }
      ctx.restore();
      y += 3 * MM;
    }

    const cols = 14;
    const gapX = 0.8 * MM;
    const gapY = 1.6 * MM;
    const cellSize = (chrome.contentW - (cols - 1) * gapX) / cols;
    const traceAlpha = Number(traceOpacity || 0.3);

    (pageCells || []).forEach((cell, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const cx = chrome.padX + col * (cellSize + gapX);
      const cy = y + row * (cellSize + gapY);
      if (cy + cellSize > chrome.bodyBottomY) return;

      drawDashedLine(ctx, cx, cy + cellSize / 2, cx + cellSize, cy + cellSize / 2, [3, 3], hexToRgba(color, 0.35), 0.9);
      drawDashedLine(ctx, cx + cellSize / 2, cy, cx + cellSize / 2, cy + cellSize, [3, 3], hexToRgba(color, 0.35), 0.9);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.3;
      ctx.strokeRect(cx, cy, cellSize, cellSize);

      if (cell && cell.ch && cell.cls !== "blank") {
        ctx.save();
        const alpha = cell.cls === "hint" ? 0.88 : (poetryStyle === "blank" ? 0 : traceAlpha);
        ctx.font = `${Math.round(21 * PT)}px ${FONT_KAI}`;
        ctx.fillStyle = `rgba(17, 24, 39, ${alpha})`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(cell.ch, cx + cellSize / 2, cy + cellSize * 0.52);
        ctx.restore();
      }
    });

    return canvas;
  }

  global.CopybookCanvasPdf = {
    renderCharPage,
    renderWordsPage,
    renderPoetryPage
  };
})(window);
