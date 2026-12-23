// A normal link remains available when the browser cannot show the viewer.
(() => {
  const icon = path => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
  const button = (key, label, path) => `<button type="button" data-action="${key}" aria-label="${label}" title="${label}">${icon(path)}</button>`;

  document.addEventListener("click", event => {
    const link = event.target.closest('a.material-open[aria-haspopup="dialog"]');
    if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey ||
        event.altKey || event.shiftKey || !window.HTMLDialogElement || !window.ResizeObserver) return;
    event.preventDefault();
    openMaterial(link);
  });

  async function openMaterial(link) {
    const dialog = document.createElement("dialog");
    dialog.className = "reader";
    dialog.setAttribute("aria-labelledby", "reader-title");
    dialog.innerHTML = `
      <div class="reader-surface"><div class="reader-bar">
        <strong id="reader-title"></strong>
        <a class="reader-external" target="_blank" rel="noopener" title="Открыть PDF в новой вкладке" aria-label="Открыть PDF в новой вкладке">${icon("M14 4h6v6m0-6L10 14m0-9H5v14h14v-5")}</a>
        ${button("close", "Закрыть", "M6 6l12 12M6 18 18 6")}
      </div>
      <div class="reader-stage" tabindex="0" aria-label="Просмотр документа">
        <div class="reader-pages"></div>
        <p role="status">Загружаем документ…</p>
      </div>
      <div class="reader-nav">
        ${button("prev", "Предыдущая страница", "M15 5l-7 7 7 7")}
        <output aria-live="polite"></output>
        ${button("next", "Следующая страница", "M9 5l7 7-7 7")}
        <span class="reader-divider"></span>
        ${button("smaller", "Уменьшить", "M5 12h14")}
        ${button("fit", "Страница целиком", "M4 8V4h4m8 0h4v4M4 16v4h4m8 0h4v-4M9 8h6v8H9z")}
        ${button("larger", "Увеличить", "M5 12h14M12 5v14")}
        ${button("full", "На весь экран", "M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5")}
      </div></div>`;
    const get = selector => dialog.querySelector(selector);
    const controls = Object.fromEntries([...dialog.querySelectorAll("button")].map(b => [b.dataset.action, b]));
    const stage = get(".reader-stage"), status = get('[role="status"]'), holder = get(".reader-pages");
    const title = link.closest(".material-file").querySelector("strong").textContent;
    get("#reader-title").textContent = title;
    get(".reader-external").href = link.href;
    controls.close.before(link.nextElementSibling.cloneNode(true));
    document.body.append(dialog);

    let task, pdf, number = 1, zoom = 1, frame, resizeTimer;
    const pages = [];
    const gap = 20;
    function updateControls() {
      controls.prev.disabled = !pdf || number <= 1;
      controls.next.disabled = !pdf || number >= pdf.numPages;
      controls.larger.disabled = !pdf || zoom >= 3;
      controls.smaller.disabled = controls.fit.disabled = !pdf || zoom <= 1;
      get("output").textContent = pdf ? number + " / " + pdf.numPages : "…";
    }
    function failed(message = status) {
      message.hidden = false;
      message.textContent = "Не удалось показать страницу. ";
      const fallback = document.createElement("a");
      fallback.href = link.href;
      fallback.target = "_blank";
      fallback.rel = "noopener";
      fallback.textContent = "Открыть PDF в новой вкладке";
      message.append(fallback);
    }
    // Keep the entire scroll range stable. Only nearby pages need a bitmap.
    function release(item) {
      item.render?.cancel();
      item.render = null;
      item.node.replaceChildren();
      item.page.cleanup();
    }
    async function paint(item) {
      if (item.render || item.node.firstChild) return;
      const {width, height, page, node} = item;
      const pixels = Math.min(window.devicePixelRatio || 1, 2,
        Math.sqrt(6000000 / (width * height)), 6000 / Math.max(width, height));
      const viewport = page.getViewport({scale: pixels * width / item.view.width});
      const canvas = document.createElement("canvas");
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      canvas.setAttribute("role", "img");
      canvas.setAttribute("aria-label", title + ", страница " + page.pageNumber);
      let job;
      try {
        job = page.render({canvasContext: canvas.getContext("2d"), viewport});
        item.render = job;
        await job.promise;
        if (item.render === job && dialog.open) node.replaceChildren(canvas);
      } catch (error) {
        if (error.name !== "RenderingCancelledException" && dialog.open && (!job || item.render === job)) {
          const message = document.createElement("p");
          message.setAttribute("role", "status");
          node.replaceChildren(message);
          failed(message);
        }
      } finally {
        if (item.render === job) item.render = null;
      }
    }

    function syncPages() {
      if (!pages.length || !dialog.open) return;
      const y = stage.scrollTop;
      const mid = y + stage.clientHeight / 2;
      const current = pages.findIndex(item => mid < item.top + item.height + gap / 2);
      const next = current < 0 ? pages.length : current + 1;
      if (number !== next) {
        number = next;
        updateControls();
      }
      const buffer = stage.clientHeight * 0.8;
      for (const item of pages) {
        if (item.top + item.height >= y - buffer && item.top <= y + stage.clientHeight + buffer) {
          paint(item);
        } else if (item.render || item.node.firstChild) {
          release(item);
        }
      }
    }
    stage.addEventListener("scroll", () => {
      if (!frame) frame = requestAnimationFrame(() => { frame = 0; syncPages(); });
    }, {passive: true});

    // Centre a short slide. A magnified page starts at its upper edge.
    function goTo(index) {
      const item = pages[index];
      if (!item) return;
      stage.scrollTop = item.top - Math.max(0, (stage.clientHeight - item.height) / 2);
      syncPages();
    }

    function layout(scale = zoom) {
      if (!pages.length || !dialog.open) return;
      const current = pages[number - 1];
      const oldHeight = current.height;
      const progress = oldHeight ? Math.max(0, stage.scrollTop - current.top) / oldHeight : 0;
      const centerX = (stage.scrollLeft + stage.clientWidth / 2) / stage.scrollWidth;
      zoom = scale;
      const height = stage.clientHeight;
      const available = Math.max(1, stage.clientWidth - 24);
      const innerHeight = Math.max(1, height - 24);
      let offset = 0;
      for (const item of pages) {
        const {view, node} = item;
        const fit = Math.min(available / view.width, innerHeight / view.height);
        item.width = Math.max(1, Math.floor(fit * zoom * view.width));
        item.height = Math.max(1, Math.floor(fit * zoom * view.height));
        if (item === pages[0]) offset = Math.max(12, Math.floor((height - item.height) / 2));
        item.top = offset;
        offset += item.height + gap;
        node.style.width = item.width + "px";
        node.style.height = item.height + "px";
        if (item.render || node.firstChild) release(item);
      }
      holder.style.paddingTop = pages[0].top + "px";
      holder.style.paddingBottom = Math.max(12, Math.ceil((height - pages[pages.length-1].height) / 2)) + "px";
      holder.style.gap = gap + "px";
      stage.scrollLeft = centerX * stage.scrollWidth - stage.clientWidth / 2;
      if (zoom === 1 || current.height <= height || !progress) {
        goTo(number - 1);
      } else {
        stage.scrollTop = current.top + Math.min(progress * current.height, current.height - height);
        syncPages();
      }
      updateControls();
    }

    function move(step) { goTo(number - 1 + step); }
    controls.prev.onclick = () => move(-1);
    controls.next.onclick = () => move(1);
    controls.larger.onclick = () => layout(zoom + 0.25);
    controls.smaller.onclick = () => layout(zoom - 0.25);
    controls.fit.onclick = () => layout(1);
    const surface = get(".reader-surface");
    function fullLabel() {
      const expanded = document.fullscreenElement === surface || dialog.classList.contains("reader-wide");
      const label = expanded ? "Выйти из полноэкранного режима" : "На весь экран";
      controls.full.setAttribute("aria-label", label);
      controls.full.title = label;
    }
    function wide(on) {
      dialog.classList.toggle("reader-wide", on);
      fullLabel();
    }
    controls.full.onclick = async () => {
      if (dialog.classList.contains("reader-wide")) return wide(false);
      if (document.fullscreenElement === surface) return document.exitFullscreen();
      if (!document.fullscreenEnabled) return wide(true);
      try {
        await surface.requestFullscreen();
      } catch {
        if (dialog.open) wide(true);
      }
    };
    surface.onfullscreenchange = fullLabel;
    dialog.addEventListener("cancel", event => {
      if (dialog.classList.contains("reader-wide")) {
        event.preventDefault();
        wide(false);
      }
    });
    const close = () => dialog.close();
    controls.close.onclick = close;
    dialog.addEventListener("keydown", e => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        move(e.key === "ArrowRight" ? 1 : -1);
      }
    });
    const observer = new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      if (pages.length) resizeTimer = setTimeout(layout, 100);
    });
    dialog.addEventListener("close", () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      clearTimeout(resizeTimer);
      window.removeEventListener("hashchange", close);
      pages.forEach(release);
      task?.destroy();
      dialog.remove();
    });
    window.addEventListener("hashchange", close);
    updateControls();
    dialog.showModal();
    stage.focus({preventScroll: true});
    observer.observe(stage);
    try {
      const library = await import("./assets/pdfjs/pdf.min.mjs");
      if (!dialog.open) return;
      const base = new URL("assets/pdfjs/", document.baseURI).href;
      library.GlobalWorkerOptions.workerSrc = base + "pdf.worker.min.mjs";
      task = library.getDocument({url: link.href, standardFontDataUrl: base + "standard_fonts/", wasmUrl: base + "wasm/", isEvalSupported: false});
      pdf = await task.promise;
      const sheets = await Promise.all(Array.from({length: pdf.numPages}, (_, i) => pdf.getPage(i + 1)));
      if (!dialog.open) return;
      for (const page of sheets) {
        const node = document.createElement("div");
        node.className = "reader-page";
        pages.push({page, node, view: page.getViewport({scale: 1})});
        holder.append(node);
      }
      status.hidden = true;
      layout();
    } catch {
      if (dialog.open) failed();
    }
  }
})();
