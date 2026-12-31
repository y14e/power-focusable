export function focusElement(element: Element): void {
  'focus' in element && typeof element.focus === 'function' && element.focus();
}

export function getActiveElement(): Element | null {
  let current = document.activeElement;

  while (current?.shadowRoot?.activeElement) {
    current = current.shadowRoot.activeElement;
  }

  return current;
}

export function getTabIndex(element: Element): number {
  return Number(element.getAttribute('tabindex') ?? -1);
}

export function isDisabled(element: Element): boolean {
  return element.hasAttribute('disabled');
}

export function isFormControl(element: Element): boolean {
  return ['BUTTON', 'INPUT', 'SELECT', 'TEXTAREA'].includes(element.tagName);
}

export function isInert(element: Element): boolean {
  return element.hasAttribute('inert');
}

export function isUngroupedRadio(input: HTMLInputElement): boolean {
  return input.type === 'radio' && !!input.name;
}
