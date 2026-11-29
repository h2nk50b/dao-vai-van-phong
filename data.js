// Dữ liệu game: tuỳ chọn ngoại hình, nhiệm vụ, lời thoại. Thêm nội dung mới ở đây.
export const OPT={
 body:[['Gầy',0],['Vừa',1],['Béo',2]],
 h:[['Thấp',0],['Vừa',1],['Cao',2]],
 hs:[['Tóc ngắn',0],['Hói',1],['Tóc dài',2],['Tóc xoăn',3],['Đuôi ngựa',4],['Rẽ ngôi',5]],
 hair:[['Đen','#222'],['Bạc','#cfd3d8'],['Nâu','#6b4226'],['Đỏ','#b3382c'],['Vàng','#d9a93a']],
 gl:[['Không kính',0],['Đeo kính',1]],
 shirt:[['Trắng','#f4f4f0'],['Xanh','#3b73c4'],['Hồng','#e58aa9'],['Đen','#26272b'],['Đỏ','#c9302c'],['Vàng','#e8b93a']],
 tie:[['Không',0],['Cà vạt',1]],
 skin:[['Sáng','#f9d5b4'],['Vừa','#f1c9a0'],['Ngăm','#c98f63'],['Nâu','#8d5a3b']],
 beard:[['Không râu',0],['Râu quai nón',1],['Ria mép',2]],
 acc:[['Không',0],['Khẩu trang',1],['Mũ lưỡi trai',2]],
 top:[['Sơ mi',0],['Áo thun',1],['Vest',2]]
};
export const LAB={body:'Dáng người',h:'Chiều cao',hs:'Kiểu tóc',hair:'Màu tóc',gl:'Kính',shirt:'Màu áo',tie:'Cà vạt',skin:'Màu da',beard:'Râu',acc:'Phụ kiện',top:'Kiểu áo'};
export const ROLES=['Giám đốc','Tổng giám đốc','Trưởng phòng','Phó phòng','Chủ tịch'];
export const POOL=[
 ['Pha cà phê, chê nhạt, bắt pha lại','ly',12,10,.15,12],
 ['Photo 300 tờ rồi xé đi photo lại','máy photo',14,12,.2,15],
 ['Đi mua trà sữa lúc 11 giờ đêm','ly trà sữa',16,10,.15,12],
 ['Bê chậu cây ra ban công rồi bê vào','chậu cây',18,12,.3,15],
 ['Lau bàn của tôi bằng chính cà vạt của anh','cà vạt',8,15,.1,15],
 ['Sửa máy in (nó không hỏng)','máy in',15,14,.25,18],
 ['Viết báo cáo doanh thu bằng thơ lục bát','bút',12,12,.05,12],
 ['Gọi 50 khách hàng để chúc ngủ ngon','điện thoại',16,14,.15,18],
 ['Đứng quạt cho tôi suốt buổi họp','quạt',14,10,.2,12],
 ['Tìm file final_final_v9_thật_sự_final.docx','laptop',12,16,.2,15],
 ['Dắt chó của tôi đi dạo (nó đang ở Vũng Tàu)','dây dắt chó',20,16,.1,20],
 ['Rót trà đúng 70 độ, không hơn không kém','ấm trà',10,10,.25,12],
 ['Xếp lại ghế phòng họp theo thứ tự chiều cao','ghế',15,12,.3,15],
 ['Khiêng bình nước 20 lít lên tầng 5 (không thang máy)','bình nước',22,12,.3,20],
 ['Tìm cây bút tôi vừa cầm trên tay','bút',6,10,.05,10],
 ['Gọi từng người hỏi "đã nhận được email chưa"','điện thoại',12,12,.1,14],
 ['Ngồi đợi tôi họp xong để nhắc tôi đi họp','ghế',14,10,.1,12],
 ['In biên bản họp rồi đóng thành 10 quyển trang trí','máy in',14,12,.2,14],
 ['Bóc 200 quả quýt trước 10 giờ','đĩa quýt',16,12,.05,14],
 ['Đi mua đúng loại bút bi tôi quên tên','bút',14,14,.1,16],
 ['Sắp xếp tủ hồ sơ theo màu của cảm xúc','tủ hồ sơ',18,14,.25,18],
 ['Tập dợt bài phát biểu nhận giải (không có giải)','micro',10,10,.1,12],
 ['Đứng gác cửa để không ai làm phiền "buổi suy nghĩ"','ghế',12,10,.05,12],
 ['Tưới cây giả ngày 3 lần','bình tưới',8,10,.1,10],
 ['Mở cửa, đóng cửa, mở cửa cho tôi có cảm giác được đón','cửa kính',10,12,.2,14],
 ['Tìm WiFi mạnh hơn ở góc nhà vệ sinh','router',16,12,.2,15],
 ['Khiêng ghế massage của tôi từ tầng 1 lên tầng 4','ghế massage',22,12,.35,22],
 ['Học thuộc tên 80 nhân viên rồi quên hết','sổ tay',10,12,.05,12],
 ['Pha 3 ly trà đá: nhiều đá, ít đá, không đá','ly',12,10,.2,12],
 ['Đọc to lời khen của khách hàng cho tôi nghe mỗi sáng','file khen',8,8,.02,10],
 ['Triệu tập phòng họp để kiểm điểm vì một lỗi đánh máy','biên bản',14,15,.2,18,'meeting','review'],
 ['Chuẩn bị khẩu phần cho hổ cùng người chăm sóc','xô thức ăn',18,14,.25,20,'animal','tiger'],
 ['Chuẩn bị khẩu phần cho trăn theo hướng dẫn an toàn','hộp thức ăn',16,13,.2,18,'animal','python'],
 ['Dắt báo đi dạo cùng quản thú','dây dắt',20,16,.3,22,'animal','leopard'],
 ['Hỗ trợ bác sĩ thú y cắt móng cho voi','bộ cắt móng',20,15,.25,22,'animal','elephant'],
 ['Làm spa bùn cho lợn','bàn chải',12,10,.15,14,'animal','pig'],
 ['Cắt tỉa lông cho mèo','kéo tỉa lông',12,12,.15,14,'animal','cat']
];
export const OKS=['Dạ... vâng ạ.','Em làm ngay, thưa sếp.','(thở dài thườn thượt) Vâng...','Dạ, đang làm... đang làm...','Hôm qua em cũng làm cái này mà...'];
export const MAD=['Chỗ này đáng lương hơn chứ nhỉ...','Em là nhân viên chứ không phải con quay ạ!','Hồi em làm sếp em đâu có thế này!','Sếp có biết tay em sắp rụng không?','Thế này là bóc lột sức lao động!'];
export const FOLLOWUPS=['Làm xong thì báo lại tôi.','Không được sai một bước nào đấy.','Tôi đang chờ kết quả của anh.'];
export const LEAVE=['Tôi đau lưng, đau tay, và đau cả lòng.','Tôi muốn đi trồng rau.','Tôi cần thời gian để tìm lại chính mình.','Công ty này sai khiến tôi hơn cả mẹ tôi.'];

export const SPECIAL_DIALOGS={
 review:{
  brief:[
   ['me','Mời anh vào phòng họp. Hôm nay kiểm điểm vì anh gõ "kính gửi quý khách" thành "kính gửi quý khét".'],
   ['boss','Dạ, em đã chuẩn bị bản kiểm điểm dài bốn trang, có mục lục và phụ lục ạ.'],
   ['me','Đọc trang đầu đi. Nhớ đọc bằng giọng thật có trách nhiệm.'],
   ['boss','Em xin nhận lỗi vì đã để bàn phím hiểu lầm lòng nhiệt huyết của em.'],
   ['me','Được. Đọc xong hát một bài về tinh thần đúng deadline.'],
   ['boss','Dạ... em chỉ thuộc bài Chúc mừng sinh nhật thôi ạ.']
  ],
  finish:[
   ['boss','Em đã hát xong và chống đẩy mười cái. Cái thứ sáu là do em tưởng tượng.'],
   ['me','Tốt. Giờ khóc hu hu đúng ba giây để cuộc họp có cảm xúc.'],
   ['boss','Hu hu... Dạ, từ mai em sẽ kiểm tra chính tả bằng cả hai mắt ạ.']
  ]
 },
 tiger:{
  brief:[
   ['me','Khẩu phần của hổ phải đúng giờ. Nhớ đứng sau vạch vàng.'],
   ['boss','Dạ, em không định tranh miếng với hổ đâu sếp.'],
   ['me','Nếu nó nhìn anh, cứ mỉm cười lịch sự.'],
   ['boss','Dạ. Nhưng em xin phép chỉ mỉm cười bằng tinh thần thôi ạ.']
  ],
  finish:[
   ['boss','Hổ ăn xong rồi ạ. Nó hắt hơi một cái làm em tưởng mình được thăng chức.'],
   ['me','Tốt. Hổ chấm anh bốn sao, trừ một sao vì không biết gầm.'],
   ['boss','Dạ, lần sau em sẽ luyện gầm ở nhà tắm ạ.']
  ]
 },
 python:{
  brief:[
   ['me','Chuẩn bị khẩu phần cho trăn theo hướng dẫn. Không được gọi nó là dây điện.'],
   ['boss','Dạ, nhưng nó nhìn em như đang cân nhắc quấn em lại ạ.'],
   ['me','Anh cứ chào nó. Lịch sự là kỹ năng mềm.'],
   ['boss','Dạ chào anh Trăn. Em chỉ giao đồ ăn, không giao bản thân em ạ.']
  ],
  finish:[
   ['boss','Trăn ăn xong nằm im rồi ạ. Em không biết nó hài lòng hay đang lên kế hoạch.'],
   ['me','Cứ ghi vào báo cáo: khách hàng không phản hồi, xem như đồng ý.'],
   ['boss','Dạ, đúng là khách hàng im lặng nhất em từng gặp ạ.']
  ]
 },
 leopard:{
  brief:[
   ['me','Dắt báo đi dạo cùng quản thú. Bước đều và đừng chạy trước nó.'],
   ['boss','Dạ, nếu nó chạy trước thì em có được xin đi taxi về không ạ?'],
   ['me','Không. Anh phải động viên nó vận động đủ mười nghìn bước.'],
   ['boss','Dạ, nó mới nhìn em một cái mà đồng hồ em tự báo hoàn thành mục tiêu rồi ạ.']
  ],
  finish:[
   ['boss','Báo đi dạo rất vui ạ. Còn em đã hiểu thế nào là cardio bằng linh hồn.'],
   ['me','Tốt. Báo khỏe thì KPI quý này cũng phải khỏe.'],
   ['boss','Dạ, em xin đề nghị KPI chạy chậm hơn báo một chút ạ.']
  ]
 },
 elephant:{
  brief:[
   ['me','Hỗ trợ bác sĩ thú y cắt móng cho voi. Nhớ nói lời khen trước khi làm.'],
   ['boss','Dạ, móng voi to hơn điện thoại em. Em khen nó bền bỉ được không ạ?'],
   ['me','Được. Và hỏi xem nó thích dáng móng vuông hay bo tròn.'],
   ['boss','Dạ, em sẽ tư vấn như salon cao cấp, chỉ khác là khách nặng vài tấn ạ.']
  ],
  finish:[
   ['boss','Xong rồi ạ. Voi vẫy tai như khách vừa xem hóa đơn.'],
   ['me','Tốt. Nhớ xin đánh giá năm sao.'],
   ['boss','Dạ, em xin rồi. Nó trả lời bằng một tiếng vòi rất dài ạ.']
  ]
 },
 pig:{
  brief:[
   ['me','Hôm nay lợn được spa bùn. Anh pha bùn cho mịn, không vón cục.'],
   ['boss','Dạ, sếp ơi, nó đang nằm sẵn rồi. Hình như khách quen dịch vụ này lắm ạ.'],
   ['me','Đắp mặt nạ xong nhớ hỏi nó có muốn nghe nhạc thư giãn không.'],
   ['boss','Dạ, em mở nhạc rồi. Nó ngủ trước cả đoạn quảng cáo ạ.']
  ],
  finish:[
   ['boss','Spa xong lợn bóng mượt hơn cả tóc em ạ.'],
   ['me','Tốt. Anh học tinh thần chăm sóc bản thân của nó đi.'],
   ['boss','Dạ, nhưng em xin nghỉ trưa giống nó được không ạ?']
  ]
 },
 cat:{
  brief:[
   ['me','Cắt tỉa lông cho mèo. Mục tiêu là gọn gàng, không biến nó thành cây chổi.'],
   ['boss','Dạ, nó đã nhìn em bằng ánh mắt của một khách hàng rất khó tính rồi ạ.'],
   ['me','Anh cứ khen nó đẹp trước. Với mèo, đó là quy trình bắt buộc.'],
   ['boss','Dạ, thưa bé, bé là trưởng phòng đẹp nhất công ty ạ.']
  ],
  finish:[
   ['boss','Xong rồi ạ. Nó bỏ đi không nói gì, nhưng cái đuôi vểnh lên chắc là hài lòng.'],
   ['me','Tốt. Mèo duyệt thì anh được về bàn làm việc.'],
   ['boss','Dạ, em cảm ơn trưởng phòng Mèo đã không cào KPI của em ạ.']
  ]
 }
};

// Lịch tuần: mỗi thứ có một "hiệu ứng ngày" (em: sức tốn thêm, md: bực thêm, pm: nhân quyền lực)
export const DAYS=[
 {name:'Thứ Hai',note:'Thứ Hai u ám: nhân viên bực thêm 4 mỗi việc.',md:4},
 {name:'Thứ Ba',note:'Thứ Ba bình thường. Không có gì đặc biệt (đáng sợ).'},
 {name:'Thứ Tư',note:'Giữa tuần mệt mỏi: mỗi việc tốn thêm 3 sức.',em:3},
 {name:'Thứ Năm',note:'Chạy deadline: quyền lực +30% mỗi việc.',pm:1.3},
 {name:'Thứ Sáu',note:'Sắp nghỉ cuối tuần: nhân viên bớt bực 2 mỗi việc.',md:-2}
];
// Sự kiện theo giờ: khi đồng hồ chạm mốc h thì xảy ra (e: sức, m: bực, p: quyền lực)
export const SCHEDULE=[
 [{h:9,t:'Họp giao ban: bạn bảo sếp cũ đứng ghi biên bản và rót trà cho cả phòng.',say:'Dạ... em ghi kịp rồi ạ.',e:-8,m:6,p:10},{h:13,t:'Sau bữa trưa, bạn giao thêm "việc nhỏ" lúc ai cũng buồn ngủ.',say:'Em cũng buồn ngủ mà sếp...',e:-5,m:5,p:8}],
 [{h:10,t:'Khách đến thăm: sếp cũ phải cười tươi bưng nước, bạn đứng nhận công.',say:'Dạ, mời quý khách... (nghiến răng)',e:-6,m:8,p:15},{h:15,t:'Bạn đổi chỗ ngồi của sếp cũ sang cạnh máy hủy giấy ồn ào.',say:'Tai em ù rồi sếp ơi...',e:-4,m:6,p:10}],
 [{h:9,t:'Bạn đặt mục tiêu mới "cao hơn mục tiêu cũ nhưng nguồn lực như cũ".',say:'Mục tiêu này... có thật không ạ?',e:-6,m:7,p:12},{h:14,t:'Máy lạnh hỏng, bạn bảo sếp cũ đứng quạt cho cả phòng.',say:'Em là nhân viên chứ không phải quạt máy...',e:-10,m:8,p:10}],
 [{h:11,t:'Chạy deadline: bạn nhắn "gấp" vào nhóm chat 14 lần trong 1 giờ.',say:'Em thấy rồi ạ! Em thấy cả 14 tin rồi ạ!',e:-8,m:9,p:20},{h:16,t:'Hết giờ làm, bạn bảo "xong việc này rồi về".',say:'Việc này... hết bao giờ ạ?',e:-6,m:8,p:12}],
 [{h:12,t:'Sinh nhật phòng: bạn bảo sếp cũ đi mua bánh kem và tự ứng tiền.',say:'Dạ... để em ứng trước...',e:-5,m:5,p:10},{h:16,t:'Thứ Sáu: cả phòng về sớm, riêng sếp cũ ở lại "dọn dẹp".',say:'Mọi người về cả rồi sao...',e:-8,m:10,p:15}]
];
export const BYE=['Em xin phép về... em còn bài tập sếp giao hôm qua.','Em về nhé. Mai em lại đến đúng giờ, như một con robot.','Sếp ơi, em về được chưa? Em mượn xe đạp của bác bảo vệ.','(lê bước ra cửa) Mai... mai nữa... mai mai nữa...'];
