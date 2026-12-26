# DOYOGA 瑜珈官網

六角學院切版直播班第八週作業。依 Adobe XD 製作桌機、平板和手機版瑜珈官網，使用 SvelteKit、TypeScript 和 Tailwind CSS。

[線上展示](https://hex-f2e-live-week8-doyoga.piafyoyo06.workers.dev/) · [Adobe XD 設計稿](https://xd.adobe.com/view/ddcefee3-3028-48a2-8840-4d3ba00e8807-889d/screen/c0ededf0-68d6-462d-ba14-acf05aaff801/) · [課程素材](https://github.com/hexschool/2022-web-layout-training/tree/main/week8-yoga)

## 本機開發

建議使用 `.node-version` 指定的 Node.js。專案需要 Node.js 24 以上。

```sh
npm ci
npm run dev
```

`npm run verify` 會檢查型別並建置網站。建置完成後可用 `npm run preview` 預覽。

## 頁面與流程

- 首頁 `/`、課程介紹 `/course`、瑜珈空間 `/surroundings`、當月課表 `/curriculum`、聯絡我們 `/contact`
- 課程詳情由卡片或課表開啟，例如 `/course?course=basic`
- 預約 `/reservation` → 填寫資料 `/reservation/details` → 完成 `/reservation/complete`
- 設計系統 `/design-system`

平板與手機版的主選單是右側滑入的 off canvas。首頁、課程介紹、瑜珈空間和預約頁的輪播可用箭頭、觸控、滑鼠拖曳或鍵盤操作。課程詳情與主選單使用原生 `<dialog>`，可按 Esc 或點擊遮罩關閉。換頁淡入淡出與捲動進場動畫會依系統的「減少動態效果」設定停用。

課表沿用設計稿的 2021 年 7 月資料。預約、訂閱與聯絡表單皆為前端示範，請使用測試資料。預約摘要會在重新整理後清除。

## 套件版本

- TypeScript 7 透過 `@sveltejs/ts-content-mapper` 檢查 `.svelte` 檔，設定在 `tsconfig.json` 的 `contentMappers`。
- `@sveltejs/adapter-cloudflare` 停在 9.x。10.x 改讀 `cloudflare.config.ts`，不再使用 `wrangler.jsonc`，升級時需一併調整 Workers Builds 的部署指令。

## 部署

GitHub Actions 會驗證推送到 `main` 的提交，以及以 `main` 為目標的 Pull Request。 推送到 `main` 時，Cloudflare Workers Builds 會自動建置並部署。 有部署權限時，可在本機建置後執行 `npm run deploy`。
