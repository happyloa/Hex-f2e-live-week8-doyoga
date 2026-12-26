<script lang="ts">
  import { page } from '$app/state';
  import Button from '#lib/ui/Button.svelte';

  const missing = $derived(page.status === 404);
  const heading = $derived(missing ? '找不到這個頁面' : '頁面暫時無法載入');
  const advice = $derived(
    missing ? '你可以回到首頁，或繼續瀏覽瑜珈課程。' : '請重新整理，或先回到首頁。',
  );
</script>

<svelte:head><title>{heading}｜DOYOGA</title><meta name="description" content={advice} /></svelte:head>

<section class="shell page-space max-w-145 text-center" aria-labelledby="error-heading">
  <p class="mb-2 text-4xl text-brand" aria-hidden="true">{page.status}</p>
  <h1 id="error-heading" class="text-section font-medium">{heading}</h1>
  <p class="mb-6 mt-2">{advice}</p>
  <div class="flex flex-wrap justify-center gap-2">
    <Button href="/" variant="dark">返回首頁</Button>
    <Button href="/course" variant="outline">課程介紹</Button>
  </div>
</section>
