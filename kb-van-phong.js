// Việc trong và quanh văn phòng. Thêm việc mới: sao chép một khối bên dưới, đổi id/tên và sửa các bước.
// Vị trí (% chiều ngang): door 5 · desk 22 · coffee 33 · printer 47 · cabinet 61 · boss 73. b = độ cao chân (% chiều dọc, mặc định 20).
export default [
{id:'ghe-massage',title:'Khiêng ghế massage của tôi từ tầng 1 lên tầng 4',item:'ghế massage',cost:{en:22,mad:12,pow:22,hours:2},break:.3,
 brief:[[['me','{boss}, ghế massage của tôi vừa tới tầng 1. Anh khiêng lên tầng 4. Thang máy {hỏng|đang bảo trì|bị tôi nghi ngờ}, đi cầu thang.']],
        [['me','Ghế massage đặt dưới tầng 1. Anh vác lên tầng 4, và nhớ: ghế này đắt hơn anh.']]],
 steps:[
  {do:'walk',to:'door'},{do:'scene',place:'stairs',at:10,b:17},
  {do:'prop',add:{id:'ghe',name:'chair',x:22,b:17,h:24}},
  {do:'say',pool:[
   [['boss','Đây rồi... ghế massage. Nhìn nó thôi em đã thấy lưng đau trước ạ.','shock'],['me','Lưng anh đau là chuyện của anh. Ghế mà xước là chuyện của tôi.']],
   [['boss','Nó... nó to hơn em tưởng ạ. Nó có cần hai người không ạ?'],['me','Cần. Nhưng ngân sách chỉ có một anh.']],
   [['boss','Sếp ơi, em hỏi: cầu thang này có bao nhiêu bậc ạ?'],['me','Không đếm. Cứ đi lên, bậc nào cũng giống nhau.']]]},
  {do:'prop',remove:'ghe'},{do:'sfx',name:'grunt'},{do:'carry',item:'chair',heavy:true},
  {do:'say',pool:'heavy_start'},
  {do:'walk',to:34,b:25},{do:'walk',to:52,b:34},
  {do:'rest',ms:1800},{do:'say',pool:'heavy_rest'},
  {do:'random',branches:[
   [{do:'sfx',name:'thud'},{do:'fx',shake:true},{do:'emote',name:'shock',ms:1300},{do:'say',lines:[['boss','Á! Ghế trượt! Em giữ được... em giữ được... hự!','shock'],['me','Giữ chặt vào! Ghế này còn đang trả góp!']]}],
   [{do:'sfx',name:'sigh'},{do:'say',lines:[['boss','Sếp ơi, hình như em nghe tiếng cái ghế... thở dài ạ.','tired'],['me','Đó là tiếng nệm. Anh đừng tưởng tượng.']]}],
   [{do:'say',lines:[['boss','Em vừa nhớ ra: tầng 4 có thang máy hoạt động ạ.','shock'],['me','Có. Nhưng thang máy không biết đi bộ, anh biết. Đi tiếp.']]}]]},
  {do:'walk',to:70,b:44},{do:'walk',to:84,b:52},
  {do:'say',pool:'heavy_arrive'},{do:'checkbreak'},
  {do:'scene',place:'office',at:6,b:20},{do:'walk',to:'boss'},
  {do:'carry',item:null,heavy:false},
  {do:'if',cond:{wasBroke:false},then:[{do:'prop',add:{id:'ghe',name:'chair',x:66,b:20,h:24}}]},
  {do:'if',cond:{wasBroke:true},then:[{do:'say',lines:[['me','Ghế bị móp?! Anh làm gì với nó vậy?','angry'],['boss','Dạ... nó trượt trên cầu thang ạ...','cry'],['me','Vậy trừ lương, và đền cái ghế. Tôi sẽ nghĩ giá sau.']]}],
   else:[{do:'say',pool:[
    [['me','Để tôi ngồi thử... Ừm... cứng quá. Mang xuống tầng 1 lại.'],['boss','Dạ?! Xuống... tầng 1 ạ?','shock'],['me','He hé hé hé! Đùa thôi, để ở góc kia.','smile','laugh'],['boss','(thở dài) Dạ...','tired']],
    [['me','Ghế màu nâu. Hôm qua tôi nói màu đỏ mà.'],['boss','Em... em mang xuống đổi ạ?','cry'],['me','Thôi, hôm nay tôi thích nâu. Để đó. He hé.','smile','laugh']],
    [['me','(ngồi xuống, bật máy) Ôi... sướng quá... zzz...','smile'],['boss','Dạ... sếp ơi? Em có thể đi chưa ạ?'],['me','Zzz... đi đâu... xoa lưng cho tôi nữa...','smile','laugh']]]}]},
  {do:'walk',to:'desk',slow:true}]},

{id:'binh-nuoc',title:'Khiêng bình nước 20 lít lên tầng 5',replaces:['Khiêng bình nước 20 lít lên tầng 5 (không thang máy)'],item:'bình nước',cost:{en:20,mad:12,pow:20,hours:2},break:.3,
 brief:[[['me','{boss}, bình nước hết rồi. Bình mới ở tầng 1, anh vác lên tầng 5. Đừng làm đổ, nước tính tiền.']]],
 steps:[
  {do:'walk',to:'door'},{do:'scene',place:'stairs',at:10,b:17},
  {do:'prop',add:{id:'binh',name:'jug',x:22,b:17,h:20}},
  {do:'say',lines:[['boss','Hai mươi lít... tức là hai mươi ký... tức là gần hết một nhân viên ạ.','shock'],['me','Anh còn dư nhiều. Nhấc.']]},
  {do:'prop',remove:'binh'},{do:'sfx',name:'grunt'},{do:'carry',item:'jug',heavy:true},
  {do:'walk',to:36,b:26},{do:'rest',ms:1500},{do:'say',pool:'heavy_rest'},
  {do:'random',branches:[
   [{do:'sfx',name:'splash'},{do:'fx',emit:{kind:'water',x:'emp',n:14}},{do:'say',lines:[['boss','Á! Nước bắn ra ạ! Em ướt hết rồi!','shock'],['me','Ướt thì lau. Còn lại bao nhiêu lít?'],['boss','Dạ... mười chín ạ.','tired']]}],
   [{do:'say',lines:[['boss','Sếp ơi, bình nước nhìn em như đang nhìn cả đời em ạ.','tired'],['me','Nó đang đo anh có đủ sức không. Đừng làm nó thất vọng.']]}]]},
  {do:'walk',to:62,b:40},{do:'walk',to:84,b:52},
  {do:'say',pool:'heavy_arrive'},{do:'checkbreak'},
  {do:'scene',place:'office',at:6,b:20},{do:'walk',to:'cabinet'},
  {do:'carry',item:null,heavy:false},{do:'sfx',name:'drawer'},
  {do:'say',pool:[
   [['me','Cảm ơn. À, hóa ra nhà cung cấp gửi nhầm, đây là nước tinh khiết, tôi cần nước khoáng.'],['boss','Dạ?! Nước khoáng ạ?','shock'],['me','He hé, đùa thôi. Lắp đi.','smile','laugh']],
   [['me','Bình này có nhãn "nhẹ tay, dễ vỡ". Anh có đọc nhãn không?'],['boss','Dạ... em không có thì giờ đọc ạ.','tired'],['me','Lần sau đọc nhãn trước khi vác. Cảm ơn.']]]},
  {do:'walk',to:'desk',slow:true}]},

{id:'bong-den',title:'Thay bóng đèn trên đầu tôi',item:'bóng đèn',cost:{en:14,mad:12,pow:16,hours:1},break:.15,
 brief:[[['me','{boss}, bóng đèn trên đầu tôi {chập chờn|sắp cháy|hơi tối}. Anh thay giúp.']],
        [['me','Đèn trên bàn tôi nháy từ sáng. Anh lấy thang, thay bóng.']]],
 steps:[
  {do:'walk',to:'cabinet'},{do:'act',station:'cabinet',ms:1800,sfx:'drawer'},{do:'carry',item:'box'},
  {do:'prop',add:{id:'den',name:'pendant',x:50,b:72,h:27}},
  {do:'prop',add:{id:'thang',name:'ladder',x:50,b:20,h:34}},{do:'sfx',name:'ladder'},
  {do:'walk',to:44},{do:'carry',item:null},
  {do:'say',pool:[
   [['boss','Sếp ơi, sếp giữ giúp em cái thang được không ạ?'],['me','Tôi đang bận. Thang chắc lắm, anh đừng lo.'],['boss','Dạ... chắc là chắc nhưng nó đang lắc ạ.','shock']],
   [['boss','Thưa sếp, em thay xong thì sếp ký giấy bảo hiểm cho em ạ?'],['me','Bảo hiểm là cái gì? Anh leo đi.']],
   [['boss','Thang này hơi cao, em chóng mặt ạ.','tired'],['me','Đừng nhìn xuống. Nhìn lên bóng đèn.']]]},
  {do:'prop',cls:{id:'thang',add:'wobble'}},{do:'walk',to:50,b:40,slow:true},{do:'carry',item:'bulb'},
  {do:'say',pool:[
   [['boss','Em tới nơi rồi ạ... nhìn từ đây thấy cả bụi trên đèn.','tired'],['me','Bụi là của anh. Anh lau sau.']],
   [['boss','Sếp ơi, em nhìn thấy văn phòng nhỏ xíu ạ.'],['me','Nó nhỏ vì ngân sách. Vặn bóng đi.']]]},
  {do:'act',ms:1500,sfx:'bulb'},{do:'prop',add:{id:'den',name:'pendant_new',x:50,b:72,h:27}},{do:'fx',flash:true},{do:'carry',item:null},
  {do:'emote',name:'smile',ms:1400},
  {do:'walk',to:50,b:20},{do:'prop',cls:{id:'thang',remove:'wobble'}},
  {do:'say',pool:[
   [['me','À... xin lỗi anh, tôi nhớ nhầm. Bóng này hôm qua có người sửa rồi.'],['boss','Dạ?! Hôm... qua... có người sửa rồi ạ?','shock'],['me','He hé hé hé! Thôi không sao, anh leo cũng... tốt cho sức khỏe.','smile','laugh']],
   [['me','Hóa ra bóng không hỏng, tôi gạt nhầm công tắc. He hé.','smile','laugh'],['boss','Dạ... vậy là em leo thang vì công tắc ạ?','tired'],['me','Đúng. Công tắc của tôi, thang của anh.']],
   [['me','Tôi không cần thay đèn đâu. Tôi chỉ muốn xem anh leo thang thế nào.','smile','laugh'],['boss','Dạ... em leo có đẹp không ạ?','cry'],['me','Không. Nhưng buồn cười lắm. He hé hé.']],
   [['me','Cảm ơn nhé. Mà hồi nãy là tôi {thử|đùa} anh, bóng này hôm qua có người thay rồi. He hé.','smile','laugh'],['boss','Em hiểu rồi ạ... em có thể xuống đất ngồi một lát không ạ?','tired']]]},
  {do:'random',branches:[[],[],[{do:'say',lines:[['me','À mà cái bóng bên kia cũng hơi tối. Anh kê thang sang đó luôn.'],['boss','Dạ... em xin chết ạ.','cry']]}]]},
  {do:'prop',remove:'thang'},{do:'walk',to:'desk'}]},

{id:'do-ca-phe-tai-lieu',title:'In tài liệu đưa tôi (và né cốc cà phê)',item:'tài liệu',cost:{en:14,mad:14,pow:16,hours:1},break:.1,
 brief:[[['me','{boss}, in cho tôi bản báo cáo, in đẹp, không lỗi, không nhàu.']],[['me','Tài liệu quý này, in ngay. Tôi cần nó tinh tươm.']]],
 steps:[
  {do:'walk',to:'printer'},{do:'act',station:'printer',ms:2400,sfx:'print'},{do:'carry',item:'paper'},
  {do:'walk',to:'boss'},
  {do:'prop',add:{id:'cup',name:'cup',x:86,b:44,h:8}},
  {do:'say',lines:[['boss','Thưa sếp, tài liệu đây ạ. Em kiểm tra ba lần rồi ạ.'],['me','Để tôi xem... (nhấc cốc cà phê lên)']]},
  {do:'carry',item:null},
  {do:'sfx',name:'splash'},{do:'prop',add:{id:'vet',name:'spill',x:82,b:40,h:8}},{do:'prop',cls:{id:'vet',add:'grow'}},
  {do:'emote',who:'boss',name:'shock',ms:1500},
  {do:'say',pool:[
   [['me','Ối! Cà phê đổ lên tài liệu rồi. Anh đi in lại cho tôi.'],['boss','Dạ?! Sếp đổ ạ?','shock'],['me','Hê hê hê... tay tôi trơn quá. Đi đi.','smile','laugh']],
   [['me','Ôi dào, cái cốc tự nghiêng. Anh in lại.'],['boss','Cái cốc... tự nghiêng ạ?','tired'],['me','Ừ. Cốc có tự do. Đi in lại. He hé.','smile','laugh']],
   [['me','Ái chà, ướt hết. Anh in lại, lần này in luôn bản dự phòng.'],['boss','Dạ... em in luôn mười bản ạ?','cry'],['me','Hê hê hê, tốt! Anh học nhanh.','smile','laugh']]]},
  {do:'prop',remove:'vet'},{do:'prop',remove:'cup'},
  {do:'walk',to:'printer'},{do:'act',station:'printer',ms:1800,sfx:'print'},{do:'carry',item:'paper'},{do:'walk',to:'boss'},{do:'carry',item:null},
  {do:'random',branches:[
   [{do:'say',lines:[['me','À, tờ này thiếu chữ ký của tôi. Thôi, in lại. He hé.','smile','laugh'],['boss','(nắm chặt tay) Dạ...','angry']]}],
   [{do:'say',lines:[['me','Cũng ổn. Mà thật ra tờ cũ vẫn dùng được, tôi lau là xong. He hé.','smile','laugh'],['boss','Dạ?! Vậy sao em phải in lại ạ?','cry']]}],
   [{do:'say',lines:[['me','Tốt. Để đó. Hôm nay anh làm việc đàng hoàng.'],['boss','Dạ... em cảm ơn... (nghi ngờ)','tired']]}]]},
  {do:'walk',to:'desk'}]}
];
