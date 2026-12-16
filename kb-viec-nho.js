// Việc nhỏ trong văn phòng, viết lại có diễn tiến và hội thoại qua lại. "replaces" = thay thế việc cũ trong data.js có cùng tên.
export default [
{id:'sua-may-in',title:'Sửa máy in (nó không hỏng)',item:'máy in',cost:{en:15,mad:14,pow:18,hours:1},break:.2,
 brief:[[['me','{boss}, máy in dạo này {chạy chậm|kêu lạ|nhìn tôi không thuận mắt}. Anh sửa giúp tôi.']],[['me','Máy in hình như có vấn đề. Anh xem đi, sửa cho tử tế.']]],
 steps:[
  {do:'walk',to:'printer'},
  {do:'say',pool:[[['boss','Dạ em xem ạ. Sếp cho em hỏi: máy hỏng ở chỗ nào ạ?'],['me','Chỗ nào hỏng thì anh tự tìm.']],[['boss','Máy báo lỗi gì ạ?'],['me','Không báo gì. Càng đáng ngờ.']]]},
  {do:'prop',add:{id:'dc',name:'tools',x:42,b:20,h:7}},{do:'sfx',name:'drawer'},
  {do:'act',station:'printer',ms:2200,sfx:'knock'},{do:'fx',emit:{kind:'paper',n:12}},{do:'emote',name:'shock',ms:1200},
  {do:'say',pool:[
   [['narr','Nhân viên tháo nắp máy in. Bụi bay mù mịt, một cái ốc lăn xuống gầm bàn.'],['boss','Cái ốc này... không phải cái ốc này... a, đây rồi!','tired']],
   [['narr','Nhân viên chui nửa người vào máy in, tay lần tìm trong bóng tối.'],['boss','Con chuột nào... à không, dây điện... á!','shock']],
   [['narr','Nhân viên ngậm cái đèn pin trong miệng, hai tay vặn từng con ốc nhỏ xíu.'],['boss','(ú ớ) Sếp ơi... em... vặn... hết rồi...','tired']]]},
  {do:'random',branches:[[{do:'sfx',name:'thud'},{do:'fx',shake:true},{do:'say',lines:[['boss','Á! Con ốc bắn vào mặt em!','shock']]}],[{do:'sfx',name:'sigh'},{do:'wait',ms:600}],[{do:'say',lines:[['boss','Sao nó có cái dây này nhỉ... à, dây của quạt ạ.','tired']]}]]},
  {do:'act',station:'printer',ms:1800,sfx:'print'},{do:'emote',name:'smile',ms:1500},{do:'sfx',name:'bulb'},
  {do:'say',lines:[['boss','(thì thầm) Ơ... máy chạy bình thường mà... in thử một tờ vẫn đẹp...','shock']]},
  {do:'carry',item:'box'},{do:'walk',to:'boss'},{do:'carry',item:null},{do:'prop',remove:'dc'},
  {do:'say',lines:[['boss','Sếp ơi, em sửa xong rồi ạ. Mà... máy có hỏng gì đâu sếp?','shock']]},
  {do:'say',pool:[
   [['me','Thì nó lâu rồi, cũng cần phải ngó ngàng nó một tí. Hí hí.','smile','laugh'],['boss','Ngó ngàng... ạ?','shock'],['me','Máy cũng như người, lâu lâu cần được quan tâm. Cảm ơn nhé.','smile','laugh']],
   [['me','Tôi nghĩ nó hỏng. Hóa ra nó chỉ buồn. Anh sửa nó, nó vui. Hí hí hí.','smile','laugh'],['boss','Máy... buồn ạ?','tired']],
   [['me','Không hỏng à? Tôi cứ tưởng. Dù sao anh cũng vệ sinh miễn phí cho nó rồi. Hí hí.','smile','laugh'],['boss','(nhìn đôi bàn tay đen thui) Dạ...','cry']]]},
  {do:'walk',to:'desk'}]},

{id:'pha-ca-phe',title:'Pha cà phê, chê nhạt, bắt pha lại',item:'ly cà phê',cost:{en:12,mad:10,pow:12,hours:1},break:.15,
 brief:[[['me','{boss}, pha cho tôi ly cà phê. {Đậm|Nóng|Đúng ý tôi}, nhớ nhé.']],[['me','Cà phê đi. Tôi muốn thấy ly cà phê của anh hôm nay có tiến bộ.']]],
 steps:[
  {do:'walk',to:'coffee'},{do:'act',station:'coffee',ms:2600,sfx:'coffee'},{do:'carry',item:'cup'},{do:'walk',to:'boss'},
  {do:'say',pool:[[['boss','Cà phê của sếp đây ạ, nóng và đậm ạ.']],[['boss','Thưa sếp, cà phê ạ. Em pha đúng công thức ạ.']]]},
  {do:'say',lines:[['me','Nhạt. Pha lại.']]},
  {do:'say',pool:[
   [['boss','Dạ... vì sao cần pha lại ạ?','shock'],['me','Vì tôi thấy nó nhạt.'],['boss','Sếp đã uống đâu mà chê nhạt ạ?','shock'],['me','Tôi nhìn màu đoán nó nhạt. He he.','smile','laugh']],
   [['boss','Sếp ơi, sếp chưa nếm mà ạ?','shock'],['me','Tôi ngửi mùi là biết. Mùi này nhạt. He he.','smile','laugh']],
   [['boss','Dạ... em xin hỏi vì sao nhạt ạ?'],['me','Tôi nhìn bọt. Bọt nhạt thì cà phê nhạt. He he.','smile','laugh']],
   [['boss','Sếp chưa uống mà sao biết ạ?','shock'],['me','Tôi nghe tiếng muỗng khuấy. Muỗng khuấy mà nhẹ là nhạt. He he.','smile','laugh']]]},
  {do:'carry',item:null},{do:'walk',to:'coffee'},{do:'act',station:'coffee',ms:2200,sfx:'coffee'},{do:'carry',item:'cup'},{do:'walk',to:'boss'},
  {do:'say',pool:[[['boss','Lần này em cho thêm hai thìa cà phê ạ.'],['me','Hmm... để tôi xem.']],[['boss','Em pha đậm hơn rồi ạ. Sếp xem giúp em ạ.'],['me','Đưa đây.']]]},
  {do:'random',branches:[
   [{do:'say',lines:[['me','(nhấp một ngụm) Ngon! Sao anh không pha thế từ đầu?','smile'],['boss','Em pha y như lần trước ạ!','shock'],['me','Vậy là lần trước ngon mà tôi chưa uống. Hí hí.','smile','laugh']]}],
   [{do:'say',lines:[['me','(nhấp một ngụm) Đậm quá. Pha lại, nhạt hơn.'],['boss','Dạ?! Vừa rồi sếp chê nhạt ạ!','shock'],['me','Giờ tôi đổi ý. Đổi ý là quyền của sếp.','smile']]},
    {do:'carry',item:null},{do:'walk',to:'coffee'},{do:'act',station:'coffee',ms:1800,sfx:'coffee'},{do:'carry',item:'cup'},{do:'walk',to:'boss'},
    {do:'say',lines:[['me','Ừm... được. Lần này ngon. Đừng nói ai là tôi khen.','smile'],['boss','(thở dài, hơi mừng) Dạ...','tired']]}],
   [{do:'say',lines:[['me','Thôi, tôi đổi ý, tôi uống nước lọc. Anh uống cà phê đi.'],['boss','Em uống ạ?','shock'],['me','Ừ. Nó nguội rồi. Hí hí hí.','smile','laugh']]}]]},
  {do:'carry',item:null},{do:'walk',to:'desk'}]},

{id:'tra-70-do',title:'Rót trà đúng 70 độ, không hơn không kém',item:'ấm trà',cost:{en:10,mad:10,pow:12,hours:1},break:.25,
 brief:[[['me','{boss}, pha cho tôi ấm trà đúng bảy mươi độ. Không hơn một độ, không kém một độ.']]],
 steps:[
  {do:'walk',to:'coffee'},{do:'act',station:'coffee',ms:2200,sfx:'coffee'},{do:'carry',item:'cup'},
  {do:'say',lines:[['boss','Dạ... em không có nhiệt kế... em đoán là bảy mươi ạ.','tired']]},
  {do:'walk',to:'boss'},{do:'say',lines:[['boss','Trà của sếp ạ. Bảy mươi độ... theo cảm giác của em ạ.']]},
  {do:'say',pool:[
   [['me','(nhúng ngón tay) Ừm... sáu mươi chín độ. Thiếu một độ.'],['boss','Sếp đo bằng gì ạ?','shock'],['me','Bằng ngón tay. Ngón tay tôi chuẩn hơn nhiệt kế. Rót lại.','smile']],
   [['me','(đưa lên mũi) Bảy mươi hai độ. Thừa hai độ.'],['boss','Sếp ngửi mà biết nhiệt độ ạ?','shock'],['me','Mũi tôi là phòng thí nghiệm. Pha lại.','smile']]]},
  {do:'carry',item:null},{do:'walk',to:'coffee'},{do:'act',station:'coffee',ms:1800,sfx:'coffee'},{do:'carry',item:'cup'},{do:'walk',to:'boss'},
  {do:'say',pool:[
   [['me','(nhúng ngón tay) Đúng bảy mươi độ. Hoàn hảo. Nhưng tôi vừa đổi ý: tôi muốn nước đá. Hí hí.','smile','laugh'],['boss','Nước đá ạ?! Em vừa pha trà ạ!','cry']],
   [['me','Đúng bảy mươi độ. Tốt. Anh cứ để đó, đợi nguội thì tôi uống.'],['boss','Dạ... nguội thì là bao nhiêu độ ạ?','shock'],['me','Khi nào thì biết. Hí hí.','smile','laugh']]]},
  {do:'carry',item:null},{do:'walk',to:'desk'}]},

{id:'photo-xe',title:'Photo 300 tờ rồi xé đi photo lại',item:'máy photo',cost:{en:14,mad:12,pow:14,hours:1},break:.2,
 brief:[[['me','{boss}, photo cho tôi ba trăm tờ. Photo xong thì mang lại đây.']]],
 steps:[
  {do:'walk',to:'printer'},{do:'act',station:'printer',ms:2800,sfx:'print'},{do:'carry',item:'paper'},
  {do:'say',pool:[[['boss','Ba trăm tờ... đúng ba trăm ạ, em đếm hai lần rồi.']],[['boss','Em photo xong rồi ạ. Nặng như... ba trăm tờ giấy ạ.','tired']]]},
  {do:'walk',to:'boss'},{do:'say',lines:[['boss','Thưa sếp, ba trăm tờ ạ.']]},
  {do:'say',lines:[['me','Tốt. Giờ xé hết đi.']]},
  {do:'say',pool:[
   [['boss','Xé ạ?! Em vừa photo xong ạ!','shock'],['me','Tôi cần xem anh xé có đều không.'],['boss','Dạ... xé đều... ạ?','tired']],
   [['boss','Sếp ơi, vì sao phải xé ạ?','shock'],['me','Vì tôi muốn xem máy photo có hoạt động không.'],['boss','Nó hoạt động rồi ạ! Có ba trăm tờ minh chứng ạ!','shock'],['me','Minh chứng xé rồi thì không còn minh chứng. Hí hí.','smile','laugh']]]},
  {do:'sfx',name:'paper'},{do:'fx',emit:{kind:'paper',n:18}},{do:'carry',item:null},{do:'emote',name:'cry',ms:2000},
  {do:'say',pool:[
   [['me','Giờ photo lại. Lần này photo hai mặt, tiết kiệm giấy.'],['boss','Dạ... ba trăm tờ nữa ạ?','cry']],
   [['me','Photo lại. Tôi vừa nhớ ra tôi cần bản có màu xanh.'],['boss','Máy photo không có màu xanh ạ...','tired'],['me','Anh cố gắng. Hí hí.','smile','laugh']]]},
  {do:'walk',to:'desk'}]},

{id:'tim-file',title:'Tìm file final_final_v9_thật_sự_final.docx',item:'file',cost:{en:12,mad:16,pow:15,hours:1},break:.05,
 brief:[[['me','{boss}, tìm cho tôi file "final_final_v9_thật_sự_final". Tôi cần gấp.']],[['me','File báo cáo cuối cùng. Tên dài lắm, anh tự nhớ đi.']]],
 steps:[
  {do:'walk',to:'desk'},{do:'act',station:'desk',ms:2000,sfx:'type'},
  {do:'say',pool:[[['boss','Em tìm trong máy em... có final_v1, final_v2... không có "thật sự final" ạ.','tired']],[['boss','Em có ba mươi sáu file tên final... file nào mới là thật sự final ạ?','shock']]]},
  {do:'walk',to:'cabinet'},{do:'act',station:'cabinet',ms:2200,sfx:'drawer'},{do:'prop',add:{id:'ds',name:'docs',x:55,b:20,h:6}},
  {do:'say',pool:[[['boss','Trong tủ có hồ sơ giấy năm 2019... không có file ạ.','tired']],[['boss','Em lục hết ba ngăn rồi, chỉ thấy cái bánh quy hết hạn ạ.','shock']]]},
  {do:'prop',remove:'ds'},{do:'walk',to:'boss'},
  {do:'say',lines:[['boss','Sếp ơi, em tìm hết rồi mà không thấy ạ...','cry']]},
  {do:'say',pool:[
   [['me','Ồ, file đó à? Tôi để trong máy tôi từ hôm qua. Hí hí.','smile','laugh'],['boss','Trong máy sếp ạ?!','shock'],['me','Ừ. Nhưng tôi muốn xem anh tìm thế nào. Hí hí hí.','smile','laugh']],
   [['me','Ơ, mở thư mục "Tải về" xem. Nó nằm chình ình ở đó.'],['boss','Em không có quyền mở máy sếp ạ!','shock'],['me','Đúng, quên mất. Hí hí.','smile','laugh']]]},
  {do:'walk',to:'desk',slow:true}]}
];
