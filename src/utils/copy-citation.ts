const copyCitationText = async (citation: string) => {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(citation);
      return true;
    } catch {
      // Fall back to the older copy path below.
    }
  }

  const textarea = document.createElement("textarea");
  textarea.value = citation;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "-9999px";
  document.body.append(textarea);
  textarea.select();
  const legacyCopy = (document as Document & { execCommand?: (commandId: string) => boolean }).execCommand;
  const copied = legacyCopy?.call(document, "copy") ?? false;
  textarea.remove();
  return copied;
};

document.querySelectorAll<HTMLButtonElement>("[data-copy-text]").forEach((button) => {
  button.hidden = false;
  const originalText = button.textContent ?? "Copy citation";
  let timer: number;
  button.addEventListener("click", async () => {
    const citation = button.dataset.copyText ?? "";
    if (!citation) return;

    const copied = await copyCitationText(citation);
    button.textContent = copied ? "Copied" : "Copy unavailable";
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      button.textContent = originalText;
    }, 1800);
  });
});
