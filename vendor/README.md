# 第三方套件

| 檔案 | 套件 | 版本 | 授權 | 用途 |
| --- | --- | --- | --- | --- |
| docx.iife.js | [docx](https://github.com/dolanmiu/docx) | 9.x | MIT · docx-LICENSE.txt | 在瀏覽器產生 .docx 學習單 |
| qrcode.min.js | [qrcode](https://github.com/soldair/node-qrcode) | 1.x | MIT · qrcode-LICENSE.txt | 產生學習單連結的 QR Code |
| model-viewer.min.js | [@google/model-viewer](https://github.com/google/model-viewer) | 4.1.0 | Apache-2.0 · model-viewer-LICENSE.txt | 檢視 GLB |
| meshopt_decoder.js | [meshoptimizer](https://github.com/zeux/meshoptimizer) | 0.23.0 | MIT · meshopt-LICENSE.md | 解碼模型 |

前兩個檔案只在使用者按下對應按鈕時才載入。教學影片的中文配音以 [MeloTTS](https://github.com/myshell-ai/MeloTTS)（MIT，透過 sherpa-onnx 離線執行）產生。

Three.js r180（MIT，見 three/LICENSE）使用官方核心模組和 GLTFLoader、RoundedBoxGeometry、BufferGeometryUtils。範例模組匯入路徑改為本機相對路徑。
