import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";

export function initCvReader(root: HTMLElement) {
  const desktop = window.matchMedia("(min-width: 940px) and (min-height: 520px)");
  const status = root.querySelector<HTMLElement>(".status")!;
  const reader = root.querySelector<HTMLElement>(".reader")!;
  const container = root.querySelector<HTMLDivElement>(".scroll")!;
  const pages = root.querySelector<HTMLDivElement>(".pdfViewer")!;
  const previous = root.querySelector<HTMLButtonElement>("[data-previous]")!;
  const next = root.querySelector<HTMLButtonElement>("[data-next]")!;
  const pageSelect = root.querySelector<HTMLSelectElement>("[data-page-select]")!;
  const zoomOut = root.querySelector<HTMLButtonElement>("[data-zoom-out]")!;
  const zoomIn = root.querySelector<HTMLButtonElement>("[data-zoom-in]")!;
  const zoomLevel = root.querySelector<HTMLOutputElement>("[data-zoom-level]")!;
  const fit = root.querySelector<HTMLButtonElement>("[data-fit-width]")!;
  const sections = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-cv-section]"),
    link => ({ link, page: Number(link.dataset.page), top: Number(link.dataset.top) }));
  let active: HTMLAnchorElement | undefined;
  let started = false;
  let failed = false;

  const highlight = (link?: HTMLAnchorElement) => {
    if (active === link) return;
    active?.removeAttribute("aria-current");
    active = link;
    active?.setAttribute("aria-current", "location");
  };
  const showError = () => {
    failed = true;
    highlight();
    reader.hidden = true;
    status.classList.remove("sr-only");
    status.textContent = "The preview could not load. Open the PDF above or choose a section to read it in your browser.";
  };

  async function startPreview() {
    // Phone visitors can use the native PDF links without loading the viewer or document.
    const pdfjs = await import("pdfjs-dist");
    pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
    const { PDFViewer, EventBus, PDFLinkService } = await import("pdfjs-dist/web/pdf_viewer.mjs");
    const pdf = await pdfjs.getDocument({ url: root.dataset.src! }).promise;
    const eventBus = new EventBus();
    const linkService = new PDFLinkService({ eventBus, externalLinkTarget: 2 });
    reader.hidden = false;
    const viewer = new PDFViewer({ container, viewer: pages, eventBus, linkService });
    linkService.setViewer(viewer);

    const updateZoom = () => {
      zoomLevel.value = `${Math.round(viewer.currentScale * 100)}%`;
      zoomOut.setAttribute("aria-disabled", String(viewer.currentScale <= 0.5));
      zoomIn.setAttribute("aria-disabled", String(viewer.currentScale >= 3));
      fit.setAttribute("aria-pressed", String(viewer.currentScaleValue === "page-width"));
    };
    const zoomBy = (step: number) => {
      viewer.currentScale = Math.min(3, Math.max(0.5, Math.round((viewer.currentScale + step) * 100) / 100));
      updateZoom();
    };
    zoomOut.addEventListener("click", () => zoomBy(-0.25));
    zoomIn.addEventListener("click", () => zoomBy(0.25));
    fit.addEventListener("click", () => { viewer.currentScaleValue = "page-width"; });
    eventBus.on("scalechanging", updateZoom);

    let current = 0;
    const updatePage = (page: number) => {
      if (current === page || failed) return;
      current = page;
      pageSelect.value = String(page);
      // Keep keyboard focus on the button even when it reaches the first or last page.
      previous.setAttribute("aria-disabled", String(page === 1));
      next.setAttribute("aria-disabled", String(page === pdf.numPages));
      status.textContent = `Page ${page} of ${pdf.numPages}`;
    };
    const goTo = (page: number) => {
      if (page < 1 || page > pdf.numPages) return;
      viewer.currentPageNumber = page;
      updatePage(page);
    };
    previous.addEventListener("click", () => goTo(current - 1));
    next.addEventListener("click", () => goTo(current + 1));
    pageSelect.addEventListener("change", () => goTo(Number(pageSelect.value)));

    // Use the top visible page. A heading near the bottom (e.g. Grants) can
    // occupy less of the viewport than the following page at the same time.
    eventBus.on("updateviewarea", ({ location }: { location: { pageNumber: number; top: number } }) => {
      if (failed || root.hidden) return;
      const { pageNumber, top } = location;
      // When zoomed out, the final page may fit with a sliver of the previous one.
      const atEnd = container.scrollTop + container.clientHeight >= container.scrollHeight - 1;
      updatePage(atEnd ? pdf.numPages : pageNumber);
      const section = sections.findLast(s => s.page < pageNumber || (s.page === pageNumber && top <= s.top + 50));
      highlight((section ?? sections[0]).link);
    });
    eventBus.on("pagerendered", ({ error }: { error?: unknown }) => {
      if (error) showError();
    });
    eventBus.on("pagesinit", () => {
      status.classList.add("sr-only");
      if (container.clientWidth) viewer.currentScaleValue = "page-width";
      updatePage(1);
      updateZoom();
      for (const { link, page, top } of sections) {
        link.addEventListener("click", (event) => {
          if (root.hidden || failed || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          viewer.scrollPageIntoView({
            pageNumber: page, destArray: [null, { name: "XYZ" }, 0, top, null], ignoreDestinationZoom: true
          });
          updatePage(page);
          highlight(link);
          container.focus({ preventScroll: true });
        });
      }
    });
    linkService.setDocument(pdf);
    viewer.setDocument(pdf);

    // Keep manual zoom on resize. Refit after switching back from the compact layout.
    let width = container.clientWidth;
    new ResizeObserver(() => {
      const nextWidth = container.clientWidth;
      if (nextWidth && viewer.pagesCount && !failed) {
        if (nextWidth !== width && (!viewer.currentScaleValue || viewer.currentScaleValue === "page-width")) {
          viewer.currentScaleValue = "page-width";
        }
        viewer.update();
      }
      width = nextWidth;
    }).observe(container);
  }

  const resize = () => {
    root.hidden = !desktop.matches;
    if (root.hidden) highlight();
    else if (!started) {
      started = true;
      void startPreview().catch(showError);
    }
  };
  resize();
  desktop.addEventListener("change", resize);
}
