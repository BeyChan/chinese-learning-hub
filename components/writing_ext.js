/**
 * 北云学堂 · 作文工坊扩展组件（作文 → 看图写话互动工坊 / 应用文与口语交际）
 *   1. renderPictureWriting: 1–2 年级纯 SVG 场景 + 六要素点选填空 + 一键拼成范段
 *   2. renderAppliedAndOral: 2–6 年级应用文标准格式 + 交互式格式找茬 + 口语交际情景话术卡
 */
window.BeiyunWritingExt = (function () {
  "use strict";

  const st = {
    sceneId: "",
    choices: {},      // { `${sceneId}_${key}`: value }
    appliedSub: "format", // "format" | "oral"
    activeFormatId: "",
    revealedBugs: {}  // { `${formatId}_${lineIdx}`: true }
  };

  function esc(str) {
    return window.BeiyunCore ? window.BeiyunCore.escapeHtml(str) : String(str == null ? "" : str);
  }

  function renderPictureWriting(container, ctx) {
    const scenes = (window.CHINESE_DATA && window.CHINESE_DATA.pictureWritingScenes) || [];
    if (!container || scenes.length === 0) return;

    const current = scenes.find((s) => s.id === st.sceneId) || scenes[0];
    st.sceneId = current.id;

    // 默认填充每项第一个选项，便于孩子直接点选替换
    const vals = {};
    current.prompts.forEach((p) => {
      const k = `${current.id}_${p.key}`;
      if (!st.choices[k]) st.choices[k] = p.options[0];
      vals[p.key] = st.choices[k];
    });

    const composed = `${vals.time}，在${vals.place}，${vals.who}${vals.action}。${vals.speech}${vals.feeling}`;

    container.innerHTML = `
      <div class="practice-type-strip" aria-label="选择看图写话场景">
        <span class="meta-line" style="font-weight:600;color:var(--ink-2);">选择图画场景：</span>
        ${scenes.map((s) => `
          <button type="button" class="practice-type-pill ${s.id === current.id ? "active" : ""}" data-pw-scene="${esc(s.id)}">
            《${esc(s.title)}》(${s.grade}年级)
          </button>
        `).join("")}
      </div>

      <div class="pw-grid">
        <section class="card-surface" style="padding:18px;min-width:0;">
          <div class="q-type-bar">
            <span class="q-type-tag">看图观察</span>
            <span class="meta-line">先看图，再选六要素拼成一段话</span>
          </div>
          <div class="pw-svg-frame">${current.svg}</div>
          <div class="pw-result-box">
            <div class="card-head" style="margin-bottom:8px;">
              <strong style="font-size:15px;color:var(--pine);">我的看图写话成品</strong>
              <div style="display:flex;gap:8px;">
                <button type="button" class="btn-quiet" id="pwSpeakBtn" style="padding:5px 10px;font-size:12.5px;">朗读成品</button>
                <button type="button" class="btn-quiet" id="pwCopyBtn" style="padding:5px 10px;font-size:12.5px;">复制文字</button>
              </div>
            </div>
            <p class="pw-composed-text">${esc(composed)}</p>
          </div>
        </section>

        <section class="card-surface" style="padding:18px;min-width:0;">
          <h3 style="margin:0 0 12px;font-size:16px;">六要素点选造句</h3>
          <div class="pw-prompts">
            ${current.prompts.map((p) => {
              const k = `${current.id}_${p.key}`;
              const curVal = st.choices[k];
              return `
                <div class="pw-prompt-group">
                  <div class="pw-prompt-label">${esc(p.label)}</div>
                  <div class="dict-pills">
                    ${p.options.map((opt) => `
                      <button type="button" class="pw-opt-chip ${curVal === opt ? "active" : ""}" data-pw-key="${esc(k)}" data-pw-val="${esc(opt)}">
                        ${esc(opt)}
                      </button>
                    `).join("")}
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        </section>
      </div>
    `;

    container.querySelectorAll("[data-pw-scene]").forEach((btn) => {
      btn.addEventListener("click", () => {
        st.sceneId = btn.dataset.pwScene;
        renderPictureWriting(container, ctx);
      });
    });

    container.querySelectorAll("[data-pw-key]").forEach((btn) => {
      btn.addEventListener("click", () => {
        st.choices[btn.dataset.pwKey] = btn.dataset.pwVal;
        renderPictureWriting(container, ctx);
      });
    });

    const speakBtn = container.querySelector("#pwSpeakBtn");
    if (speakBtn && ctx && ctx.onSpeak) {
      speakBtn.addEventListener("click", () => ctx.onSpeak(composed));
    }

    const copyBtn = container.querySelector("#pwCopyBtn");
    if (copyBtn && ctx && ctx.onCopy) {
      copyBtn.addEventListener("click", () => ctx.onCopy(composed));
    }
  }

  function renderAppliedAndOral(container, ctx) {
    const data = window.CHINESE_DATA && window.CHINESE_DATA.appliedWriting;
    if (!container || !data) return;

    const subBar = `
      <div class="practice-type-strip">
        <button type="button" class="practice-type-pill ${st.appliedSub === "format" ? "active" : ""}" data-aw-sub="format">应用文格式找茬（6 类）</button>
        <button type="button" class="practice-type-pill ${st.appliedSub === "oral" ? "active" : ""}" data-aw-sub="oral">口语交际高分话术（6 组）</button>
      </div>
    `;

    let body = "";
    if (st.appliedSub === "format") {
      const formats = data.formats || [];
      const cur = formats.find((f) => f.id === st.activeFormatId) || formats[0];
      st.activeFormatId = cur.id;

      body = `
        <div class="practice-type-strip" style="margin-top:-4px;">
          ${formats.map((f) => `
            <button type="button" class="dict-pill ${f.id === cur.id ? "active" : ""}" data-aw-fmt="${esc(f.id)}">
              ${esc(f.name)} (${f.grade}年级)
            </button>
          `).join("")}
        </div>

        <div class="pw-grid">
          <section class="card-surface" style="padding:20px;min-width:0;">
            <div class="q-type-bar">
              <span class="q-type-tag">${esc(cur.name)}标准格式</span>
              <span class="meta-line">${esc(cur.usage)}</span>
            </div>
            <ol class="lex-proverb-list" style="list-style:decimal;padding-left:20px;">
              ${cur.rules.map((r) => `<li>${esc(r)}</li>`).join("")}
            </ol>
          </section>

          <section class="card-surface" style="padding:20px;min-width:0;">
            <div class="q-type-bar">
              <span class="q-type-tag" style="color:var(--red-ink);background:var(--red-soft);">互动格式找茬</span>
              <span class="meta-line">点击下方有格式错误的行，找出丢分点！</span>
            </div>
            <div class="aw-paper">
              <div class="aw-paper-title">${esc(cur.bugSample.title)}</div>
              ${cur.bugSample.lines.map((ln, idx) => {
                const key = `${cur.id}_${idx}`;
                const revealed = Boolean(st.revealedBugs[key]);
                let cls = "aw-line-btn";
                if (revealed) cls += ln.bug ? " bug-found" : " bug-clean";
                return `
                  <button type="button" class="${cls}" data-aw-line="${esc(key)}">
                    <span>${esc(ln.text)}</span>
                    ${revealed ? `<small class="aw-fix-note">${ln.bug ? `找到错处：${esc(ln.fix)}` : "这一行格式正确"}</small>` : ""}
                  </button>
                `;
              }).join("")}
            </div>
          </section>
        </div>
      `;
    } else {
      body = `
        <div class="cards-two-col">
          ${(data.oralScenarios || []).map((sc) => `
            <article class="info-card">
              <div class="card-head" style="margin-bottom:8px;">
                <strong style="font-size:16px;color:var(--ink);">${esc(sc.title)}</strong>
                <span class="q-type-tag">${sc.grade}年级</span>
              </div>
              <p style="margin:0 0 10px;font-size:14px;color:var(--ink-2);line-height:1.55;"><strong>情景：</strong>${esc(sc.scene)}</p>
              <div class="classics-tip" style="margin-bottom:10px;"><strong>答题公式：</strong>${esc(sc.formula)}</div>
              <div class="aw-oral-sample">
                <strong>高分示范：</strong>${esc(sc.sample)}
              </div>
            </article>
          `).join("")}
        </div>
      `;
    }

    container.innerHTML = subBar + body;

    container.querySelectorAll("[data-aw-sub]").forEach((btn) => {
      btn.addEventListener("click", () => {
        st.appliedSub = btn.dataset.awSub;
        renderAppliedAndOral(container, ctx);
      });
    });

    container.querySelectorAll("[data-aw-fmt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        st.activeFormatId = btn.dataset.awFmt;
        renderAppliedAndOral(container, ctx);
      });
    });

    container.querySelectorAll("[data-aw-line]").forEach((btn) => {
      btn.addEventListener("click", () => {
        st.revealedBugs[btn.dataset.awLine] = true;
        renderAppliedAndOral(container, ctx);
      });
    });
  }

  return {
    renderPictureWriting,
    renderAppliedAndOral
  };
})();
