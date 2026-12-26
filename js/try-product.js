(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };

  // demo/demo-led.js
  function digits(str, x, y, step, colour) {
    let dots = "";
    [...str].forEach(
      (char, i) => glyph[char]?.forEach((bits, r) => {
        for (let c = 0; c < 5; c++)
          if (bits & 16 >> c)
            dots += `<circle cx="${x + (i * 6 + c) * step}" cy="${y + r * step}" r="${step * 0.365}"/>`;
      })
    );
    return `<g fill="${colour}">${dots}</g>`;
  }
  var glyph;
  var init_demo_led = __esm({
    "demo/demo-led.js"() {
      glyph = {
        K: [17, 18, 20, 24, 20, 18, 17],
        Q: [14, 17, 17, 17, 21, 18, 13],
        X: [17, 17, 10, 4, 10, 17, 17],
        Z: [31, 1, 2, 4, 8, 16, 31],
        "-": [0, 0, 0, 31, 0, 0, 0],
        ".": [0, 0, 0, 0, 0, 4, 4],
        B: [30, 17, 17, 30, 17, 17, 30],
        C: [14, 17, 16, 16, 16, 17, 14],
        J: [7, 2, 2, 2, 2, 18, 12],
        L: [16, 16, 16, 16, 16, 16, 31],
        P: [30, 17, 17, 30, 16, 16, 16],
        V: [17, 17, 17, 17, 17, 10, 4],
        Y: [17, 17, 10, 4, 4, 4, 4],
        G: [14, 17, 16, 23, 17, 17, 14],
        0: [14, 17, 17, 17, 17, 17, 14],
        1: [4, 12, 4, 4, 4, 4, 14],
        2: [14, 17, 1, 2, 4, 8, 31],
        3: [30, 1, 1, 14, 1, 1, 30],
        4: [2, 6, 10, 18, 31, 2, 2],
        5: [31, 16, 16, 30, 1, 1, 30],
        6: [14, 16, 16, 30, 17, 17, 14],
        7: [31, 1, 2, 4, 8, 8, 8],
        8: [14, 17, 17, 14, 17, 17, 14],
        9: [14, 17, 17, 15, 1, 1, 14],
        A: [14, 17, 17, 31, 17, 17, 17],
        D: [30, 17, 17, 17, 17, 17, 30],
        E: [31, 16, 16, 30, 16, 16, 31],
        F: [31, 16, 16, 30, 16, 16, 16],
        H: [17, 17, 17, 31, 17, 17, 17],
        I: [14, 4, 4, 4, 4, 4, 14],
        M: [17, 27, 21, 21, 17, 17, 17],
        N: [17, 25, 25, 21, 19, 19, 17],
        O: [14, 17, 17, 17, 17, 17, 14],
        R: [30, 17, 17, 30, 20, 18, 17],
        S: [15, 16, 16, 14, 1, 1, 30],
        T: [31, 4, 4, 4, 4, 4, 4],
        U: [17, 17, 17, 17, 17, 17, 14],
        W: [17, 17, 17, 21, 21, 21, 10],
        ":": [0, 4, 4, 0, 4, 4, 0]
      };
    }
  });

  // demo/demo-face.js
  function grid(x, y, w, h, str, ink, align = "middle", bg = "#08090b", pitch = 0) {
    const step = Math.min(pitch || h * 0.106, (w - 4) / (str.length * 6 - 1));
    const inkWidth = (str.length * 6 - 2) * step;
    const start = align === "right" ? x + w - 3 - step * 0.5 - inkWidth : align === "left" ? x + step : x + (w - inkWidth) / 2;
    return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${bg}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#matrix)"/><g filter="url(#bloom)">${digits(str, start, y + h / 2 - step * 3, step, ink)}</g></g>`;
  }
  function surface() {
    return `<defs><pattern id="matrix" width="1.85" height="1.8" patternUnits="userSpaceOnUse"><circle cx=".92" cy=".9" r=".57" fill="#b4bbcb" opacity=".24"/></pattern>
 <filter id="bloom" x="-30%" y="-40%" width="160%" height="180%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation=".49"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffffff" stop-opacity=".09"/><stop offset=".48" stop-color="#ffffff" stop-opacity="0"/></linearGradient></defs>`;
  }
  function seven(str, x, y, width, height, ink, off = "#19191a", slant = 0) {
    const count = [...str].reduce((n, c) => n + (c === ":" ? 0.37 : 1), 0), unit = width / count;
    let body = "";
    for (const ch of str) {
      if (ch === ":") {
        body += `<g fill="${ink}" filter="url(#bloom)"><rect x="${x + unit * 0.11}" y="${y + height * 0.29}" width="${unit * 0.15}" height="${height * 0.098}" rx="1"/><rect x="${x + unit * 0.11}" y="${y + height * 0.61}" width="${unit * 0.15}" height="${height * 0.098}" rx="1"/></g>`;
        x += unit * 0.37;
        continue;
      }
      const active = ["abcdef", "bc", "abdeg", "abcdg", "bcfg", "acdfg", "acdefg", "abc", "abcdefg", "abcdfg"][Number.parseInt(ch)] || "";
      const bars = [
        "6,0 34,0 38,3 33,9 7,9 2,3",
        "39,4 40,8 40,31 36,35 32,31 32,10",
        "36,37 40,41 40,64 39,68 32,62 32,41",
        "2,69 7,63 33,63 38,69 34,72 6,72",
        "0,41 4,37 8,41 8,62 1,68 0,64",
        "0,8 1,4 8,10 8,31 4,35 0,31",
        "5,36 9,32 31,32 35,36 31,40 9,40"
      ];
      body += `<g transform="translate(${x + unit * 0.1} ${y}) scale(${unit * 0.8 / 40} ${height / 72}) skewX(${slant})">${bars.map((v, i) => `<polygon points="${v}" fill="${active.includes("abcdefg"[i]) ? ink : off}"/>`).join("")}</g>`;
      x += unit;
    }
    return body;
  }
  function lcd(date, scheduled, reminder) {
    const days = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate(), start = new Date(date.getFullYear(), date.getMonth(), 1).getDay();
    const title = date.toLocaleDateString(
      "en-GB",
      scheduled ? { weekday: "short", day: "numeric", month: "short" } : { month: "long", year: "numeric" }
    ).replace(",", "").toUpperCase();
    let face = `<rect width="105" height="81" rx="3" fill="#06132c"/><rect width="105" height="14" rx="2" fill="#10346b"/><path stroke="#fff" fill="none" d="M5 4h10v8H5zM5 6h10M7 2v3M13 2v3"/>` + textAt(61, 7, 9, title);
    if (scheduled) {
      face += textAt(52, 21, 8, "TODAY'S SCHEDULE", "#75ecff");
      ["09:00", "13:00", "16:30"].forEach((t, i) => {
        const v = [reminder, "Lunch", "Project review"][i];
        face += `<path d="M3 ${27 + i * 12}h99" stroke="#35516d" stroke-width=".6"/>` + textAt(5, 33 + i * 12, 8, t, "white", "start") + textAt(35, 33 + i * 12, Math.min(8, 112 / Math.max(1, v.length)), v, "white", "start", 400);
      });
      face += textAt(52, 72, 8, "24°C    /    Alarm 07:30", "#9ee9ff");
    } else {
      ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].forEach(
        (s, i) => face += textAt(8 + 14.7 * i, 20, 7.5, s, "#68edff")
      );
      for (let j = 1; j <= days; j++) {
        const pos = start + j - 1, x = 8 + pos % 7 * 14.7, y = 30 + Math.floor(pos / 7) * 9.2, on = j === date.getDate();
        if (on) face += `<rect x="${x - 6.5}" y="${y - 4.5}" width="13" height="9" fill="#93ffd4"/>`;
        face += textAt(x, y, 7.6, j, on ? "#052633" : "#fff", "middle", 500);
      }
    }
    return face;
  }
  function timerDigits(value, warning) {
    const defs = ["#9ec3ff", "#d8e1ff", "#19f2ff", "#ff6158"].map(
      (c, i) => `<pattern id="timer${i}" width=".62" height=".69" patternUnits="userSpaceOnUse"><rect width=".51" height=".56" rx=".2" fill="${c}"/></pattern>`
    ).join("");
    let html = "<defs>" + defs + "</defs>";
    const paths = [
      "M2 0H8L10 2V12L8 14H2L0 12V2ZM2.3 2.2V11.8H7.7V2.2Z",
      "M2 2L5 0H7V12H9V14H1V12H4.5V3L2 4Z",
      "M0 0H8L10 2V6L8 8H2V12H10V14H0V8L2 6H8V2H0Z",
      "M0 0H8L10 2V5L8 7L10 9V12L8 14H0V12H8V8H3V6H8V2H0Z",
      "M6 0H8V9H10V11H8V14H6V11H0V8ZM6 4L2 9H6Z",
      "M0 0H10V2H2V6H8L10 8V12L8 14H0V12H8V8H0Z",
      "M2 0H10V2H2V6H8L10 8V12L8 14H2L0 12V2ZM2 8V12H8V8Z",
      "M0 0H10V3L5 14H2L8 2H0Z",
      "M2 0H8L10 2V5L8 7L10 9V12L8 14H2L0 12V9L2 7L0 5V2ZM2 2V6H8V2ZM2 8V12H8V8Z",
      "M2 0H8L10 2V12L8 14H0V12H8V8H2L0 6V2ZM2 2V6H8V2Z"
    ];
    [...value].forEach((c, i) => {
      const x = [13, 38, 49, 78, 112, 124, 154][i];
      if (c === ":") {
        html += `<g fill="#ffbb70"><rect x="${x}" y="27" width="3" height="11"/><rect x="${x}" y="75" width="3" height="11"/></g>`;
        return;
      }
      const path = paths[+c];
      html += `<g transform="translate(${x} 4) scale(2.52 7.65)"><path d="${path}" fill-rule="evenodd" fill="url(#timer${warning ? 3 : i === 0 ? 0 : i < 4 ? 1 : 2})"/></g>`;
    });
    return html;
  }
  var textAt;
  var init_demo_face = __esm({
    "demo/demo-face.js"() {
      init_demo_led();
      textAt = (x, y, h, s, color = "#fff", anchor = "middle", weight = 600) => `<text x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="central" font-size="${h}" font-weight="${weight}" fill="${color}" font-family="Arial,sans-serif">${String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")}</text>`;
    }
  });

  // demo/demo-logo.js
  function personalize(root, signal, config = {}) {
    const { width = 695, height = 1e3, title = "Change a price", name = "Café Rate Display" } = config;
    const panel = root.querySelector(".cafe-panel"), board = root.querySelector(".board");
    const svg = board.querySelector("svg");
    svg.insertAdjacentHTML(
      "beforeend",
      `<g id="identity" visibility="hidden">
 <defs><linearGradient id="finish"><stop stop-color="#1e1d1e"/><stop offset="1" stop-color="#151415"/></linearGradient></defs>
 <path d="M76 115L590 82V219L76 231Z" fill="url(#finish)"/>
 <image x="155" y="106" width="360" height="108" preserveAspectRatio="xMidYMid meet" transform="rotate(-2.6 335 160)"/>
 </g>`
    );
    const layer = svg.querySelector("#identity"), logo = layer.querySelector("image");
    const [x, y, w, h, fill, angle] = config.logo || [0, 0, 0, 0, "black", 0];
    const cx = (x + w / 2) * width / 300, cy = (y + h / 2) * height / 400;
    if (config.logo) {
      layer.querySelector("path").remove();
      const bg = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      const set = (el, inset) => Object.entries({
        x: x * width / 300 + inset,
        y: y * height / 400 + inset,
        width: w * width / 300 - 2 * inset,
        height: h * height / 400 - 2 * inset
      }).forEach(([k, v]) => el.setAttribute(k, v));
      set(bg, 0);
      set(logo, 2);
      bg.setAttribute("fill", fill);
      bg.setAttribute("rx", 4);
      layer.insertBefore(bg, logo);
      layer.setAttribute("transform", "rotate(" + angle + " " + cx + " " + cy + ")");
    }
    panel.insertAdjacentHTML(
      "beforeend",
      `<section class="custom" hidden>
 <p>Choose a transparent PNG or WebP. Light logos stand out on the dark panel.</p>
 <input type="file" accept="image/png,image/webp" aria-label="Choose logo" hidden>
 <button class="btn upload" type="button">Choose logo</button>
 <div class="adjust" hidden><label>Logo size<input type="range" min="40" max="100" value="90"></label>
 <button class="restore compare-logo">Show original</button> · <button class="restore remove-logo">Remove logo</button></div>
 <div class="feedback" role="status">Processed on this device only · Up to 8 MB</div></section>
 <div class="output-tools"><button class="save-preview">Save preview</button></div>`
    );
    const q = (s) => panel.querySelector(s), file = q("input[type=file]"), size = q("[type=range]"), msg = q(".feedback"), upload = q(".upload");
    const tabs = panel.querySelectorAll(".mode button");
    function tab(i) {
      tabs.forEach((b, j) => b.setAttribute("aria-pressed", i === j));
      q(".custom").hidden = !i;
      q(".operate").hidden = !!i;
      board.classList.toggle("personal", !!i);
      q("h2").textContent = i ? "Your logo on the display" : title;
    }
    tabs.forEach((b, i) => b.onclick = () => tab(i));
    board.addEventListener("click", (e) => {
      if (e.target.closest("[data-rate]")) tab(0);
    });
    tab(0);
    function preview(on) {
      layer.setAttribute("visibility", on ? "visible" : "hidden");
      q(".compare-logo").textContent = on ? "Show original" : "Show my logo";
      board.querySelector("img").alt = (on ? "Personalised " : "") + name;
    }
    function resize() {
      const k = +size.value / 100;
      if (config.logo) {
        logo.setAttribute(
          "transform",
          "translate(" + cx + " " + cy + ") scale(" + k + ") translate(" + -cx + " " + -cy + ")"
        );
        return;
      }
      logo.setAttribute("transform", `translate(335 158) rotate(-2.6) scale(${k}) translate(-335 -160)`);
    }
    size.oninput = resize;
    q(".compare-logo").onclick = () => preview(layer.getAttribute("visibility") !== "visible");
    q(".remove-logo").onclick = () => {
      preview(false);
      logo.removeAttribute("href");
      q(".adjust").hidden = true;
      upload.textContent = "Choose logo";
      msg.textContent = "Logo removed.";
      size.value = 90;
    };
    upload.onclick = () => file.click();
    file.onchange = async () => {
      const f = file.files[0];
      file.value = "";
      if (!f) return;
      if (!["image/png", "image/webp"].includes(f.type) || f.size > 8 * 1024 * 1024) {
        msg.textContent = "Choose a PNG or WebP under 8 MB.";
        return;
      }
      upload.disabled = true;
      let image;
      try {
        image = await createImageBitmap(f);
        if (signal.aborted) return;
        const canvas = document.createElement("canvas"), k = Math.min(1, 1080 / image.width, 480 / image.height);
        canvas.width = Math.max(1, Math.round(image.width * k));
        canvas.height = Math.max(1, Math.round(image.height * k));
        canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
        logo.setAttribute("href", canvas.toDataURL("image/png"));
        resize();
        preview(true);
        q(".adjust").hidden = false;
        upload.textContent = "Replace logo";
        msg.textContent = "Preview only · Your logo stays on this device.";
      } catch {
        msg.textContent = "Could not open this image. Try a different logo.";
      } finally {
        image?.close();
        upload.disabled = false;
      }
    };
    async function exportFile() {
      const canvas = document.createElement("canvas");
      const partner = null, footer = partner ? Math.round(width * 0.15) : 0;
      canvas.width = width;
      canvas.height = height + footer;
      const ctx = canvas.getContext("2d"), bg = board.querySelector("img");
      await bg.decode();
      ctx.drawImage(bg, 0, 0, width, height);
      const clone = svg.cloneNode(true);
      clone.setAttribute("width", width);
      clone.setAttribute("height", height);
      const overlay = new Image();
      overlay.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(clone));
      await overlay.decode();
      ctx.drawImage(overlay, 0, 0);
      if (partner) {
        ctx.fillStyle = "#0b2043";
        ctx.fillRect(0, height, width, footer);
        ctx.fillStyle = "white";
        ctx.font = "bold " + Math.round(width * 0.039) + "px Arial";
        ctx.fillText(partner.name, width * 0.04, height + footer * 0.4, width * 0.92);
        ctx.fillStyle = "#bbdcff";
        ctx.font = Math.round(width * 0.029) + "px Arial";
        ctx.fillText(
          [partner.label, partner.city, partner.phone, partner.code, "Sample"].join(" · "),
          width * 0.04,
          height + footer * 0.76,
          width * 0.92
        );
      }
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
      if (!blob) throw Error("Export failed");
      return new File([blob], "ABW-" + name.replace(/[^a-z0-9]+/gi, "-") + ".png", { type: "image/png" });
    }
    const tools = q(".output-tools");
    async function save(share) {
      try {
        const output = await exportFile();
        if (signal.aborted) return;
        if (share) {
          await navigator.share({ files: [output], title: name });
          return;
        }
        const a = document.createElement("a");
        a.href = URL.createObjectURL(output);
        a.download = output.name;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 3e4);
      } catch (e) {
        if (e.name !== "AbortError")
          tools.querySelector("span").textContent = "Unable to export. Please retry or save a screenshot.";
      }
    }
    q(".save-preview").onclick = () => save(false);
    if (navigator.canShare?.({ files: [new File(["test"], "test.png", { type: "image/png" })] })) {
      const b = document.createElement("button");
      b.textContent = "Share image";
      b.onclick = () => save(true);
      tools.append(b);
    }
    tools.insertAdjacentHTML("beforeend", '<span role="status"></span>');
    signal.addEventListener(
      "abort",
      () => {
        logo.removeAttribute("href");
        file.value = "";
        root.remove();
      },
      { once: true }
    );
  }
  var init_demo_logo = __esm({
    "demo/demo-logo.js"() {
    }
  });

  // demo/demo-base.js
  function setup({ p, one, dialog, show, signal }, width, height, logo, title, html) {
    const ratio = width / height, wide = ratio > 1;
    show(`<div class="cafe-demo simulator ${wide ? "wide-board" : ""}" style="--ratio:${ratio}"><div class="board">
 <img width="${width}" height="${height}" src="assets/${p.image}.webp" alt="${p.name}">
 <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" aria-hidden="true"><g class="screen-data" transform="scale(${width / 300} ${height / 400})"></g></svg>
 </div><div class="cafe-panel"><div class="pitch-label">${p.name}</div><h2>${title}</h2><div class="mode"><button>Controls</button><button>Your logo</button></div><div class="operate">${html}</div></div></div>`);
    const root = one(".simulator", dialog), q = (s) => one(s, root), board = q(".board");
    if (!logo) q(".mode").hidden = true;
    personalize(root, signal, { width, height, logo, title, name: p.name });
    const draw = (content) => q(".screen-data").innerHTML = content;
    function tick(fn, ms = 1e3) {
      fn();
      const t = setInterval(() => {
        if (!document.hidden) fn();
      }, ms);
      signal.addEventListener("abort", () => clearInterval(t), { once: true });
    }
    function target(y, h, label, fn, x = 13, w = 76) {
      const b = document.createElement("button");
      b.dataset.rate = y;
      b.type = "button";
      b.setAttribute("aria-label", label);
      b.style.cssText = `top:${y / 4}%;height:${h / 4}%;left:${x}%;width:${w}%`;
      b.onclick = fn;
      board.append(b);
      return b;
    }
    return { root, q, draw, tick, target };
  }
  var pad, time;
  var init_demo_base = __esm({
    "demo/demo-base.js"() {
      init_demo_logo();
      pad = (n) => String(n).padStart(2, "0");
      time = (d = /* @__PURE__ */ new Date()) => pad(d.getHours()) + ":" + pad(d.getMinutes());
    }
  });

  // demo/demo-board.js
  function demo_board_default(ctx) {
    const hospital = ctx.p.image.startsWith("Doctors"), school = ctx.p.image.startsWith("CTM_Noor");
    const rows = hospital ? [
      ["D 03", "MD. Meds", "DR A SHAH"],
      ["O 11", "Ortho", "Dr R Ali"],
      ["R 01", "Gynec", "Dr N Das"],
      ["C 07", "Cardio", "Dr S Roy"],
      ["E 02", "ENT", "Dr K Rao"],
      ["P 09", "Paeds", "Dr P Sen"],
      ["N 04", "Neuro", "Dr M Jain"],
      ["S 12", "Surgery", "Dr T Nair"],
      ["U 06", "Urology", "Dr V Deo"],
      ["G 10", "Gastro", "Dr I Khan"],
      ["A 05", "Derm", "Dr H Patel"],
      ["B 13", "Pulm", "Dr F Mir"],
      ["T 08", "Psych", "Dr B Seth"]
    ] : school ? [
      "08:45",
      "08:50",
      "08:50",
      "09:00",
      "09:40",
      "10:20",
      "11:00",
      "11:10",
      "11:50",
      "12:30",
      "13:10",
      "13:50",
      "14:30",
      "15:10"
    ].map((t, i) => [
      t,
      [
        "First Bell",
        "Second Bell",
        "Prayer Time",
        "1st Period",
        "2nd Period",
        "3rd Period",
        "Short Break",
        "4th Period",
        "5th Period",
        "6th Period",
        "Lunch Time",
        "7th Period",
        "8th Period",
        "9th Period"
      ][i]
    ]) : ["5A", "5B", "6A", "6B", "7A", "7B", "8A", "8B", "9A", "9B", "10A", "10B"].map((n, i) => [
      n,
      [
        "Maths",
        "English",
        "Science",
        "History",
        "Arabic",
        "Art",
        "Maths",
        "English",
        "Physics",
        "Biology",
        "Chem",
        "ICT"
      ][i],
      [
        "Sayema Khan",
        "Amir Shah",
        "Riya Nair",
        "Kiran Rao",
        "Noor Ali",
        "Piya Roy",
        "Tara Sen",
        "Mira Das",
        "Javed Mir",
        "Hina Deo",
        "Farah Jain",
        "Zara Raza"
      ][i]
    ]);
    rows.forEach((row) => {
      if (hospital) row[2] = row[2].toUpperCase();
      else if (!school) row[1] = row[1].toUpperCase();
    });
    const labels = hospital ? ["OPD", "Specialty", "Doctor"] : school ? ["Start time", "Activity"] : ["Class", "Subject", "Teacher"];
    const { q, draw, tick, target } = setup(
      ctx,
      school ? 447 : 667,
      1e3,
      hospital ? [41, 40, 221, 28, "#061722", 0] : school ? [61, 26, 181, 45, "#08080a", 0] : [49, 25, 187, 54, "#07192e", -3],
      hospital ? "Edit the roster" : school ? "Edit the timetable" : "Edit a class",
      `<form class="roster"><label>Display row<select>${rows.map((r, i) => `<option value="${i}">${i + 1} · ${r.join(" / ")}</option>`).join("")}</select></label>
 ${labels.map((l, i) => `<label>${l}<input required maxlength="${i === 0 ? 6 : 17}" type="${school && i === 0 ? "time" : "text"}"></label>`).join("")}
 ${hospital ? '<label><input type="checkbox"> Away · show unavailable</label>' : ""}
 <button class="btn">Update display</button><div class="rate-status" role="status"></div></form>`
    );
    const form = q(".roster"), fields = [...form.querySelectorAll("input")], select = q(".roster select"), status = q(".rate-status");
    const ys = school ? [157, 170.5, 184.5, 199, 213.5, 228, 242, 256, 269, 282, 295.4, 308.5, 321.2, 334.3] : rows.map((_, i) => hospital ? 95.2 + i * 15.52 : 111 + i * 14.04);
    const originals = rows.map((row) => row.slice()), changed = /* @__PURE__ */ new Set(), away = /* @__PURE__ */ new Set();
    function paint() {
      const d = /* @__PURE__ */ new Date();
      let html = surface();
      if (hospital) {
        const day = d.toLocaleDateString("en-GB", { weekday: "long" }), date = d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "2-digit" }).replaceAll(" ", "-");
        html += grid(46, 295, 86, 28, time(d), "#f9fbff") + grid(132, 302, 40, 20, ":" + pad(d.getSeconds()), "#ffe456") + `<rect x="177" y="292" width="80" height="21" fill="#05090c"/>` + textAt(218, 298, 11, date, "#56e4ff") + textAt(218, 308, 9.6, day);
      } else if (school) {
        const date = d.toLocaleDateString("en-GB", { day: "2-digit", month: "short" }).replace(" ", "-").toUpperCase();
        html += `<rect x="69" y="73" width="163" height="48" fill="#08090c"/><g transform="translate(0 41) scale(1 .50)">` + grid(94, 66, 111, 29, date, "#52ff88", "middle", "#08090c", 2.65) + `</g><g filter="url(#bloom)">${seven(pad(d.getHours() % 12 || 12) + ":" + pad(d.getMinutes()), 78, 93, 126, 25, "#f7f6ff", "#1a1823")}</g>` + textAt(219, 113, 8, pad(d.getSeconds()), "#dfdfff").replace(
          "<text ",
          '<text textLength="14" lengthAdjust="spacingAndGlyphs" '
        );
      }
      for (const i of changed) {
        const y = ys[i], r = rows[i];
        if (school) {
          const stamp = (t) => {
            const [hr, m] = t.split(":");
            return pad(+hr % 12 || 12) + ":" + m + (+hr >= 12 ? " PM" : " AM");
          };
          const two = i > 1;
          html += '<rect x="82" y="' + (y - 5.55) + '" width="62" height="11.1" fill="#0a0a0b"/><rect x="148" y="' + (y - 5.55) + '" width="80" height="11.1" fill="#0a0a0b"/>' + textAt(111, y - (two ? 2.65 : 0), 4.85, stamp(r[0])).replace(
            "<text ",
            '<text textLength="43" lengthAdjust="spacingAndGlyphs" '
          ) + textAt(155, y, Math.min(5.4, 62 / r[1].length), r[1], "#f3f5ff", "start").replace(
            "<text ",
            '<text textLength="' + Math.min(65, r[1].length * 4.85) + '" lengthAdjust="spacingAndGlyphs" '
          );
          if (two)
            html += textAt(111, y + 2.65, 4.85, stamp(rows[i + 1]?.[0] || "15:50")).replace(
              "<text ",
              '<text textLength="43" lengthAdjust="spacingAndGlyphs" '
            );
        } else {
          const x = hospital ? [45, 96, 166, 255] : [51, 94, 146, 230];
          r.forEach((s, j) => {
            if (s === originals[i][j] && !(j === 2 && away.has(i))) return;
            const value = j === 2 && away.has(i) ? "Unavailable" : hospital && j === 2 || !hospital && j === 1 ? s.toUpperCase() : s;
            const width = x[j + 1] - x[j] - 2;
            const offset = hospital ? 0 : (j === 2 ? 1.05 : j === 1 ? 0.32 : 0) * (i - 5.5) / 5.5;
            html += '<g transform="translate(0 ' + offset + ')"><rect x="' + x[j] + '" y="' + (y - 6.6) + '" width="' + width + '" height="13.3" fill="#090a0b"/>' + textAt(
              j ? x[j] + 3 : x[j] + width / 2,
              y,
              Math.min(hospital ? 11.6 : 10.7, (width - 5) * 1.55 / value.length),
              value,
              ["#85ddff", "#ffc451", "#ffede0"][j],
              j ? "start" : "middle",
              500
            ).replace(
              "<text ",
              '<text textLength="' + Math.min(width - 6, value.length * (hospital ? 7.45 : 6.35)) + '" lengthAdjust="spacingAndGlyphs" '
            ) + "</g>";
          });
        }
      }
      draw(html);
    }
    function choose(i) {
      select.selectedIndex = i;
      rows[i].forEach((s, j) => fields[j].value = s);
      if (hospital) fields[3].checked = away.has(i);
      status.textContent = "";
    }
    select.onchange = () => choose(select.selectedIndex);
    ys.forEach(
      (y, i) => target(y, 13, "Edit row " + (i + 1), () => choose(i), school ? 23 : 15, school ? 54 : 67)
    );
    form.onsubmit = (e) => {
      e.preventDefault();
      const i = select.selectedIndex;
      rows[i] = labels.map((_, j) => fields[j].value.trim());
      if (hospital) {
        if (fields[3].checked) away.add(i);
        else away.delete(i);
      }
      select.options[i].textContent = i + 1 + " · " + rows[i].join(" / ");
      changed.add(i);
      if (school && i > 2) changed.add(i - 1);
      paint();
      status.textContent = "Row " + (i + 1) + " updated.";
    };
    choose(0);
    tick(paint, 1e3);
  }
  var init_demo_board = __esm({
    "demo/demo-board.js"() {
      init_demo_face();
      init_demo_base();
    }
  });

  // demo/demo-cafe.js
  function demo_cafe_default({ p, one, all, dialog, show, signal }) {
    const items = [
      "Espresso Double",
      "Americano",
      "Cappuccino",
      "Caffè Latte",
      "Flat White",
      "Mocha",
      "Iced Coffee",
      "Hot Chocolate",
      "Special"
    ];
    const original = [160, 140, 180, 190, 180, 210, 200, 220, 250], values = original.slice();
    const inks2 = ["#ffdda1", "#fff5de", "#ffcc47"];
    const centers = [310, 367, 424, 482, 540, 597, 653, 708, 765];
    let active = 0;
    show(`<div class="cafe-demo"><div class="board">
 <img src="assets/Rate_Display_Cafe.webp" alt="Daily Grind café rate display with nine menu prices">
 <svg viewBox="0 0 695 1000" aria-hidden="true"><defs><pattern id="diodes" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="#070708"/><circle cx="2.5" cy="2.5" r="1.2" fill="#222225"/></pattern></defs>
 <g transform="translate(299 233) skewY(-1.55)"><rect width="280" height="42" fill="url(#diodes)"/><g id="cafe-clock"></g></g><g id="rates"></g></svg>
 ${items.map((item, i) => `<button type="button" data-rate="${i}" style="top:${centers[i] / 10}%" aria-label="${item}"></button>`).join("")}
 </div><div class="cafe-panel"><div class="pitch-label">Café rate display</div><h2>Change a price</h2><div class="mode"><button>Prices</button><button>Your logo</button></div><div class="operate"><p>Select a menu row on the display or choose a drink below.</p>
 <form class="rate-form"><label>Menu item<select>${items.map((name, i) => `<option value="${i}">${name}</option>`).join("")}</select></label>
 <label>Price (₹)<input type="text" required inputmode="numeric" maxlength="4" pattern="[0-9]{1,4}" title="Enter up to four digits"></label>
 <button class="btn" type="submit">Update display</button></form>
 <div role="status" class="rate-status"></div><button type="button" class="restore">Reset prices</button>
 <small>Sample controls · Changes stay in this demo.</small></div></div></div>`);
    const form = one(".rate-form", dialog), field = one("input", form), select = one("select", form), status = one(".rate-status", dialog);
    const rows = all(".board [data-rate]");
    function clock() {
      const now = /* @__PURE__ */ new Date(), day = now.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase();
      const time2 = (now.getHours() % 12 || 12) + ":" + String(now.getMinutes()).padStart(2, "0");
      one("#cafe-clock", dialog).innerHTML = digits(day, 7, 6, 5, inks2[0]) + digits(time2, 270 - (time2.length * 6 - 2) * 5, 6, 5, inks2[0]);
    }
    clock();
    const timer = setInterval(clock, 1e4);
    signal.addEventListener("abort", () => clearInterval(timer), { once: true });
    function paint() {
      one("#rates", dialog).innerHTML = values.map((v, i) => {
        if (!p.tint && v === original[i]) return "";
        const str = String(v), slope = (i - 3) * 0.34;
        return `<g transform="translate(445 ${centers[i]}) skewY(${slope})"><rect x="-142" y="-21.5" width="274" height="43" fill="url(#diodes)"/>${digits(str, -(str.length * 6 - 2) * 2.95, -17.7, 5.9, p.tint || inks2[i % 3])}</g>`;
      }).join("");
      rows.forEach((row, i) => {
        row.setAttribute("aria-label", items[i] + " ₹" + values[i]);
        row.setAttribute("aria-pressed", i === active);
      });
    }
    function choose(i) {
      active = i;
      select.value = i;
      field.value = values[i];
      status.textContent = "";
      paint();
    }
    rows.forEach((row, i) => row.onclick = () => choose(i));
    select.onchange = () => choose(+select.value);
    field.onfocus = () => field.select();
    form.onsubmit = (e) => {
      e.preventDefault();
      field.blur();
      values[active] = Number(field.value);
      field.value = values[active];
      paint();
      status.textContent = items[active] + " · ₹" + values[active] + " on display";
    };
    one(".restore", dialog).onclick = () => {
      values.splice(0, 9, ...original);
      choose(0);
      status.textContent = "Original prices restored.";
    };
    choose(0);
    personalize(one(".cafe-demo", dialog), signal);
  }
  var init_demo_cafe = __esm({
    "demo/demo-cafe.js"() {
      init_demo_led();
      init_demo_logo();
    }
  });

  // demo/demo-compact.js
  function demo_compact_default(ctx) {
    const mini = ctx.p.image === "ppt_Timer_mini", height = mini ? 800 : 481;
    const { q, draw, tick } = setup(
      ctx,
      1200,
      height,
      null,
      mini ? "Preview a message" : "Choose a clock colour",
      mini ? '<label>Message<input maxlength="15" value="Time management"></label>' : '<label>Time colour<input type="color" value="#ff5040"></label>'
    );
    function update() {
      const now = /* @__PURE__ */ new Date(), value = q(".operate input").value;
      const date = pad(now.getDate()) + " " + now.toLocaleString("en-US", { month: "short" }).toUpperCase();
      const day = now.toLocaleString("en-US", { weekday: "short" }).toUpperCase();
      const face = mini ? grid(115, 66, 100, 27, date, "#eee") + grid(242, 66, 78, 27, time(now), "#74baff") + grid(115, 101, 200, 28, value.toUpperCase() || " ", "#eee") + grid(115, 136, 54, 29, day, "#74baff") : grid(51, 37, 298, 56, time(now) + ":" + pad(now.getSeconds()), value) + grid(57, 93, 172, 21, day + " " + date, "#eee");
      draw(surface() + '<g transform="scale(.75 ' + 1200 / height + ')">' + face + "</g>");
    }
    q(".operate input").oninput = update;
    tick(update);
  }
  var init_demo_compact = __esm({
    "demo/demo-compact.js"() {
      init_demo_base();
      init_demo_face();
    }
  });

  // demo/demo-rates.js
  function demo_rates_default(ctx) {
    const key = ctx.p.image.slice(13).split("-")[0], fx = key === "Forex", gold = key === "GoldRateDisplay";
    const [width, logo, x, w, y, gap, cy, names, initial, colors] = layouts[key], items = names.split("|"), values = initial.slice();
    const { q, draw, tick, target } = setup(
      ctx,
      width,
      1e3,
      logo,
      fx ? "Change a rate" : "Change a price",
      `<p>Tap a row or select it below.</p><form class="rate-form">
 <label>${fx ? "Currency" : gold ? "Metal" : "Item"}<select>${items.map((name, j) => `<option value="${j}">${name}</option>`).join("")}</select></label>
 <label>${fx ? "Rate (₹)" : "Price (₹)"}<input type="text" required inputmode="${fx ? "decimal" : "numeric"}" pattern="${fx ? "[0-9]{1,3}([.][0-9]{1,2})?" : "[0-9]{1,5}"}" title="${fx ? "Up to 3 digits plus 2 decimal places" : "Up to 5 digits"}"></label>
 <button class="btn">Update display</button></form>
 <div role="status" class="rate-status"></div><button class="restore">Reset prices</button><small>Sample values for demonstration only.</small>`
    );
    const form = q(".rate-form"), field = q(".rate-form input"), select = q(".rate-form select"), msg = q(".rate-status");
    const format = (v) => fx ? v.toFixed(2) : String(v);
    const rows = items.map(
      (s, j) => target(y + j * gap, gap - 1, s, () => choose(j), key === "Dairy" || key === "JuiceCentre" ? 27 : 22, 55)
    );
    let active = 0;
    function led(s, center, h, color, right = false) {
      const bg = fx ? "#060d1b" : "#070709";
      const tilt = fx ? -1.1 : key === "Dairy" ? 0.5 : key === "Salon" || key === "Poultry" ? 1 : 0.4;
      const pitch = right ? fx ? 2.15 : key === "Dairy" || key === "JuiceCentre" || gold ? 2.35 : 2.56 : h * 0.103;
      return '<g transform="rotate(' + tilt + " " + (x + w / 2) + " " + center + ')">' + grid(x, center - h / 2, w, h, s, color, right || key !== "Poultry" ? "right" : "middle", bg, pitch) + "</g>";
    }
    function paint() {
      const d = /* @__PURE__ */ new Date(), now = time(d);
      let lines = led(
        fx ? d.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase() + " " + now : now,
        cy,
        fx ? 16 : key === "Poultry" ? 15 : 24,
        inks.a
      );
      if (key === "Poultry")
        lines += led(
          pad(d.getDate()) + " " + d.toLocaleDateString("en-US", { month: "short" }).toUpperCase(),
          cy - 15,
          16,
          inks.a
        );
      values.forEach((v, j) => {
        if (ctx.p.tint || v !== initial[j])
          lines += led(format(v), y + j * gap, gap - 2, ctx.p.tint || inks[colors[j]], true);
      });
      draw(surface() + lines);
    }
    function choose(i) {
      active = i;
      select.value = i;
      field.value = format(values[i]);
      msg.textContent = "";
      rows.forEach((r, j) => {
        r.setAttribute("aria-pressed", i === j);
        r.setAttribute("aria-label", items[j] + " ₹" + format(values[j]));
      });
    }
    field.onfocus = () => field.select();
    select.onchange = () => choose(+select.value);
    form.onsubmit = (e) => {
      e.preventDefault();
      field.blur();
      values[active] = Number(field.value);
      choose(active);
      paint();
      msg.textContent = items[active] + " · ₹" + field.value;
    };
    q(".restore").onclick = () => {
      values.splice(0, values.length, ...initial);
      choose(0);
      paint();
      msg.textContent = "Original values restored.";
    };
    choose(0);
    tick(paint, 1e4);
  }
  var layouts, inks;
  var init_demo_rates = __esm({
    "demo/demo-rates.js"() {
      init_demo_base();
      init_demo_face();
      layouts = {
        Dairy: [
          800,
          [100, 59, 114, 28, "#08192f", 2],
          143,
          83,
          141,
          22.2,
          110,
          "Cow milk / L|Buffalo milk|Paneer / kg|Pure ghee / kg|Fresh curd / kg|Butter / kg",
          [60, 80, 320, 650, 90, 520],
          "bwcbwc"
        ],
        Salon: [
          676,
          [88, 59, 141, 28, "#211b19", 2],
          138,
          101,
          137,
          24,
          109,
          "Haircut|Beard|Color|Spa|Facial|Mani-pedi",
          [200, 100, 600, 800, 1e3, 700],
          "wrawra"
        ],
        Poultry: [
          676,
          [74, 54, 167, 34, "#1d1815", 2],
          138,
          100,
          140,
          25.1,
          117,
          "Boneless|Drumstick|Wings|Breast|Keema|Whole",
          [320, 240, 180, 300, 340, 220],
          "awrawr"
        ],
        FastFood: [
          676,
          [87, 55, 143, 34, "#291b13", 2],
          138,
          101,
          138,
          24.5,
          109,
          "Classic veg burger|Grilled paneer wrap|Peri peri fries|Margherita pizza|Chicken zinger box|Meal deal combo",
          [99, 149, 89, 199, 249, 299],
          "awrawr"
        ],
        JuiceCentre: [
          800,
          [97, 60, 130, 32, "#4a081d", 2],
          142,
          82,
          139,
          22.4,
          111,
          "Falooda|Kesar pista|Mango mastani|Fresh orange|Pomegranate|Dry-fruit shake",
          [120, 150, 160, 90, 120, 180],
          "apwapw"
        ],
        GoldRateDisplay: [
          677,
          [79, 53, 157, 32, "#11110e", 2],
          142,
          96,
          131,
          22.6,
          105,
          "Gold 24ct|Gold 22ct|Gold 21ct|Gold 18ct|Silver 999|Silver jewellery",
          [12500, 11460, 10940, 9375, 150, 140],
          "awaawa"
        ],
        Forex: [
          695,
          [88, 47, 123, 30, "#08122c", -2],
          130,
          115,
          121,
          22.5,
          99,
          "USD|EUR|GBP|AED|SGD|AUD|CAD|JPY",
          [83.25, 90.1, 105.4, 22.67, 61.8, 54.6, 61.2, 0.56],
          "bwabwabw"
        ]
      };
      inks = { b: "#79bdff", w: "#fff5df", c: "#79edff", r: "#ff7755", p: "#ff81b9", a: "#ffca64" };
    }
  });

  // demo/demo-time.js
  function demo_time_default(ctx) {
    const name = ctx.p.image;
    if (name.startsWith("Smart")) {
      let update = function() {
        const d = /* @__PURE__ */ new Date(), str = pad(+format.value ? d.getHours() : d.getHours() % 12 || 12) + ":" + pad(d.getMinutes());
        input.parentElement.hidden = mode.value === "0";
        const ink = ["#a0ffd3", "#ffb314", "#84d9ff", "#fff"][+colour.value];
        const display = seven(str, 0, 0, 271, 86, ink);
        const x = angled ? 103 : 137, top = angled ? 74 : 72;
        draw(
          surface() + `<g transform="scale(.6 1.07817)">
 <g transform="translate(${x} ${top}) skewY(${angled ? -1.2 : -0.5})">
 <rect x="-3" y="-6" width="277" height="99" rx="7" fill="#030304"/>
 <g filter="url(#bloom)">${display}</g>
 <rect x="-3" y="-6" width="277" height="99" rx="7" fill="url(#glass)"/></g>
 <g transform="translate(${angled ? 177 : 211} ${angled ? 200 : 199}) skewY(${angled ? 0.8 : -0.45})">${lcd(d, +mode.value, input.value)}</g></g>`
        );
      };
      const { q, draw, tick } = setup(
        ctx,
        1e3,
        742,
        null,
        "Set your clock",
        `<label>Digit colour<select>${options(["Mint", "Amber", "Ice", "White"])}</select></label><label>Clock format<select>${options(["12 hour", "24 hour"])}</select></label><label>Lower display<select>${options(["Calendar", "Schedule"])}</select></label><label>Reminder<input maxlength="18" value="Team meeting"></label>`
      );
      const [colour, format, mode] = q(".operate").querySelectorAll("select"), input = q(".operate input"), angled = name.includes("Schedule");
      mode.value = angled ? "1" : "0";
      colour.value = mode.value;
      q(".operate").oninput = update;
      tick(update, 1e4);
    } else if (name.startsWith("World")) {
      let update = function() {
        const now = /* @__PURE__ */ new Date();
        let html = surface() + grid(
          139,
          146,
          96,
          28,
          now.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            timeZone: zones[fields[0].selectedIndex]
          }).toUpperCase(),
          "#ff5047",
          "middle",
          "#101113",
          2.62
        );
        fields.forEach((f, i) => {
          const j = f.selectedIndex, y = [127, 191, 220, 251, 278][i];
          if (i !== j)
            html += `<rect x="53" y="${y - 10}" width="83" height="20" fill="#151b20"/>` + textAt(
              55,
              y,
              Math.min(12, 131 / cities[j].length),
              cities[j].toUpperCase(),
              i ? "#e5c581" : "#68cdec",
              "start"
            );
          html += grid(
            139,
            y - 12.7,
            96,
            25.4,
            now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: zones[j] }),
            ["#619bff", "#51e47a", "#659eff", "#ff5448", "#ff7251"][i],
            "right",
            "#101113",
            2.8
          );
        });
        draw(html);
      };
      const cities = [
        "Mumbai",
        "New York",
        "London",
        "Tokyo",
        "Sydney",
        "Dubai",
        "Singapore",
        "Paris",
        "Berlin",
        "Toronto",
        "Hong Kong",
        "Chicago"
      ], zones = [
        "Asia/Kolkata",
        "America/New_York",
        "Europe/London",
        "Asia/Tokyo",
        "Australia/Sydney",
        "Asia/Dubai",
        "Asia/Singapore",
        "Europe/Paris",
        "Europe/Berlin",
        "America/Toronto",
        "Asia/Hong_Kong",
        "America/Chicago"
      ];
      const { q, draw, tick } = setup(
        ctx,
        750,
        1e3,
        [65, 65, 162, 33, "#181b21", 0],
        "Select time zones",
        cities.slice(0, 5).map((_, i) => `<label>City ${i + 1}<select>${options(cities)}</select></label>`).join("")
      );
      const fields = [...q(".operate").querySelectorAll("select")];
      fields.forEach((f, i) => f.selectedIndex = i);
      q(".operate").onchange = update;
      tick(update, 1e4);
    } else if (name.startsWith("Days")) {
      let update = function() {
        const n = (input.valueAsNumber - today()) / day, valid = n >= 0 && n <= 9999;
        q(".operate p").textContent = valid ? n + " days remaining" : "Select a date within 9,999 days.";
        const readout = (s, y) => `<g transform="translate(249 ${y})"><rect width="169" height="56" rx="4" fill="#190405"/><g filter="url(#red-glow)">${seven(s, 4, 4, 166, 48, "#ff1010", "#360708", -8)}</g><g opacity=".81">${seven(s, 4, 4, 166, 48, "#fff3ef", "#38060b", -8)}</g></g>`;
        draw(
          surface() + `<defs><filter id="red-glow" x="-15%" y="-40%" width="130%" height="180%"><feGaussianBlur stdDeviation="3"/><feMerge><feMergeNode/><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g transform="scale(.6 1.1611)">${readout(valid ? String(n).padStart(3, "0").padStart(4, " ") : "    ", 87)}${readout(String((/* @__PURE__ */ new Date()).getHours() % 12 || 12).padStart(2, " ") + ":" + pad((/* @__PURE__ */ new Date()).getMinutes()), 189)}</g>`
        );
      };
      const { q, draw, tick } = setup(
        ctx,
        1e3,
        689,
        null,
        "Count down to a date",
        '<label>Target date<input type="date"></label><p role="status"></p>'
      );
      const input = q(".operate input"), day = 864e5;
      const today = () => {
        const d = /* @__PURE__ */ new Date();
        return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
      };
      input.min = new Date(today()).toISOString().slice(0, 10);
      input.max = new Date(today() + day * 9999).toISOString().slice(0, 10);
      input.valueAsNumber = today() + day * 4;
      input.oninput = update;
      tick(update, 1e4);
    } else {
      let update = function() {
        if (end) {
          left = Math.max(0, Math.ceil((end - Date.now()) / 1e3));
          if (!left) end = 0;
        }
        start.disabled = !!end || !left;
        pause.disabled = !end;
        if (last === left + "|" + speaker.value) return;
        last = left + "|" + speaker.value;
        const value = String(Math.floor(left / 3600)) + ":" + pad(Math.floor(left / 60) % 60) + ":" + pad(left % 60);
        const speakerLine = speaker.value.toUpperCase();
        draw(
          surface() + `<g transform="translate(62 102) skewY(-2.15)"><rect x="0" y="-2" width="186" height="156" fill="#070809"/>
 <rect width="186" height="152" fill="url(#matrix)"/>${timerDigits(value, left <= 10)}
 <g transform="translate(12 122) scale(${Math.min(1.1, 160 / (6 * Math.max(1, speakerLine.length)))} 3.7)">${digits(speakerLine, 0, 0, 1, "#dce5ff")}</g></g>`
        );
        q(".operate p").textContent = left ? "" : "Time is up.";
      };
      const { q, draw, tick } = setup(
        ctx,
        1e3,
        401,
        null,
        "Run a countdown",
        '<label>Speaker<input maxlength="24" value="Mr. Ibrahim Qureshi"></label><label>Hours<input type="number" min="0" max="9" value="1"></label><label>Minutes<input type="number" min="0" max="59" value="26"></label><label>Seconds<input type="number" min="0" max="59" value="45"></label><div class="tools"><button>Start</button><button>Pause</button><button>Reset</button></div><p role="status"></p>'
      );
      const [speaker, hour, min, sec] = q(".operate").querySelectorAll("input"), [start, pause, reset] = q(".operate").querySelectorAll("button");
      let end = 0, left = 5205, last;
      reset.onclick = () => {
        end = 0;
        left = Math.min(9, Math.max(0, Math.floor(+hour.value))) * 3600 + Math.min(59, Math.max(0, Math.floor(+min.value))) * 60 + Math.min(59, Math.max(0, Math.floor(+sec.value)));
        update();
      };
      hour.oninput = min.oninput = sec.oninput = reset.onclick;
      speaker.oninput = update;
      start.onclick = () => {
        end = Date.now() + left * 1e3;
        update();
      };
      pause.onclick = () => {
        update();
        end = 0;
        update();
      };
      tick(update, 100);
    }
  }
  var options;
  var init_demo_time = __esm({
    "demo/demo-time.js"() {
      init_demo_base();
      init_demo_face();
      init_demo_led();
      options = (names) => names.map((n, i) => `<option value="${i}">${n}</option>`).join("");
    }
  });

  // demo/try-product.js
  var require_try_product = __commonJS({
    "demo/try-product.js"() {
      init_demo_board();
      init_demo_cafe();
      init_demo_compact();
      init_demo_rates();
      init_demo_time();
      var button = document.querySelector("[data-try]");
      if (button) {
        const one = (q, r = document) => r.querySelector(q);
        const all = (q) => [...document.querySelectorAll(q)];
        const dialog = document.createElement("dialog");
        dialog.className = "studio";
        dialog.setAttribute("aria-label", "Try product");
        dialog.innerHTML = '<div class="bar"><strong>ABW &nbsp; / &nbsp; Try product</strong><button type="button">Close</button></div><div class="inside"></div>';
        document.body.append(dialog);
        let session;
        one(".bar button", dialog).onclick = () => dialog.close();
        dialog.onclose = () => session?.abort();
        button.onclick = () => {
          session = new AbortController();
          const image = button.dataset.try;
          const open = ["Digital_clock", "ppt_Timer_mini"].includes(image) ? demo_compact_default : image === "Rate_Display_Cafe" ? demo_cafe_default : image.startsWith("Rate_Display_") ? demo_rates_default : /Smart|World|Timer|Days/.test(image) ? demo_time_default : demo_board_default;
          const name = button.dataset.name.replace(/&/g, "&amp;").replace(/</g, "&lt;");
          const show = (html) => one(".inside", dialog).innerHTML = html;
          dialog.showModal();
          dialog.scrollTop = 0;
          open({ p: { image, name }, one, all, dialog, show, signal: session.signal });
        };
      }
    }
  });
  require_try_product();
})();
