# TLI-CR 客訴退貨

台灣積層 品管課 客訴退貨處理 App。這裡只有程式，不含任何客戶資料。

安裝：把所有檔案放在專案最外層，到 Settings → Pages，Branch 選 main 後儲存。

標籤辨識使用 PaddleOCR PP-OCRv5（Apache License 2.0，ONNX 模型取自 jingsongliujing/OnnxOCR）與 ONNX Runtime Web（MIT License）。辨識在手機上進行，照片不會送出。
