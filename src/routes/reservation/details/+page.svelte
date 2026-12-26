<script lang="ts">
  import { goto } from '$app/navigation';
  import { findCourse } from '#lib/content.ts';
  import Button from '#lib/ui/Button.svelte';
  import BookingSteps from '#lib/reservation/BookingSteps.svelte';
  import { getBooking, selectionHref, selectionLabel } from '#lib/reservation/booking.svelte.ts';
  import type { PageProps } from './$types';

  const booking = getBooking();
  const improvements = [
    '肌耐力不足',
    '柔軟度不佳',
    '壓力大',
    '姿勢不正',
    '睡眠品質差',
    '注意力不足',
  ];
  const exercise = ['150 分鐘以上', '75~150 分鐘', '30~75 分鐘', '30 分鐘以下'];
  let { data }: PageProps = $props();
  const selection = $derived(data.selection);
  const course = $derived(findCourse(selection?.course));
  let phoneError = $state(false);
  let nameError = $state('');
  let phoneInput = $state<HTMLInputElement>();
  let nameInput = $state<HTMLInputElement>();
  let submitting = $state(false);

  async function submit(event: SubmitEvent) {
    event.preventDefault();
    if (!selection || submitting) return;
    const form = new FormData(event.currentTarget as HTMLFormElement);
    const read = (field: string) => String(form.get(field) ?? '').trim();
    const name = read('name');
    const phone = read('phone').replace(/[\s-]/g, '');
    if (!name) {
      nameError = '請輸入您的姓名。';
      nameInput?.focus();
      return;
    }
    if (!/^09\d{8}$/.test(phone)) {
      phoneError = true;
      phoneInput?.focus();
      return;
    }
    booking.receipt = {
      selection,
      name,
      age: read('age'),
      gender: read('gender'),
      email: read('email'),
      phone: `${phone.slice(0, 4)}-${phone.slice(4, 7)}-${phone.slice(7)}`,
      date: read('date'),
    };
    submitting = true;
    try {
      await goto('/reservation/complete');
    } finally {
      submitting = false;
    }
  }
</script>

<svelte:head>
  <title>填寫預約資料｜DOYOGA</title><meta
    name="description"
    content="填寫 DOYOGA 瑜珈預約的上課日期及基本資料。"
  />
</svelte:head>

<div class="details-page page-space">
  <BookingSteps
    current={2}
    back={selection ? selectionHref('/reservation', selection) : '/reservation'}
  />
  {#if selection}
    <p class="shell flex flex-wrap items-baseline justify-center gap-x-4">
      您選擇的是 <strong class="text-lead font-normal text-rose">{selectionLabel(selection)}</strong>
    </p>
    {#if course}<p class="shell mt-1 text-center">課程：{course.title}</p>{/if}
    <form
      class="shell mt-6 max-w-87.5 space-y-8 md:max-lg:max-w-82.5 lg:mt-8"
      method="post"
      onsubmit={submit}
    >
      <fieldset>
        <legend class="mb-4">1. 是否接觸過瑜珈?</legend>
        <div class="flex gap-8">
          {#each ['是', '否'] as item (item)}
            <label class="choice">
              <input type="radio" name="experience" value={item} checked={item === '是'} required />{item}
            </label>
          {/each}
        </div>
      </fieldset>
      <fieldset>
        <legend class="mb-4">2. 想改善的生活問題?</legend>
        <div class="improvements">
          {#each improvements as item (item)}
            <label class="choice">
              <input type="checkbox" name="improvement" value={item} />{item}
            </label>
          {/each}
        </div>
      </fieldset>
      <fieldset>
        <legend class="mb-4">3. 每週累積運動量約為多少？</legend>
        <div class="exercise">
          {#each exercise as item (item)}
            <label class="choice">
              <input type="radio" name="exercise" value={item} checked={item === exercise[0]} required />{item}
            </label>
          {/each}
        </div>
      </fieldset>
      <div>
        <label for="booking-date">4. 上課預約報到日</label>
        <p id="date-help" class="mt-1 mb-2 text-sm">
          若還沒有確定的日期，可以等待專員與您聯絡時再做詳細的諮詢哦！
        </p>
        <input
          id="booking-date"
          name="date"
          class="control max-w-37 uppercase [&::-webkit-calendar-picker-indicator]:opacity-50"
          type="date"
          aria-describedby="date-help"
        />
      </div>
      <fieldset class="space-y-4">
        <legend class="mb-4">
          5. 填寫基本資料
          <span class="block">請用測試資料，送出後會顯示預約資訊。</span>
        </legend>
        <div class="grid gap-x-2 gap-y-4 min-[360px]:grid-cols-2">
          <div class="field">
            <label for="booking-name">姓名</label><input
              bind:this={nameInput}
              class="control"
              id="booking-name"
              name="name"
              placeholder="請輸入您的姓名"
              maxlength="80"
              autocomplete="name"
              required
              aria-invalid={Boolean(nameError)}
              aria-describedby={nameError ? 'name-error' : undefined}
              oninput={() => {
                nameError = '';
              }}
            />{#if nameError}<p class="field-error" id="name-error" role="alert">
                {nameError}
              </p>{/if}
          </div>
          <div class="field">
            <label for="booking-age">年齡</label><input
              class="control"
              id="booking-age"
              name="age"
              type="number"
              inputmode="numeric"
              min="1"
              max="120"
              placeholder="請輸入您的年齡"
              required
            />
          </div>
        </div>
        <div class="field">
          <label for="booking-gender">性別</label><select
            class="control"
            id="booking-gender"
            name="gender"
          >
            <option>女</option><option>男</option><option>其他</option><option>不提供</option>
          </select>
        </div>
        <div class="field">
          <label for="booking-email">電子信箱</label><input
            class="control"
            id="booking-email"
            name="email"
            type="email"
            placeholder="email@example.com"
            autocomplete="email"
            maxlength="254"
            required
          />
        </div>
        <div class="field">
          <label for="booking-phone">手機號碼</label><input
            bind:this={phoneInput}
            class="control"
            id="booking-phone"
            name="phone"
            type="tel"
            placeholder="0912-345-678"
            autocomplete="tel"
            required
            aria-invalid={phoneError}
            aria-describedby={phoneError ? 'phone-error' : undefined}
            oninput={() => {
              phoneError = false;
            }}
          />{#if phoneError}<p class="field-error" id="phone-error" role="alert">
              請輸入有效的台灣手機號碼，例如 <span class="whitespace-nowrap">0912-345-678</span>。
            </p>{/if}
        </div>
      </fieldset>
      <Button type="submit" class="w-full text-lead" disabled={submitting}>送出</Button>
    </form>
  {:else}
    <div class="shell mt-8 max-w-87.5 rounded-card bg-sand p-6 text-center text-brand-dark">
      <h2 class="text-lead text-brand-dark">還沒有選擇方案</h2>
      <p class="mt-1 mb-4">請先選擇方案與課程階級，再填寫資料。</p>
      <Button href="/reservation" variant="dark">選擇方案</Button>
    </div>
  {/if}
</div>

<style>
  .details-page {
    padding-bottom: 88px;
  }
  .improvements,
  .exercise {
    display: grid;
    gap: 16px 12px;
  }
  .improvements {
    grid-template-columns: repeat(auto-fill, 100px);
  }
  .exercise {
    grid-template-columns: repeat(2, 134px);
  }
  .choice {
    display: flex;
    align-items: center;
    gap: 4px;
    cursor: pointer;
  }
  .choice input {
    display: grid;
    flex: 0 0 auto;
    place-items: center;
    width: 16px;
    height: 16px;
    margin: 0;
    appearance: none;
    border: 1px solid var(--color-rose);
    border-radius: 3px;
    background: var(--color-paper);
    cursor: inherit;
    transition: background var(--motion-time) ease-out;
  }
  .choice input[type='radio'] {
    border-radius: 50%;
  }
  .choice input:checked {
    background: var(--color-rose);
  }
  .choice input[type='radio']:checked::before {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--color-paper);
    content: '';
  }
  .choice input[type='checkbox']:checked::before {
    width: 5px;
    height: 9px;
    margin-top: -2px;
    border: solid var(--color-paper);
    border-width: 0 2px 2px 0;
    rotate: 45deg;
    content: '';
  }
  @media (forced-colors: active) {
    .choice input {
      appearance: auto;
    }
  }
  @media (min-width: 768px) {
    .details-page {
      padding-bottom: 80px;
    }
    .improvements {
      column-gap: 15px;
    }
    .exercise {
      row-gap: 4px;
    }
  }
  @media (min-width: 1024px) {
    .details-page {
      padding-bottom: 104px;
    }
    .improvements {
      column-gap: 16px;
    }
  }
</style>
