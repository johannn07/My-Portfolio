const FOCUSABLE = 'a[href], button, input, select, textarea, summary, [tabindex]'

/**
 * Ref callback for decorative duplicates (looping copies, carousel clones): keeps them out of
 * the Tab order, while `aria-hidden` on the same element hides them from screen readers.
 * Unlike `inert`, the duplicate stays clickable — it's often the one the mouse is over.
 */
export function skipTabOrder(el: Element | null): void {
  el?.querySelectorAll(FOCUSABLE).forEach((n) => n.setAttribute('tabindex', '-1'))
}
