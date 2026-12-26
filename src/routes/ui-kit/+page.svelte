<script lang="ts">
  import Button from '#lib/ui/Button.svelte';
  import Icon from '#lib/ui/Icon.svelte';
  import PageHeading from '#lib/ui/PageHeading.svelte';
  import TextLink from '#lib/ui/TextLink.svelte';

  const colors = [
    { token: 'brand', label: '品牌主色', hex: '#907A7B' },
    { token: 'rose', label: '品牌輔色', hex: '#C0A4A5' },
    { token: 'sand', label: '區塊底色', hex: '#F5F0E7' },
    { token: 'ink', label: '內文', hex: '#707070' },
    { token: 'brand-dark', label: '焦點與互動', hex: '#6A5355' },
    { token: 'line', label: '細線', hex: '#E6DED7' },
  ];

  const typeScale = [
    { usage: '首頁標題', size: '36px，手機 28px', sample: 'DOYOGA，做你的瑜珈', style: 'text-section md:text-4xl font-medium text-ink' },
    { usage: '區塊標題', size: '28px', sample: '感受身心，活在當下', style: 'text-section font-medium text-brand' },
    { usage: '小標題', size: '20px', sample: '專業師資與舒適的練習空間', style: 'text-lead text-brand' },
    { usage: '內文', size: '16px', sample: '多給自己一點時間享受靜謐，傾聽內心的聲音。', style: '' },
    { usage: '輔助文字', size: '14px', sample: '請用測試資料，送出後會顯示預約資訊。', style: 'text-sm' },
  ];

  const icons = [
    { name: 'menu', label: '開啟選單' },
    { name: 'close', label: '關閉' },
    { name: 'previous', label: '上一組' },
    { name: 'next', label: '下一組' },
    { name: 'arrow', label: '前往頁面' },
    { name: 'drop', label: '目前方案' },
    { name: 'expand', label: '展開內容' },
    { name: 'check', label: '完成' },
    { name: 'star', label: '評分' },
  ] as const;

  const resources = [
    { label: 'Google Fonts Icons', href: 'https://fonts.google.com/icons' },
    { label: 'Noto Sans TC', href: 'https://fonts.google.com/specimen/Noto+Sans+TC' },
    { label: 'Unsplash Yoga', href: 'https://unsplash.com/collections/m1zSnirv51w/yoga' },
  ];
</script>

<svelte:head>
  <title>UI Kit｜DOYOGA</title><meta
    name="description"
    content="DOYOGA 網站的色彩、字型、圖示、共用元件與設計資源。"
  />
</svelte:head>

<div class="shell page-space max-w-230 space-y-10">
  <div class="text-center">
    <PageHeading title="DOYOGA UI Kit" class="mb-2!" />
    <p>整理網站共用的色彩、字型、圖示和元件。</p>
  </div>
  <section aria-labelledby="palette-title">
    <h2 class="mb-4 text-lead font-medium" id="palette-title">色彩</h2>
    <ul class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {#each colors as color (color.token)}
        <li class="overflow-hidden rounded-card border border-line">
          <div class="h-16" style:background-color={`var(--color-${color.token})`}></div>
          <div class="p-3">
            <p>{color.label}</p>
            <p class="text-sm">{color.token}</p>
            <p class="text-sm">{color.hex}</p>
          </div>
        </li>
      {/each}
    </ul>
  </section>
  <section aria-labelledby="type-title">
    <h2 class="mb-4 text-lead font-medium" id="type-title">字型：思源黑體 TW</h2>
    <dl class="divide-y divide-line border-y border-line">
      {#each typeScale as item (item.usage)}
        <div class="grid gap-x-6 gap-y-1 py-4 md:grid-cols-[180px_1fr] md:items-baseline">
          <dt class="text-sm">{item.usage}｜{item.size}</dt>
          <dd class={item.style}>{item.sample}</dd>
        </div>
      {/each}
    </dl>
  </section>
  <section aria-labelledby="brand-examples">
    <h2 class="mb-4 text-lead font-medium" id="brand-examples">標誌與圖示</h2>
    <div class="flex flex-wrap gap-4">
      <div class="rounded-card bg-sand p-5">
        <img src="/images/shared/logo.webp" width="96" height="31" alt="DOYOGA 彩色標誌" />
      </div>
      <div class="rounded-card bg-brand p-5">
        <img src="/images/shared/logo-white.webp" width="96" height="31" alt="DOYOGA 白色標誌" />
      </div>
    </div>
    <ul class="mt-6 grid grid-cols-3 gap-4 text-center sm:grid-cols-5 lg:grid-cols-9">
      {#each icons as icon (icon.name)}
        <li>
          <Icon name={icon.name} size={32} class="mx-auto text-brand" />
          <p class="mt-1 text-sm">{icon.label}</p>
        </li>
      {/each}
    </ul>
  </section>
  <section aria-labelledby="component-examples">
    <h2 class="mb-4 text-lead font-medium" id="component-examples">共用元件</h2>
    <div class="flex flex-wrap items-center gap-3">
      <Button href="/reservation">立即預約</Button>
      <Button href="/course" variant="dark">選擇課程</Button>
      <Button href="/contact" variant="outline">聯絡我們</Button>
      <Button href="/course" variant="light">課程介紹</Button>
      <Button disabled>暫時無法送出</Button>
      <TextLink href="/surroundings" label="環境介紹" />
      <span class="course-chip">60 min</span>
    </div>
  </section>
  <section aria-labelledby="form-examples">
    <h2 class="mb-4 text-lead font-medium" id="form-examples">表單</h2>
    <div class="grid items-start gap-4 md:grid-cols-3">
      <div class="field">
        <label for="sample-email">電子信箱</label><input
          id="sample-email"
          class="control"
          type="email"
          placeholder="email@example.com"
        />
      </div>
      <div class="field">
        <label for="sample-phone">手機號碼</label><input
          id="sample-phone"
          class="control"
          type="tel"
          value="0912"
          aria-invalid="true"
          aria-describedby="sample-phone-error"
        />
        <p class="field-error" id="sample-phone-error">
          請輸入有效的台灣手機號碼，例如 <span class="whitespace-nowrap">0912-345-678</span>。
        </p>
      </div>
      <div class="field">
        <label for="sample-level">課程類型</label><select id="sample-level" class="control">
          <option>全部課程</option><option>基礎課程</option><option>中階課程</option><option>高階課程</option>
        </select>
      </div>
    </div>
  </section>
  <section aria-labelledby="resources-title">
    <h2 class="mb-4 text-lead font-medium" id="resources-title">設計資源</h2>
    <ul class="flex flex-wrap gap-x-6 gap-y-2">
      {#each resources as resource (resource.href)}
        <li><a class="underline underline-offset-4 hover:text-brand" href={resource.href}>{resource.label}</a></li>
      {/each}
    </ul>
  </section>
</div>
