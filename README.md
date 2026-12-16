# Đảo Vai Văn Phòng

Cấu trúc phẳng (không thư mục con):
- index.html, style.css
- main.js: điều khiển màn hình
- data.js: nhiệm vụ, lời thoại, tuỳ chọn ngoại hình
- avatar.js: vẽ nhân vật
- state.js: trạng thái + lưu localStorage

Chạy thử: `python3 -m http.server` rồi mở localhost:8000 (module cần chạy qua server, không mở file trực tiếp).

## Phong cách đồ họa
Hoạt hình phẳng, viền xanh đen #1b2a41 dày 2.4, bóng đổ cứng 5px. Bảng màu: nền #cfdadd, xanh vách #3f6f73, giấy nhớ #ffe45e, đỏ #d6322f, mực #1b2a41. Font: Be Vietnam Pro.

## Cấu trúc
- scene.js: cảnh văn phòng (giờ trong game quyết định cửa sổ ngày/đêm, đồng hồ, chồng giấy)
- avatar.js: nhân vật nhiều lớp, có hoạt ảnh (thở, chớp mắt, cúi chào, gục, khóc) qua CSS

## Ngày làm việc (v0.8)
Mỗi việc tốn 1–2 giờ trong ngày 8h–17h. Hết ngày sang hôm sau; 5 ngày là 1 tuần. Mỗi thứ có hiệu ứng riêng (DAYS) và sự kiện theo giờ (SCHEDULE) trong data.js.

## Chỉ số và sự kiện (v0.11)
Thêm Lòng trung thành, Lương tâm, Ngân sách. Sự kiện ngẫu nhiên nằm ở events.js (31 sự kiện, có điều kiện theo thứ, giờ, chỉ số). Nhiệm vụ ở data.js (30 việc).

## Âm thanh & hiệu ứng (v0.13)
audio.js: âm thanh và nhạc nền tự sinh bằng Web Audio (không dùng file). fx.js: hạt giấy, mảnh vỡ, tia sáng, rung màn hình. Tắt/bật ở góc trên bên phải.

## Giọng nói (v0.14)
voice.js chọn theo thứ tự: (1) file thu sẵn nếu có trong voice/index.json, (2) giọng tiếng Việt của trình duyệt (Web Speech), (3) giọng "ú ớ" nếu máy không có tiếng Việt.
Dùng giọng thu sẵn: bỏ file âm thanh vào thư mục voice/ rồi khai báo trong voice/index.json theo mẫu:
{"boss":{"Dạ... vâng ạ.":"boss_vang.mp3"},"me":{"Hùng, pha cà phê.":"me_01.mp3"}}
(khóa phải trùng đúng từng chữ với câu thoại trong game)

## Diễn xuất (v0.15)
Sân khấu rộng 2:1: nhân viên đi lại giữa cửa, bàn, máy pha cà phê, máy photo, tủ hồ sơ, bàn sếp; mỗi trạm có hiệu ứng riêng (scene.js: stfx). Chạm vào máy móc để giao việc nhanh. Sự kiện, đơn nghỉ việc và quyết định của sếp đều được đọc thành tiếng (người dẫn chuyện, sếp mới, sếp cũ có giọng khác nhau).

## v0.16: khuôn mặt, ánh sáng, âm thanh
- avatar.js: da/tóc/áo có đổ bóng; mắt có mí, tròng nhìn theo hướng (gaze), chớp ngẫu nhiên; lông mày theo cảm xúc (ok, smile, tired, angry, cry, shock); miệng có 8 khẩu hình (rest, A, E, I, O, U, M, F).
- lipsync.js: đổi câu tiếng Việt thành chuỗi khẩu hình theo nguyên âm, chạy cùng lúc với giọng nói.
- scene.js: bóng đổ, chùm sáng cửa sổ, ánh sáng đổi theo giờ, tối góc, kim giây, cây đung đưa; fx.js: bụi bay trong chùm sáng.
- audio.js: các kênh riêng (hiệu ứng, giọng, môi trường, nhạc), vang phòng, định vị trái/phải theo vị trí nhân vật, hơn 30 hiệu ứng có biến thể, tiếng nền văn phòng theo giờ, giọng ú ớ theo nguyên âm.

## v0.17: đối thoại và cảnh đặc biệt
- Lời giao việc, phản hồi của nhân viên và lời chốt của sếp phát lần lượt, không còn mất lượt khi nhiều câu được gọi cùng lúc.
- Thêm phòng họp kiểm điểm và khu chăm sóc động vật, tự chuyển theo nhiệm vụ: hổ, trăn, báo, voi, lợn và mèo. Mở `Cảnh đặc biệt` để chọn ngay các nhiệm vụ này.
- Mỗi cảnh đặc biệt có kịch bản đối đáp riêng, gồm phần giao việc và phần kết, để tạo thành một tiểu phẩm hài ngắn.

## v0.18: động vật, cảnh riêng, hội thoại có trí nhớ
- animals.js: hổ, báo, mèo, lợn, voi, trăn vẽ nhiều lớp; đầu, hàm, đuôi, chân, tai, vòi, lưỡi cử động riêng; sự cố (ngáp, gầm, hắt hơi, phun nước...) bật bằng lớp inc-<tên>.
- scene_special.js: bối cảnh riêng cho từng loài và phòng họp; animalFront() là lớp phủ (song chuồng, hàng rào, kính bể).
- dialogue.js: sinh hội thoại từ nhiều "ngăn" (mở đầu, cặp đối đáp, sự cố, kết) + gọi lại chuyện cũ, nhớ câu đã dùng nên không lặp liền kề. Thêm nội dung bằng cách thêm câu vào DLG.

## v0.19: bộ máy kịch bản nhiệm vụ
- engine.js chạy các bước của từng nhiệm vụ; các file kb-*.js chứa nhiệm vụ (thêm việc mới không cần sửa code, xem HUONG_DAN_THEM_NHIEM_VU.md); pools.js là kho hội thoại dùng chung; props.js là đạo cụ; scenes_extra.js là bối cảnh cầu thang, đường phố, nhà hoang, quán cà phê.
- kiem-tra.mjs kiểm tra kịch bản trước khi đưa lên.

## v0.20
Vẽ bánh (8 kiểu, có đồng nghiệp, có twist), cho nghỉ, đơn xin nghỉ việc (20 lý do, 5 cách xử lý), chạm nhân vật, đầu/cuối ngày đều là kịch bản trong kb-tuong-tac.js. Việc sửa máy in, pha cà phê, rót trà, photo rồi xé, tìm file nằm trong kb-viec-nho.js. Mọi file kịch bản để phẳng, không thư mục con.
