# 學習單收件到 Google 試算表（Google Apps Script）

新版僅適合低敏感、使用代號的課堂練習。網頁在本機保存草稿，按繳交並確認後，將代號、分工、作答摘要與提示詞傳到教師指定的 Google 試算表。先確認校方允許的收件方式與保存期限，課後清除共用裝置草稿並依規定清除試算表及下載副本。

## 安裝步驟（約 3 分鐘）

1. 新增一個 Google 試算表，選單「擴充功能 → Apps Script」。
2. 刪除原本的程式碼，貼上下方程式（網站「課堂學習單 → 收件到我的 Google 試算表」也有「複製收件程式」按鈕），按儲存。
3. 右上角「部署 → 新增部署作業」→ 齒輪選「網頁應用程式」→ 執行身分：**我**；存取權依校方政策採最小範圍。匿名公開端點無法驗證提交者，任何取得連結者都可能寫入。需要驗證身分時請改用校內 LMS 收件。
4. 複製「網頁應用程式網址」（以 `/exec` 結尾），貼到網站學習單設定的「收件網址」，按「測試連線」，看到「✓ 連線成功」後再複製學生連結或投影 QR Code。

## 寫入的欄位

同一份本機草稿使用隨機識別碼，重送會更新原列。清除草稿、換裝置或更換連結會產生新列。識別碼不等同登入驗證。新版保留舊表最後一欄的位置，不再傳送完整 JSON。舊表頭可手動改名為「保留欄」。既有資料不會自動刪除。

請在 Apps Script 管理部署作業，將原部署升級到新版本。若網址改變，重新發送連結與 QR Code，另行停用舊端點。跨來源回應無法讀取時，先由教師核對收件，網頁不自動重送。新版不支援舊版具名識別碼。

## 收件程式

```javascript
/**
 * AI 教育遊戲開發任務地圖｜課堂學習單收件程式（Google Apps Script）
 * 國立清華大學數理教育研究所 吳智鴻教授開發
 * Copyright (c) 2026~ National Tsing Hua University, Professor Chih-Hung Wu
 *
 * 安裝：在 Google 試算表選「擴充功能 → Apps Script」，刪除原本內容，貼上本程式並儲存，
 *       再選「部署 → 新增部署作業 → 網頁應用程式」，執行身分「我」、依校方政策限制存取權，
 *       複製網頁應用程式網址，貼到學習單設定的「收件網址」。
 */
const SHEET_ID = '';            // 留空＝使用這個 Apps Script 所在的試算表；也可填入試算表 ID
const SHEET_NAME = '學習單繳交';  // 繳交資料寫入的工作表名稱

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const raw = e.postData.contents;
    if (raw.length > 150000) return out({ok:false,error:'內容過長'});
    const d = JSON.parse(raw);
    const valid = a => Array.isArray(a) && a.length === 31 && a.every(v => typeof v === 'string' && v.length <= 40000);
    if (!d || !valid(d.header) || !valid(d.row) || typeof d.id !== 'string' ||
        !/^ws-[a-f0-9]{32}$/.test(d.id) || d.id !== d.row[0] || d.row[30] !== '' ||
        d.header.some(v => v.length > 100)) return out({ok:false,error:'資料格式不正確'});
    const safe = v => /^[\s\u0000-\u001f]*[=+\-@]/.test(v) ? "'" + v : v;
    const ss = SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    const header = ['繳交時間'].concat(d.header.map(safe));
    if (sh.getLastRow() === 0) {
      sh.appendRow(header);
      sh.setFrozenRows(1);
      sh.setFrozenColumns(2);
      sh.getRange(1, 1, 1, header.length).setFontWeight('bold').setBackground('#ffcf3a');
      formatColumns(sh, header);
    }
    const row = [new Date()].concat(d.row.map(safe));
    // 同一組（或同一位學生）重複繳交時，更新原本那一列
    const n = sh.getLastRow() - 1;
    const ids = n > 0 ? sh.getRange(2, 2, n, 1).getValues().map(r => r[0]) : [];
    const i = ids.indexOf(d.id);
    if (i >= 0) sh.getRange(i + 2, 1, 1, row.length).setValues([row]);
    else sh.appendRow(row);
    return out({ ok: true, updated: i >= 0, row: i >= 0 ? i + 2 : sh.getLastRow() });
  } catch (err) {
    return out({ ok: false, error:'寫入失敗，請聯絡老師' });
  } finally {
    lock.releaseLock();
  }
}

// 依欄位名稱設定欄寬與自動換行（只在建立表頭時執行一次；之後可自行調整）
function formatColumns(sh, header) {
  header.forEach((h, i) => {
    const col = i + 1;
    let w = 120, wrap = false;
    if (/繳交時間/.test(h)) w = 150;
    else if (/識別碼|原始資料/.test(h)) w = 90;
    else if (/學習單|授課教師|上課日期|作答方式|組別|必填/.test(h)) w = 110;
    else if (/座號／姓名/.test(h)) { w = 220; wrap = true; }
    else if (/已想過/.test(h)) { w = 200; wrap = true; }
    else if (/構想/.test(h)) { w = 260; wrap = true; }
    else if (/完整開發提示詞/.test(h)) { w = 600; wrap = true; }
    sh.setColumnWidth(col, w);
    const strat = wrap ? SpreadsheetApp.WrapStrategy.WRAP : SpreadsheetApp.WrapStrategy.CLIP;
    sh.getRange(1, col, sh.getMaxRows(), 1).setWrapStrategy(strat).setVerticalAlignment('top');
  });
}

function doGet() {
  return out({ok:true,msg:'學習單收件程式運作中',version:2});
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
```
