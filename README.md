# AI 教育遊戲開發任務地圖

**國立清華大學數理教育研究所 吳智鴻教授開發**｜版本 v4.8.0｜開發日期 2026-11-22｜最後更新 2026-12-22

互動式 checklist 學習單，帶老師與學生用 10 個關卡規劃一個 AI 教育遊戲。

**網站：https://profchwu.github.io/AIgameplan/**

[六堂遊戲實作課](https://profchwu.github.io/AIgameplan/studio/)｜[實機觀察室](https://profchwu.github.io/AIgameplan/studio/#lab)｜[三關遊戲製作器](https://profchwu.github.io/AIgameplan/studio/#maker)

[Phaser 夜市接金幣](studio/phaser/) 與 [A-Frame 校園尋寶](studio/aframe/) 共用三道利潤題。從實機觀察室的拖曳比較選「同題不同操作」，即可對照兩版。

第 2 關選擇遊戲類型後，可直接看所選框架的實機案例與拖曳比較。觀察室獨立切換，不改動已選的開發計畫。教案每堂 90 分鐘，另附單堂體驗流程、任務單、評分表。使用本機靜態伺服器從專案根目錄開啟，影片於播放時才載入。

**課程教材（網頁簡報）：https://profchwu.github.io/AIgameplan/course.html**　十個規劃階段的重點與 AI 輔助方式，並以小學生理財遊戲「夜市小老闆」一步一步示範，附實際網站截圖與無聲字幕教學影片（第 38 頁）。

**範例遊戲：https://profchwu.github.io/AIgameplan/examples/finance/**（給 AI 的完整提示詞：[examples/finance/PROMPT.txt](examples/finance/PROMPT.txt)）

## 十個關卡

1. 選擇單元、對象
2. 選擇遊戲類型（8 大類、95 種，含 RPG、射擊、3D 世界、島嶼建造等）
3. 規劃玩法（先選 19 種主要玩法之一，再做細部設計）
4. 遊戲主視覺風格（64 種，附示意圖與自動色票）
5. 運用 AI 生成素材
6. 遊戲內評量設計：前後測與記錄變數
7. 遊戲後問卷：構面 → 理論 → 量表（6 大類 12 組課堂自編示例，共 24 題，附 APA 引用）
8. 發布平台（9 個平台，含 ChatGPT Sites；附 Node／Python／R／AI API 支援對照表）
9. 試玩測試與修正
10. 課堂實施與成效分析

## 功能

- 多數選項直接勾選；網站上所有輸入框按 Tab 都會帶入預設值並跳到下一欄
- 95 種遊戲類型（含最新的島嶼建造類）各有一張動態示意圖，方便理解與選擇
- 評量設計訓練：第 6 關用證據中心設計（ECD）規劃遊戲要記錄的變數（結果／歷程／投入）與衡量指標；第 7 關依「構面→理論→量表」選問卷；第 10 關以 Kirkpatrick 四層次規劃研究設計與統計分析
- 每一關都有可複製的 AI 提示詞，會自動帶入你填寫的資料，也可以直接編修（可還原自動產生的版本）
- 第 3 關先從 19 種教育遊戲主要玩法中選一種（或請 AI 建議），再做細部設計
- 一鍵產生課堂學習單：彩色像素遊戲風「任務看板」（A4 一頁），個人或分組；投影 QR Code 讓學生掃碼線上填寫，或下載 Word（.docx）／列印 PDF
- 公開版學習單採本機匯出，請使用課堂代號，經由校方平台繳交。[舊版收件說明](docs/GAS.md)
- 成效分析小工具：上傳遊戲 CSV，自動計算前後測、學習增益 g、效果量 d、t 檢定與各目標答對率
- 64 種視覺風格各有示意圖；色票依風格與色彩學自動產生
- 新手導覽與「載入理財範例」，一鍵看到完整的十關範例
- 過關時有動畫與 EXP、等級，頁首顯示目前進度
- 五個獨立工具（與十關分開）：課堂學習單、成效分析、🎲 隨機遊戲（只填單元主題，隨機產生完整開發提示詞）、🏮 任務江湖（Gather Town 風中式 RPG：在像素古鎮走動，與 10 位 NPC 對話用選的完成十關規劃，擊退魔窟 BOSS 取得完整提示詞；答案與十個關卡同步）、[3D 建模比較](https://profchwu.github.io/AIgameplan/#models)
- 匯出頁整合十關內容為「給 AI 的完整開發提示詞」，可複製、下載 .txt 或列印，直接貼給 Claude／ChatGPT／Gemini 製作遊戲
- 列印／另存 PDF（A4 學習單版面，未填欄位留空白可當紙本使用）
- 下載規劃檔（.md）、下載與匯入備份檔（.json）
- 填寫內容只存在使用者自己的瀏覽器，不上傳任何資料

## 開發紀錄

- [docs/PROMPTS.md](docs/PROMPTS.md)：開發時下給 AI 的提示詞原文
- [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)：開發時間軸、設計決定、程式架構與更新方式
- [docs/CONVERSATION-SUMMARY.md](docs/CONVERSATION-SUMMARY.md)：開發對話重點整理（每一輪的需求、產出、問題與解法，以及待決定的優化建議）
- [docs/CHATGPT-OPTIMIZE.md](docs/CHATGPT-OPTIMIZE.md)：交給 ChatGPT 繼續優化的提示詞範本

## 作者與版權

Copyright (c) 2026~  National Tsing Hua University, Professor Chih-Hung Wu. All rights reserved.

© 2026 吳智鴻（國立清華大學數理教育研究所）

本網站、課程教材與開發紀錄之著作權屬作者所有。歡迎教師於非商業教學場合使用，請註明出處：

> 吳智鴻（2026）。AI 教育遊戲開發任務地圖。國立清華大學數理教育研究所。https://profchwu.github.io/AIgameplan/

商業使用、改作後公開散布或其他用途，請先取得作者同意。自編教學題不可當作正式量表。前述權利聲明僅適用作者原創內容，第三方元件與生成素材依各自授權使用。參閱[實機素材說明](studio/sources.html)、[第三方程式聲明](vendor/NOTICE.txt)及[發布報告](docs/RELEASE-AUDIT.md)。
