# Thêm nhiệm vụ mới (không phải sửa code)

Mỗi nhiệm vụ là **một khối dữ liệu** trong thư mục `scenarios/`. Game tự đọc, tự đưa vào danh sách việc và vào menu "Cảnh đặc biệt".

## Cách thêm trong 3 bước
1. Mở `scenarios/van-phong.js` (việc trong văn phòng) hoặc `scenarios/ngoai-duong.js` (việc ngoài đường), sao chép một khối nhiệm vụ có sẵn rồi dán xuống dưới, **đổi `id` và `title`**.
   Muốn tạo file riêng: tạo `scenarios/ten-moi.js` (bắt đầu bằng `export default [` và kết thúc bằng `];`) rồi thêm tên file vào `scenarios/danh-sach.js`.
2. (Tùy chọn, nếu có Node) chạy `node tools/kiem-tra.mjs`. Công cụ báo lỗi thiếu `id`, sai tên bước, kho thoại hoặc đạo cụ không tồn tại.
3. Đưa file lên GitHub. Xong. Không phải sửa `main.js`.

Một file lỗi chỉ làm mất file đó, không làm hỏng cả game (lỗi hiện trong Console của trình duyệt).

## Khung một nhiệm vụ
```js
{
 id:'ten-khong-dau',                 // duy nhất
 title:'Tên hiển thị trên giấy nhớ',
 item:'đồ vật',                      // dùng cho lời thoại {item}
 cost:{en:14,mad:12,pow:16,hours:1}, // sức, độ bực, quyền lực, số giờ
 break:.15,                          // tỉ lệ làm vỡ đồ (0 = không)
 brief:[ [ ['me','{boss}, hãy làm việc này.'] ] ],  // lời sếp giao (chọn ngẫu nhiên một đoạn)
 steps:[ ...các bước... ]
}
```

## Các bước (`do`)
| Bước | Dùng để | Ví dụ |
|---|---|---|
| `walk` | đi tới vị trí (tên trạm hoặc số %, thêm `b` để lên cao) | `{do:'walk',to:'printer'}` · `{do:'walk',to:70,b:44,slow:true}` · `{do:'walk',to:6,run:true}` |
| `scene` | đổi bối cảnh | `{do:'scene',place:'cafe',at:6,b:20}` |
| `carry` | cầm đồ (`heavy:true` = vác nặng, thở dốc, đổ mồ hôi) | `{do:'carry',item:'chair',heavy:true}` |
| `act` | làm việc ở trạm, có hiệu ứng và tiếng | `{do:'act',station:'printer',ms:2400,sfx:'print'}` |
| `rest` | dừng nghỉ, thở dốc | `{do:'rest',ms:1800}` |
| `say` | nói qua lại. `lines` = cố định, `pool` = chọn ngẫu nhiên một đoạn trong nhiều đoạn | xem dưới |
| `prop` | thêm, bỏ, đổi đạo cụ | `{do:'prop',add:{id:'a',name:'ladder',x:50,b:20,h:34}}` |
| `npc` | thêm, bỏ nhân vật phụ | `{do:'npc',add:{id:'n1',name:'Cô Hằng',x:68,look:{hs:4},pitch:1.2}}` |
| `emote` | đổi nét mặt | `{do:'emote',who:'n1',name:'angry',ms:1500}` |
| `sfx` / `fx` | tiếng động / hiệu ứng | `{do:'sfx',name:'scream'}` · `{do:'fx',shake:true}` |
| `choice` | bạn chọn cách xử lý, mỗi lựa chọn có hiệu ứng và bước riêng | xem `hop-dong-nguoi-yeu-cu` |
| `random` | chọn ngẫu nhiên một nhánh (chia cho diễn biến khác nhau) | `{do:'random',branches:[[...],[...]]}` |
| `if` | rẽ nhánh theo điều kiện | `{do:'if',cond:{mad:[60,100]},then:[...],else:[...]}` |
| `flag` | ghi nhớ kết quả (ví dụ đã ký) để `if` dùng | `{do:'flag',set:'signed'}` |
| `stat` | cộng/trừ chỉ số | `{do:'stat',mad:5,loy:-3,bud:-100000}` |
| `checkbreak` | nếu đồ bị vỡ thì xử lý (nhớ đặt trước lúc giao đồ) | `{do:'checkbreak'}` |
| `dark` | bóng tối + đèn pin quanh nhân viên | `{do:'dark',on:true,r:150}` |
| `scare` / `heavy` | run sợ hãi / dáng vác nặng | `{do:'scare',on:true}` |
| `wait` | chờ | `{do:'wait',ms:800}` |

**Lời thoại.** Mỗi lượt là `['người nói','câu','nét mặt','tiếng']`. Người nói: `boss` = nhân viên (tên bạn đặt), `me` = bạn (sếp), `narr` = người dẫn chuyện, hoặc id nhân vật phụ. Biến: `{boss}` `{me}` `{item}`. **Chọn ngẫu nhiên ngay trong câu:** `{hỏng|đang bảo trì|bị tôi nghi ngờ}`. Ví dụ tiếng cười: `['me','He hé hé!','smile','laugh']`.

**Kho thoại dùng chung** (`pools.js`): `{do:'say',pool:'heavy_rest'}` lấy một đoạn ngẫu nhiên, không lặp liền kề. Bạn có thể thêm kho mới vào `pools.js`.

**Bối cảnh:** `office`, `stairs` (cầu thang, đi từ x=10,b=17 lên x=84,b=52), `street` (`kind:'night'` cho ban đêm), `abandoned` (nhà hoang), `hall` (trong nhà hoang, dùng với `dark`), `cafe`, `meeting`.
**Đạo cụ:** `ladder`, `pendant`, `pendant_new`, `chair`, `jug`, `plant`, `docs`, `cup`, `spill`, `contract`, `eyes`, `bat`, `houseno` (p:{text}), `sign` (p:{text}), `phone`, `bag`. Thêm đạo cụ mới: thêm một mục vào `props.js`.
**Tiếng động:** `laugh`, `pant`, `scream`, `creak`, `wind`, `owl`, `thud`, `knock`, `bulb`, `ladder`, `grunt`, `splash`, `door`, `coin`, `stamp`, `sigh`, `meow`, `roar`...
**Vị trí đi:** `door` 5 · `desk` 22 · `coffee` 33 · `printer` 47 · `cabinet` 61 · `boss` 73.

## Việc cũ trong `data.js`
Các việc cũ vẫn chạy và **tự được dựng thành kịch bản có diễn tiến** (đi tới trạm, làm việc, cầm đồ, vác nặng thì nghỉ giữa đường, nói qua lại, đôi khi bị bắt làm lại). Muốn một việc cũ có kịch bản riêng: viết một kịch bản mới với tên tương tự rồi xóa việc cũ khỏi `data.js`.
