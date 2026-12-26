<script lang="ts">
  import { scheduleNotes } from '#lib/content.ts';
  import { schedule, scheduleLabels, weekdays } from '#lib/current-schedule.ts';
  import PageHeading from '#lib/ui/PageHeading.svelte';
  import { reveal } from '#lib/motion.ts';
</script>

<svelte:head>
  <title>本月課表｜DOYOGA</title><meta
    name="description"
    content="查看 DOYOGA 瑜珈課程時段及上課須知。"
  />
</svelte:head>

<div class="shell pt-[var(--page-space)] pb-22 md:pb-20 lg:pb-26">
  <PageHeading title="本月課表" class="max-md:mb-6 md:max-lg:font-normal" />
  <section class="timetable" aria-labelledby="schedule-title">
    <h2 id="schedule-title" class="mb-2 text-lead text-white">2021 07 月</h2>
    <p class="sr-only" id="timetable-help">在窄螢幕可水平捲動查看後面的日期。</p>
    <!-- svelte-ignore a11y_no_noninteractive_tabindex (Keyboard scrolling requires a focusable region.) -->
    <div
      class="schedule-scroll"
      role="region"
      aria-label="可捲動課表"
      aria-describedby="timetable-help"
      tabindex="0"
    >
      <table>
        <thead>
          <tr>
            <th scope="col">時間</th>{#each weekdays as day (day)}<th scope="col">{day}</th>{/each}
          </tr>
        </thead>
        <tbody>
          {#each schedule as row (row.time)}
            <tr>
              <th scope="row">{row.time}</th>
              {#if row.sessions}
                {#each row.sessions as session, index (index)}
                  <td>
                    {#if session}
                      <a href="/course?course={session}">{scheduleLabels[session]}</a>
                    {/if}
                  </td>
                {/each}
              {:else}<td colspan={weekdays.length} class="text-center">休息</td>{/if}
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </section>

  <section class="mt-8 md:max-lg:mt-10" aria-labelledby="class-notes" {@attach reveal}>
    <h2 id="class-notes" class="text-center text-section text-ink">上課須知</h2>
    <ol class="notes mt-6 lg:mt-8">
      {#each scheduleNotes as note, index (note)}
        <li class="flex items-center gap-2 md:gap-6">
          <span class="note-number" aria-hidden="true">{index + 1}.</span><span class="note-copy">
            {note}
          </span>
        </li>
      {/each}
    </ol>
  </section>
</div>

<style>
  .timetable {
    margin-right: calc(-1 * var(--layout-gutter));
    padding: 40px 0 40px 48px;
    border-radius: var(--radius-card) 0 0 var(--radius-card);
    background: var(--color-rose);
  }
  .schedule-scroll {
    padding-right: var(--layout-gutter);
    overflow-x: auto;
  }
  table {
    border-spacing: 0;
    table-layout: fixed;
    width: 824px;
    color: var(--color-brand);
    background: white;
  }
  th,
  td {
    height: 40px;
    padding: 0 8px;
    white-space: nowrap;
  }
  tbody th,
  tbody td {
    height: 41px;
    border-top: 1px solid var(--color-rose);
  }
  th {
    font-weight: 400;
  }
  td a {
    display: block;
    transition: color var(--motion-time) ease-out;
  }
  td a:hover {
    color: var(--color-brand-dark);
    text-decoration: underline;
    text-underline-offset: 3px;
  }
  thead th:first-child,
  tbody th {
    width: 86px;
    padding-inline: 4px;
    text-align: left;
  }
  th:nth-child(odd),
  td:nth-child(odd):not([colspan]) {
    background: var(--color-sand);
  }
  tr th:first-child {
    background: white !important;
    border-right: 1px solid var(--color-rose);
  }
  .notes {
    display: grid;
    gap: 16px;
    margin-inline: auto;
    color: var(--color-brand);
  }
  .note-number {
    flex: 0 0 auto;
    width: 32px;
    font-weight: 700;
    font-size: 32px;
  }
  .note-copy {
    display: flex;
    align-items: center;
    flex: 1;
    min-height: 80px;
    padding: 12px 15px;
    border: 1px solid var(--color-rose);
    border-radius: var(--radius-card);
  }
  li:nth-child(even) .note-copy {
    color: white;
    background: var(--color-rose);
  }
  @media (min-width: 768px) {
    .notes {
      gap: 24px;
      max-width: 570px;
    }
    .note-copy {
      min-height: 56px;
      padding-inline: 24px;
    }
  }
  @media (min-width: 1024px) {
    .timetable {
      max-width: 920px;
      margin-inline: auto;
      padding-right: 48px;
      border-radius: var(--radius-card);
    }
    .schedule-scroll {
      padding-right: 0;
    }
    .notes {
      max-width: 730px;
    }
    .notes li:nth-child(odd) {
      margin-right: 95px;
    }
    .notes li:nth-child(even) {
      margin-left: 95px;
    }
  }
</style>
