# DOYOGA 瑜珈官網

六角學院切版直播班第八週作業。依 Adobe XD 設計稿製作瑜珈教室官網，包含桌機、平板和手機版，可以查課程、看課表並走完預約流程。

[線上展示](https://hex-f2e-live-week8-doyoga.piafyoyo06.workers.dev/) · [Adobe XD 設計稿](https://xd.adobe.com/view/ddcefee3-3028-48a2-8840-4d3ba00e8807-889d/screen/c0ededf0-68d6-462d-ba14-acf05aaff801/) · [課程素材](https://github.com/hexschool/2022-web-layout-training/tree/main/week8-yoga) · [UI Kit](https://hex-f2e-live-week8-doyoga.piafyoyo06.workers.dev/design-system)

## 功能特色

- 用課程名稱或老師搜尋課程，也可以依基礎、中階、高階篩選。
- 從課程卡片或課表開啟課程詳情。每堂課有自己的網址，可以分享，也能用瀏覽器的上一頁關閉。
- 三步驟預約：選擇方案與課程階級、填寫資料、查看預約資訊。
- 輪播可用箭頭、觸控、滑鼠拖曳或鍵盤操作。
- 平板與手機版的主選單從右側滑入，可按 Esc 或點擊遮罩關閉。
- 換頁與捲動時有淡入效果，會依系統的「減少動態效果」設定停用。

## 使用技術

| 項目 | 使用 |
| --- | --- |
| 框架 | SvelteKit 3、Svelte 5 |
| 樣式 | Tailwind CSS 4 |
| 語言 | TypeScript 7 |
| 建置 | Vite 8 |
| 部署 | Cloudflare Workers，使用 `@sveltejs/adapter-cloudflare` 與 Wrangler |
| 字型 | 思源黑體 TW，以 `subset-font` 只保留網站用到的字 |

## 頁面與流程

| 路由 | 內容 |
| --- | --- |
| `/` | 首頁 |
| `/course` | 課程介紹、搜尋與師資 |
| `/course?course=basic` | 課程詳情彈窗。設計稿只有「基礎 Basic」，其他課程的詳情為設計稿外補做 |
| `/surroundings` | 瑜珈空間 |
| `/curriculum` | 當月課表 |
| `/contact` | 教室位置、交通資訊與意見回饋表單 |
| `/reservation` | 預約第一步：選擇方案與課程階級 |
| `/reservation/details` | 預約第二步：填寫資料。未選方案時的提示為設計稿外補做 |
| `/reservation/complete` | 預約第三步：預約資訊。沒有資料時的提示為設計稿外補做 |
| `/design-system` | 色彩、字型、圖示與共用元件（設計稿外補做） |
| 其他網址 | 404 頁面（設計稿外補做） |

平板與手機版的主選單、課程搜尋沒有結果的畫面也不在設計稿中，同為補做。

## 本機開發

需要 Node.js 24 以上，建議使用 `.node-version` 指定的版本。

```sh
npm ci
npm run dev
```

| 指令 | 用途 |
| --- | --- |
| `npm run dev` | 啟動開發伺服器 |
| `npm run check` | 檢查型別與 Svelte 元件 |
| `npm run build` | 建置網站 |
| `npm run preview` | 用 Wrangler 預覽建置結果，需先執行 `npm run build` |
| `npm run verify` | 依序執行檢查與建置 |
| `npm run font:subset` | 依 `src/` 用到的文字重新產生字型 |

新增文案後若出現字型裡沒有的字，需要執行 `npm run font:subset`。這個指令會下載思源黑體，並需要 Python 與 `fonttools`。

## 專案結構

| 路徑 | 內容 |
| --- | --- |
| `src/routes/` | 各頁面與錯誤頁 |
| `src/lib/home/`、`src/lib/course/`、`src/lib/reservation/` | 首頁、課程與預約的元件 |
| `src/lib/layout/`、`src/lib/ui/` | 頁首、頁尾與共用元件 |
| `src/lib/content.ts` | 課程、師資、方案與說明文字 |
| `src/lib/current-schedule.ts` | 課表資料 |
| `src/app.css` | 設計變數與共用樣式 |
| `static/images/` | 圖片 |
| `scripts/` | 產生字型的程式 |

## 設計與實作說明

- 色彩、字級、圓角與陰影的設計變數集中在 `src/app.css` 的 `@theme`。`brand-dark` 與 `line` 兩個顏色不在設計稿中，用於互動狀態與細線。
- 課表沿用設計稿的 2021 年 7 月資料。
- 預約、訂閱與意見回饋表單都是前端示範，不會送出或儲存資料，請使用測試資料。預約資訊在重新整理後清除。
- 設計稿的預約表單寫著會寄送通知信，網站沒有寄信功能，因此改為提醒使用測試資料。
- 課程詳情與主選單使用原生 `<dialog>`。
- `@sveltejs/adapter-cloudflare` 停在 9.x。10.x 改讀 `cloudflare.config.ts`，不再使用 `wrangler.jsonc`，升級時需一併調整部署設定。
- `@types/node` 停在 24.x，與專案使用的 Node.js 版本一致。
- TypeScript 7 透過 `@sveltejs/ts-content-mapper` 檢查 `.svelte` 檔，設定在 `tsconfig.json` 的 `contentMappers`。

## 部署

推送到 `main` 時，Cloudflare Workers Builds 會自動建置並部署。GitHub Actions 會對推送到 `main` 的提交和以 `main` 為目標的 Pull Request 執行 `npm run verify`。

有部署權限時，也可以在本機執行 `npm run deploy`，指令會先建置再部署。
