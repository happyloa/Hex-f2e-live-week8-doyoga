<script lang="ts" module>
  // Material icon outlines used in the design, drawn on a 24px grid.
  const paths = {
    arrow: 'M22 12l-4-4v3H3v2h15v3z',
    check:
      'M16.59 7.58L10 14.17l-3.59-3.58L5 12l5 5 8-8zM12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16z',
    close:
      'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
    drop: 'M7 10l5 5 5-5z',
    expand: 'M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z',
    menu: 'M3 15h18v-2H3v2zm0 4h18v-2H3v2zm0-8h18V9H3v2zm0-6v2h18V5H3z',
    next: 'M15 5l-1.41 1.41L18.17 11H2v2h16.17l-4.58 4.59L15 19l7-7z',
    previous: 'M9 19l1.41-1.41L5.83 13H22v-2H5.83l4.58-4.59L9 5l-7 7z',
    star: 'M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z',
  };
</script>

<script lang="ts">
  let {
    name,
    size = 24,
    class: classes = '',
    style,
  }: { name: keyof typeof paths; size?: number; class?: string; style?: string } = $props();
</script>

<svg
  class="shrink-0 {classes}"
  {style}
  viewBox="0 0 24 24"
  width={size}
  height={size}
  fill="currentColor"
  aria-hidden="true"
>
  <path d={paths[name]} />
</svg>
