<script lang="ts">
  import { plans } from '#lib/content.ts';
  import Button from '#lib/ui/Button.svelte';
  import Photo from '#lib/ui/Photo.svelte';

  let {
    plan,
    selected = false,
    dark = false,
    priority = false,
    onclick,
  }: {
    plan: (typeof plans)[number];
    selected?: boolean;
    dark?: boolean;
    priority?: boolean;
    onclick?: () => void;
  } = $props();
</script>

<article class={['plan-card', { 'is-selected': selected }]}>
  <div class="plan-photo">
    <Photo
      name={plan.image}
      sizes="(min-width: 1024px) 350px, (min-width: 768px) calc((100vw - 78px) / 2), calc(100vw - 30px)"
      alt=""
      loading={priority ? 'eager' : 'lazy'}
      fetchpriority={priority ? 'high' : undefined}
    />
  </div>
  <div class="plan-body">
    <h3 class="text-lead">{plan.title}</h3>
    <p class="mt-1 text-lead text-rose">{plan.price}</p>
    <p class="mt-2 mb-6 text-left text-brand">分基礎、中級、高級可以選擇。{plan.description}</p>
    <Button
      href={onclick ? undefined : `/reservation?plan=${plan.id}`}
      {onclick}
      class="mt-auto w-full text-lead"
      variant={dark ? 'dark' : 'primary'}
    >
      選擇課程
    </Button>
  </div>
</article>

<style>
  .plan-card {
    position: relative;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border-radius: var(--radius-card);
    min-height: 497px;
  }
  .plan-card::after {
    position: absolute;
    inset: 0;
    border: 1px solid var(--color-rose);
    border-radius: inherit;
    content: '';
    pointer-events: none;
  }
  .plan-card.is-selected::after {
    border-width: 4px;
  }
  .plan-photo {
    position: relative;
    height: 243px;
  }
  .plan-photo :global(img) {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .plan-body {
    display: flex;
    flex: 1;
    flex-direction: column;
    text-align: center;
    padding: 24px;
  }
  @media (min-width: 768px) and (max-width: 1023px) {
    .plan-card {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      min-height: 238px;
    }
    .plan-photo {
      height: auto;
    }
    .plan-body {
      text-align: left;
    }
  }
  @media (max-width: 1023px) {
    .plan-body :global(.button-dark) {
      border-color: var(--color-rose);
      background: var(--color-rose);
    }
    .plan-body :global(.button-dark:hover) {
      border-color: var(--color-brand);
      background: var(--color-brand);
    }
  }
</style>
