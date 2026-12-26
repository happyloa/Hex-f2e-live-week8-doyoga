<script lang="ts">
  import { afterNavigate } from '$app/navigation';
  import { page } from '$app/state';
  import { navigation } from '#lib/content.ts';
  import { lightDismiss, openModal } from '#lib/dialog.ts';
  import Button from '#lib/ui/Button.svelte';
  import Icon from '#lib/ui/Icon.svelte';

  let menu: HTMLDialogElement;
  let open = $state(false);
  const menuItems = [
    ...navigation,
    { href: '/reservation', label: '立即預約' },
    { href: '/contact', label: '聯絡我們' },
  ];

  const current = (href: string) => (page.url.pathname === href ? 'page' : undefined);

  function openMenu() {
    openModal(menu);
    open = true;
  }

  function closeOnDesktop() {
    if (open && matchMedia('(min-width: 1024px)').matches) menu.close();
  }

  afterNavigate(() => {
    if (open) menu.close();
  });
</script>

<svelte:window onresize={closeOnDesktop} />
<header class="bleed bg-sand">
  <div class="shell relative flex h-20 items-center justify-between">
    <a href="/" class="self-start pt-[25px] md:pt-7" aria-label="DOYOGA 首頁">
      <img src="/images/shared/logo.webp" width="96" height="31" alt="DOYOGA" />
    </a>
    <nav
      class="absolute left-1/2 hidden -translate-x-1/2 gap-8 font-light lg:flex"
      aria-label="主選單"
    >
      {#each navigation as item (item.href)}
        <a class="nav-link" href={item.href} aria-current={current(item.href)}>{item.label}</a>
      {/each}
    </nav>
    <div class="hidden gap-4 lg:flex">
      <Button href="/reservation" variant="outline" class="rounded-card! border-brand/50! font-[350]">立即預約</Button>
      <Button href="/contact" variant="outline" class="rounded-card! border-brand/50! font-[350]">聯絡我們</Button>
    </div>
    <button
      class="icon-button lg:hidden"
      type="button"
      onclick={openMenu}
      aria-label="開啟主選單"
      aria-haspopup="dialog"
      aria-expanded={open}
      aria-controls="mobile-menu"
    >
      <Icon name="menu" size={44} />
    </button>
  </div>
</header>

<dialog
  bind:this={menu}
  id="mobile-menu"
  class="menu bg-sand text-ink"
  aria-label="主選單"
  closedby="any"
  onclose={() => {
    open = false;
  }}
  {@attach lightDismiss}
>
  <form method="dialog" class="flex h-20 items-center justify-end">
    <button class="icon-button" type="submit" aria-label="關閉主選單">
      <Icon name="close" size={44} />
    </button>
  </form>
  <nav class="grid gap-2" aria-label="行動版主選單">
    {#each menuItems as item (item.href)}
      <a
        class="nav-link rounded-control px-4 py-3 hover:bg-paper aria-[current=page]:bg-paper"
        href={item.href}
        aria-current={current(item.href)}
        onclick={() => menu.close()}
      >
        {item.label}
      </a>
    {/each}
  </nav>
</dialog>

<style>
  .nav-link {
    transition: color var(--motion-time) ease-out;
  }
  .nav-link:hover {
    color: var(--color-brand-dark);
    text-decoration: underline;
    text-underline-offset: 6px;
  }
  .menu {
    width: min(320px, 85vw);
    height: 100dvh;
    max-height: none;
    margin: 0 0 0 auto;
    padding-inline: var(--layout-gutter);
    translate: 100%;
    transition:
      translate var(--motion-time) ease-out,
      overlay var(--motion-time) allow-discrete,
      display var(--motion-time) allow-discrete;
  }
  .menu::backdrop {
    background: rgb(144 122 123 / 60%);
    opacity: 0;
    transition:
      opacity var(--motion-time) ease-out,
      overlay var(--motion-time) allow-discrete,
      display var(--motion-time) allow-discrete;
  }
  .menu[open] {
    translate: 0;
  }
  .menu[open]::backdrop {
    opacity: 1;
  }
  @starting-style {
    .menu[open] {
      translate: 100%;
    }
    .menu[open]::backdrop {
      opacity: 0;
    }
  }
</style>
