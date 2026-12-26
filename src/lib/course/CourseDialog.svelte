<script lang="ts">
  import { aerialDescription } from '#lib/content.ts';
  import type { Course } from '#lib/content.ts';
  import { lightDismiss, openModal } from '#lib/dialog.ts';
  import { selectionHref } from '#lib/reservation/booking.svelte.ts';
  import Button from '#lib/ui/Button.svelte';
  import Icon from '#lib/ui/Icon.svelte';
  import Photo from '#lib/ui/Photo.svelte';

  let { course, onclose }: { course: Course | undefined; onclose: () => void } = $props();
  let dialog: HTMLDialogElement;
  // Keeps the last course on screen while the dialog fades out.
  let shown = $state<Course>();

  $effect.pre(() => {
    if (course) shown = course;
  });

  $effect(() => {
    if (course && !dialog.open) openModal(dialog);
    if (!course && dialog.open) dialog.close();
  });
</script>

<dialog
  bind:this={dialog}
  aria-labelledby="course-dialog-title"
  closedby="any"
  onclose={() => {
    if (course) onclose();
  }}
  {@attach lightDismiss}
>
  {#if shown}
    <div class="dialog-body">
      <form method="dialog" class="absolute right-3 top-3">
        <button
          type="submit"
          class="icon-button text-white! hover:bg-brand!"
          aria-label="關閉課程詳情"
        >
          <Icon name="close" />
        </button>
      </form>
      <div class="photo-frame dialog-photo">
        <Photo
          name={'detail' in shown ? shown.image : 'aerial'}
          sizes="(min-width: 1024px) 418px, (min-width: 768px) 264px, 165px"
          alt=""
        />
      </div>
      <div>
        <h2 class="text-section font-medium text-white" id="course-dialog-title">{shown.title}</h2>
        <div class="flex flex-wrap items-center gap-x-3 md:gap-x-2">
          <p>授課老師：{shown.teacher}</p>
          <span class="course-chip bg-brand! max-md:px-3 max-md:py-0.5">60 min</span>
        </div>
        <p class="my-4">
          {#if 'detail' in shown}
            {shown.detail}
          {:else}
            {aerialDescription[0]}<br class="hidden md:block" /><span class="md:hidden">，</span
            >{aerialDescription.slice(1, 3).join('，')}。<br />
            {aerialDescription[3]}。<br />
            {aerialDescription.slice(4).join('，')}。
          {/if}
        </p>
        <Button
          href={selectionHref('/reservation', { plan: 'first', level: shown.level, course: shown.id })}
          variant="light"
          class="text-brand! text-lead"
        >
          立即預約
        </Button>
      </div>
    </div>
  {/if}
</dialog>

<style>
  dialog {
    margin: auto;
    max-height: min(100dvh - 30px, 760px);
    width: min(920px, 100% - 30px);
    max-width: none;
    border-radius: var(--radius-card);
    background: var(--color-rose);
    color: white;
  }
  dialog,
  dialog::backdrop {
    opacity: 0;
    transition:
      opacity var(--motion-time) ease-out,
      overlay var(--motion-time) allow-discrete,
      display var(--motion-time) allow-discrete;
  }
  dialog[open],
  dialog[open]::backdrop {
    opacity: 1;
  }
  @starting-style {
    dialog[open],
    dialog[open]::backdrop {
      opacity: 0;
    }
  }
  dialog::backdrop {
    background: var(--color-paper);
  }
  .dialog-body {
    position: relative;
    display: grid;
    gap: 16px;
    align-content: start;
    padding: 32px 16px;
  }
  .dialog-photo {
    width: min(165px, 70%);
    aspect-ratio: 1;
    margin-inline: auto;
  }
  @media (min-width: 768px) {
    dialog {
      width: min(920px, 100% - 78px);
    }
    dialog::backdrop {
      background: rgb(144 122 123 / 30%);
    }
    .dialog-body {
      grid-template-columns: minmax(0, 264fr) minmax(0, 350fr);
      align-items: center;
      gap: 20px;
      padding: 64px 32px 64px 24px;
    }
    .dialog-photo {
      width: 100%;
      height: 418px;
      aspect-ratio: auto;
    }
  }
  @media (min-width: 1024px) {
    dialog::backdrop {
      background: transparent;
    }
    .dialog-body {
      grid-template-columns: minmax(0, 418fr) minmax(0, 350fr);
      padding: 64px 56px;
      gap: 40px;
    }
  }
</style>
