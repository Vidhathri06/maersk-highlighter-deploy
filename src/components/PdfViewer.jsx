import { useEffect, useRef } from "react";
import { getDocument, GlobalWorkerOptions } from "pdfjs-dist/build/pdf";
import pdfWorker from "pdfjs-dist/build/pdf.worker.mjs?url";

export default function PdfViewer({ highlightInfos }) {
  const containerRef = useRef(null);
  const pdfRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || container.dataset.loaded === "true") return;
    container.dataset.loaded = "true";
    container.innerHTML = "";

    GlobalWorkerOptions.workerSrc = pdfWorker;
    const loadingTask = getDocument("/Maersk.pdf");

    loadingTask.promise.then(async (pdf) => {
      pdfRef.current = pdf;

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const scale = 2;
        const viewport = page.getViewport({ scale });

        const wrapper = document.createElement("div");
        wrapper.style.position = "relative";
        wrapper.style.marginBottom = "20px";
        wrapper.style.width = `${viewport.width}px`;
        wrapper.style.height = `${viewport.height}px`;
        container.appendChild(wrapper);

        
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");
        const dpr = window.devicePixelRatio || 1;
        canvas.width = viewport.width * dpr;
        canvas.height = viewport.height * dpr;
        canvas.style.width = `${viewport.width}px`;
        canvas.style.height = `${viewport.height}px`;
        context.setTransform(dpr, 0, 0, dpr, 0, 0);
        wrapper.appendChild(canvas);
        await page.render({ canvasContext: context, viewport }).promise;

        const textLayerDiv = document.createElement("div");
        textLayerDiv.style.position = "absolute";
        textLayerDiv.style.left = 0;
        textLayerDiv.style.top = 0;
        textLayerDiv.style.width = `${viewport.width}px`;
        textLayerDiv.style.height = `${viewport.height}px`;
        textLayerDiv.style.pointerEvents = "none";
        wrapper.appendChild(textLayerDiv);

        
        const highlightLayer = document.createElement("div");
        highlightLayer.style.position = "absolute";
        highlightLayer.style.left = 0;
        highlightLayer.style.top = 0;
        highlightLayer.style.width = `${viewport.width}px`;
        highlightLayer.style.height = `${viewport.height}px`;
        highlightLayer.style.pointerEvents = "none";
        wrapper.appendChild(highlightLayer);

        
        const textContent = await page.getTextContent();
        const renderedKeys = new Set();
        textContent.items.forEach((item) => {
          const key = `${item.str}-${Math.round(item.transform[5])}`;
          if (renderedKeys.has(key)) return;
          renderedKeys.add(key);

          const span = document.createElement("span");
          span.textContent = item.str;
          const [a, b, c, d, e, f] = item.transform;
          span.style.position = "absolute";
          span.style.left = `${e * scale}px`;
          const fontHeight = Math.hypot(a, b) * scale;
          span.style.top = `${viewport.height - f * scale - fontHeight}px`;

          span.style.fontSize = `${Math.hypot(a, b) * scale}px`;
          span.style.whiteSpace = "pre";
          span.style.color = "transparent"; 
          span.style.background = "transparent";
          textLayerDiv.appendChild(span);
        });

        wrapper.dataset.page = i;
        wrapper.textLayerDiv = textLayerDiv;
        wrapper.highlightLayer = highlightLayer;
      }
    });
  }, []);

  
  useEffect(() => {
    if (!highlightInfos || !pdfRef.current) return;
    const container = containerRef.current;

    
    Array.from(container.children).forEach((wrapper) => {
      wrapper.highlightLayer && (wrapper.highlightLayer.innerHTML = "");
    });

    highlightInfos.forEach(({ text, page }) => {
      const pageWrapper = Array.from(container.children).find(
        (w) => Number(w.dataset.page) === page
      );
      if (!pageWrapper) return;

      const spans = Array.from(pageWrapper.textLayerDiv.querySelectorAll("span"));
      const highlightLayer = pageWrapper.highlightLayer;

     
      let fullText = "";
      const positions = [];
      spans.forEach((span) => {
        positions.push({ span, start: fullText.length, end: fullText.length + span.textContent.length });
        fullText += span.textContent;
      });

      
      const regex = new RegExp(text, "gi");
      let match;
      while ((match = regex.exec(fullText)) !== null) {
        const matchStart = match.index;
        const matchEnd = match.index + match[0].length;
    
        positions.forEach(({ span, start, end }) => {
          if (end <= matchStart || start >= matchEnd) return; 
          const hl = document.createElement("div");
          hl.style.position = "absolute";
          hl.style.background = "yellow";
          hl.style.opacity = 0.4;
          hl.style.left = `${span.offsetLeft}px`;
          hl.style.top = `${span.offsetTop}px`;
          hl.style.width = `${span.offsetWidth}px`;
          hl.style.height = `${span.offsetHeight}px`;
          highlightLayer.appendChild(hl);
        });
      }
    });

    // Scroll to last highlight
    if (highlightInfos.length > 0) {
      const last = highlightInfos[highlightInfos.length - 1];
      const lastWrapper = Array.from(container.children).find(
        (w) => Number(w.dataset.page) === last.page
      );
      if (lastWrapper) {
        const spans = Array.from(lastWrapper.textLayerDiv.querySelectorAll("span"));
        const span = spans.find((s) => s.textContent.toLowerCase().includes(last.text.toLowerCase()));
        if (span) {
          container.scrollTo({
            top: lastWrapper.offsetTop + span.offsetTop - container.clientHeight / 3,
            behavior: "smooth",
          });
        }
      }
    }
  }, [highlightInfos]);

  return (
    <div
      ref={containerRef}
      style={{ padding: "20px", height: "100%", overflowY: "scroll", position: "relative" }}
    />
  );
}










