// Adds mouse dragging to a scroll-snap track. Touch and trackpad already scroll natively.
export function dragScroll(track: HTMLElement) {
  const controller = new AbortController();
  const { signal } = controller;
  let startX = 0;
  let startLeft = 0;
  let dragging = false;
  let moved = false;

  track.addEventListener(
    'pointerdown',
    (event) => {
      moved = false;
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      dragging = track.scrollWidth > track.clientWidth;
      startX = event.clientX;
      startLeft = track.scrollLeft;
    },
    { signal },
  );

  track.addEventListener(
    'pointermove',
    (event) => {
      if (!dragging) return;
      // The button was released outside the track before the pointer was captured.
      if (!(event.buttons & 1)) return end();
      const distance = event.clientX - startX;
      if (!moved) {
        if (Math.abs(distance) < 6) return;
        moved = true;
        track.setPointerCapture(event.pointerId);
        track.classList.add('is-dragging');
      }
      track.scrollLeft = startLeft - distance;
    },
    { signal },
  );

  function end() {
    track.classList.remove('is-dragging');
    dragging = false;
    // WebKit sends no click after a captured drag, so the flag must not outlive this one.
    setTimeout(() => {
      moved = false;
    });
  }
  track.addEventListener('pointerup', end, { signal });
  track.addEventListener('pointercancel', end, { signal });

  // A drag that ends over a link must not open it.
  track.addEventListener(
    'click',
    (event) => {
      if (!moved) return;
      event.preventDefault();
      event.stopPropagation();
    },
    { capture: true, signal },
  );
  track.addEventListener('dragstart', (event) => event.preventDefault(), { signal });

  return () => controller.abort();
}
