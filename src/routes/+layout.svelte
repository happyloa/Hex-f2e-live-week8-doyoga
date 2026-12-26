<script lang="ts">
  import '../app.css';
  import SiteHeader from '#lib/layout/SiteHeader.svelte';
  import SiteFooter from '#lib/layout/SiteFooter.svelte';
  import SocialLinks from '#lib/layout/SocialLinks.svelte';
  import { afterNavigate } from '$app/navigation';
  let { children } = $props();
  let main: HTMLElement;

  // The prototype dissolves between pages. Query-only changes keep the current page in place.
  // A plain fade keeps links clickable; a view transition blocks input and crashes WebKit under a modal.
  afterNavigate(({ from, to }) => {
    if (!from || from.url.pathname === to?.url.pathname) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    main.animate({ opacity: [0, 1] }, { duration: 300, easing: 'ease-out' });
  });
</script>

<a class="skip-link" href="#main-content">跳至主要內容</a>
<SiteHeader />
<main id="main-content" class="grow" tabindex="-1" bind:this={main}>{@render children()}</main>
<SiteFooter />
<div class="fixed top-1/2 right-[calc(1.25rem+var(--scrollbar-gap))] z-10 hidden -translate-y-1/2 text-[2.5rem] text-brand xl:block">
  <SocialLinks class="flex-col gap-4" />
</div>
