export function scrollToSection(sectionId: string): boolean {
  const element = document.getElementById(sectionId);

  if (!element) {
    return false;
  }

  element.scrollIntoView({ behavior: "smooth", block: "start" });
  return true;
}

export function setSectionHash(sectionId: string): void {
  window.history.replaceState(null, "", `#${sectionId}`);
}

export function clearSectionHash(): void {
  if (window.location.hash) {
    window.history.replaceState(null, "", window.location.pathname);
  }
}

export function getSectionHash(): string {
  return window.location.hash;
}
