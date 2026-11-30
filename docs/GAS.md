# 學習單收件到 Google 試算表（Google Apps Script）

學生在線上學習單按「📥 繳交到老師的試算表」，資料會寫入老師自己的 Google 試算表。資料只存在老師的雲端硬碟。

## 安裝步驟（約 3 分鐘）

1. 新增一個 Google 試算表，選單「擴充功能 → Apps Script」。
2. 刪除原本的程式碼，貼上下方程式（網站「課堂學習單 → 收件到我的 Google 試算表」也有「複製收件程式」按鈕），按儲存。
3. 右上角「部署 → 新增部署作業」→ 齒輪選「網頁應用程式」→ 執行身分：**我**；存取權：**所有人** → 部署。第一次會要求「授權存取」，選自己的帳號並允許。
4. 複製「網頁應用程式網址」（以 `/exec` 結尾），貼到網站學習單設定的「收件網址」，按「測試連線」，看到「✓ 連線成功」後再複製學生連結或投影 QR Code。

## 寫入的欄位

工作表「學習單繳交」，每一組（或每位學生）一列：繳交時間、識別碼、學習單、授課教師、上課日期、作答方式、組別、座號／姓名／分工、思考檢核完成數、十個任務各自的「已想過」與「構想」、必填未完成、給 AI 的完整開發提示詞、原始資料（JSON）。

- 同一組重複繳交會**更新同一列**，不會重複。
- 建立表頭時會自動設定欄寬與換行：「給 AI 的完整開發提示詞」欄 600 px 並自動換行，「構想」欄 260 px，「原始資料」欄縮窄並裁切。已有表頭的試算表不會重設；要套用請刪除工作表讓它重建，或手動調整。
- 以 `=`、`+`、`-`、`@` 開頭的內容會自動加上 `'`，避免被當成公式。
- 修改程式後要「部署 → 管理部署作業 → 編輯 → 版本選新版本」，網址不變。
- **換了網址之後，一定要重新複製學生連結或 QR Code**：學生連結裡包含收件網址，舊連結會送到舊程式。
- 學生按「繳交」後，網站會再向程式查詢該組是否真的寫入（`?check=識別碼`），確認後才顯示「已繳交」。

## 注意事項

- 收件網址請只透過學習單連結或 QR Code 提供給學生。
- 程式只會新增或更新資料列，不提供讀取功能，學生看不到別組的內容。
- 若學校帳號禁止「所有人」存取，請改用個人 Google 帳號部署，或設為「機構內的所有人」並讓學生用學校帳號登入。

## 收件程式

```javascript
/**
 * AI 教育遊戲開發任務地圖｜課堂學習單收件程式（Google Apps Script）
 * 國立清華大學數理教育研究所 吳智鴻教授開發
 * Copyright (c) 2026~ National Tsing Hua University, Professor Chih-Hung Wu
 *
 * 安裝：在 Google 試算表選「擴充功能 → Apps Script」，刪除原本內容，貼上本程式並儲存，
 *       再選「部署 → 新增部署作業 → 網頁應用程式」，執行身分「我」、存取權「所有人」，
 *       複製網頁應用程式網址，貼到學習單設定的「收件網址」。
 */
const SHEET_ID = '';            // 留空＝使用這個 Apps Script 所在的試算表；也可填入試算表 ID
const SHEET_NAME = '學習單繳交';  // 繳交資料寫入的工作表名稱

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents);
    if (!d || !Array.isArray(d.header) || !Array.isArray(d.row) || !d.id) throw new Error('資料格式不正確');
    const ss = SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    const header = ['繳交時間'].concat(d.header);
    if (sh.getLastRow() === 0) {
      sh.appendRow(header);
      sh.setFrozenRows(1);
      sh.setFrozenColumns(2);
      sh.getRange(1, 1, 1, header.length).setFontWeight('bold').setBackground('#ffcf3a');
      formatColumns(sh, header);
    }
    // 避免儲存格內容被當成公式
    const safe = v => (typeof v === 'string' && /^[=+\-@]/.test(v)) ? "'" + v : v;
    const row = [new Date()].concat(d.row.map(safe));
    // 同一組（或同一位學生）重複繳交時，更新原本那一列
    const n = sh.getLastRow() - 1;
    const ids = n > 0 ? sh.getRange(2, 2, n, 1).getValues().map(r => r[0]) : [];
    const i = ids.indexOf(d.id);
    if (i >= 0) sh.getRange(i + 2, 1, 1, row.length).setValues([row]);
    else sh.appendRow(row);
    return out({ ok: true, updated: i >= 0, row: i >= 0 ? i + 2 : sh.getLastRow() });
  } catch (err) {
    return out({ ok: false, error: String(err) });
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

function doGet(e) {
  let res = { ok: true, msg: '學習單收件程式運作中' };
  const cb = e && e.parameter && e.parameter.callback;
  const check = e && e.parameter && e.parameter.check;
  if (check) {
    // 查詢某個識別碼是否已繳交（學生端用來確認真的寫入了）
    try {
      const ss = SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
      const sh = ss.getSheetByName(SHEET_NAME);
      const n = sh ? sh.getLastRow() - 1 : 0;
      const ids = n > 0 ? sh.getRange(2, 2, n, 1).getValues().map(r => String(r[0])) : [];
      const i = ids.indexOf(String(check));
      res = { ok: true, found: i >= 0, row: i >= 0 ? i + 2 : null, total: n };
    } catch (err) { res = { ok: false, error: String(err) }; }
  }
  if (cb && /^[\w$]+$/.test(cb)) {
    return ContentService.createTextOutput(cb + '(' + JSON.stringify(res) + ')')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return out(res);
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
```
