// Việc ngoài văn phòng: đường phố, nhà hoang, quán cà phê. Bối cảnh có sẵn: office, stairs, street (kind:'night'), abandoned, hall, cafe.
// Sếp (bạn) nói qua điện thoại khi nhân viên ở ngoài; mọi lời của 'me' vẫn được đọc như bình thường.
const LOOK={ex:{hs:4,hair:'#2a1a12',gl:0,body:0,h:1,shirt:'#c9302c',skin:'#f6d3b0',top:2,tie:0,beard:0,acc:0},old:{hs:1,hair:'#cfd3d8',gl:1,body:0,h:0,shirt:'#7a8f5a',skin:'#e0b48a',top:0,tie:0,beard:0,acc:0},shop:{hs:0,hair:'#2a2a2a',gl:0,body:2,h:1,shirt:'#9fd8f0',skin:'#e8b890',top:1,tie:0,beard:0,acc:0}};
export default [
{id:'doi-no',title:'Đi đòi nợ ông Tám giúp tôi (địa chỉ tôi ghi đây)',item:'sổ nợ',cost:{en:18,mad:16,pow:20,hours:2},break:0,
 brief:[[['me','{boss}, ông Tám nợ tôi một khoản. Số 7/13 ngõ Hồ Tre, anh đến đòi. {Lịch sự|Nhẹ nhàng|Cương quyết nhưng văn minh}, đừng làm ồn.']],
        [['me','Anh đi đòi nợ ông Tám. Địa chỉ ghi trong sổ, số 7/13 ngõ Hồ Tre. Tôi ghi kỹ rồi, đừng hỏi lại.']]],
 steps:[
  {do:'walk',to:'door'},{do:'scene',place:'street',kind:'dusk',at:6,b:20},{do:'carry',item:'paper'},
  {do:'say',lines:[['boss','Dạ em đi đây ạ. Em đi bộ vì xe công ty hết xăng.','tired'],['me','Tốt. Tiết kiệm. Gọi tôi khi tới nơi.']]},
  {do:'walk',to:30},{do:'prop',add:{id:'s1',name:'houseno',x:34,b:36,h:9,p:{text:'7/5'}}},{do:'wait',ms:500},
  {do:'walk',to:46},{do:'prop',add:{id:'s2',name:'houseno',x:50,b:36,h:9,p:{text:'7/9'}}},
  {do:'say',pool:[
   [['boss','Sếp ơi, em thấy 7/9 rồi. 7/13 chắc ở gần đây ạ.'],['me','Ừ, đi tiếp. Nhà màu xanh, cổng sắt.']],
   [['boss','Em đang đi tìm... nhà ông Tám ở xa quá ạ.','tired'],['me','Ông Tám ở xa cả tiền lẫn nhà. Cố lên.']]]},
  {do:'walk',to:66},{do:'prop',remove:'s1'},{do:'prop',remove:'s2'},
  {do:'scene',place:'abandoned',at:8,b:20},{do:'prop',add:{id:'bat',name:'bat',x:30,b:70,h:8,cls:'fly'}},{do:'sfx',name:'wind'},
  {do:'prop',add:{id:'s3',name:'houseno',x:40,b:37,h:9,p:{text:'7/13'}}},
  {do:'emote',name:'shock',ms:2000},{do:'scare',on:true},
  {do:'say',pool:[
   [['boss','Sếp... sếp ơi... em tới số 7/13 rồi ạ. Nhà này... không có đèn... không có cửa sổ... có dơi ạ.','shock'],['me','Ông Tám tiết kiệm điện. Gõ cửa đi.']],
   [['boss','Sếp ơi... em thấy nhà này giống nhà hoang ạ.','cry'],['me','Nhà hoang là thế hệ nhà mới. Gõ cửa.']]]},
  {do:'sfx',name:'owl'},{do:'walk',to:38,slow:true},{do:'sfx',name:'wind'},
  {do:'walk',to:46,slow:true},{do:'sfx',name:'knock'},{do:'wait',ms:800},{do:'sfx',name:'knock'},
  {do:'say',lines:[['boss','Ông Tám ơi... ông Tám có nhà không ạ? (giọng run)','cry']]},
  {do:'sfx',name:'creak'},{do:'wait',ms:900},
  {do:'scene',place:'hall',at:10,b:20},{do:'dark',on:true,r:150},
  {do:'say',lines:[['boss','Cửa tự mở rồi ạ... Em xin phép không vào ạ...','cry'],['me','Vào đi. Ông Tám có thể đang ngủ.']]},
  {do:'walk',to:30,slow:true},{do:'sfx',name:'creak'},{do:'wait',ms:700},{do:'walk',to:44,slow:true},
  {do:'prop',add:{id:'mat',name:'eyes',x:62,b:34,h:6}},{do:'sfx',name:'wind'},
  {do:'say',lines:[['boss','Sếp... sếp ơi... có hai con mắt vàng... đang nhìn em ạ...','cry']]},
  {do:'sfx',name:'meow'},{do:'sfx',name:'scream'},{do:'fx',shake:true},{do:'emote',name:'shock',ms:2500},
  {do:'walk',to:6,run:true},{do:'dark',on:false},{do:'scene',place:'abandoned',at:36,b:20},
  {do:'walk',to:10,run:true},{do:'scare',on:false},
  {do:'random',branches:[
   [{do:'npc',add:{id:'n1',name:'Bác hàng xóm',x:62,b:20,look:LOOK.old,pitch:.8}},
    {do:'say',lines:[['n1','Cháu tìm ai đấy? Nhà này bỏ hoang mười năm rồi. Con mèo hoang nó ở đấy.'],['boss','Dạ... vậy ông Tám ở đâu ạ?','tired'],['n1','Ông Tám dọn đi từ lâu. Cháu đi số 7/31 ấy.']]}],
   [{do:'say',lines:[['boss','(thở hổn hển) Em... em chạy ra rồi ạ... có con gì trong đó ạ...','cry']]}]]},
  {do:'sfx',name:'phone'},
  {do:'say',pool:[
   [['me','Alo, tôi nhìn lại sổ rồi. À, tôi ghi nhầm địa chỉ. Ông Tám ở 7/31.'],['boss','Dạ?! 7/31 ạ?! Em vừa chạy khỏi nhà hoang vì 7/13 ạ!','shock'],['me','He hé hé, sai một con số thôi mà. Anh về đi, mai đi lại.','smile','laugh']],
   [['me','Tôi đã gọi ông Tám rồi, ông ấy nói hôm nay không có nhà. Anh về đi.'],['boss','Dạ... vậy là em đi bộ ra nhà hoang cho vui ạ?','tired'],['me','Cho tôi vui. He hé. Về văn phòng.','smile','laugh']]]},
  {do:'npc',remove:'n1'},{do:'scene',place:'office',at:6,b:20},{do:'carry',item:null},{do:'walk',to:'desk'}]},

{id:'hop-dong-nguoi-yeu-cu',title:'Đi ký hợp đồng với người yêu cũ vừa đá anh',item:'hợp đồng',cost:{en:16,mad:18,pow:24,hours:2},break:0,
 brief:[[['me','{boss}, đối tác chúng ta là cô Hằng. À, cô ấy là người yêu cũ vừa đá anh, đúng không? Hợp đồng hôm nay phải ký bằng được.']],
        [['me','Anh đi gặp cô Hằng ký hợp đồng. Tôi biết hai người có kỷ niệm. Kỷ niệm không quan trọng, chữ ký mới quan trọng.']]],
 steps:[
  {do:'walk',to:'door'},{do:'scene',place:'street',kind:'dusk',at:6,b:20},{do:'carry',item:'folder'},
  {do:'say',lines:[['boss','Sếp ơi, em xin đổi người đi được không ạ?','cry'],['me','Không. Anh quen mặt cô ấy là lợi thế.']]},
  {do:'walk',to:56},{do:'scene',place:'cafe',at:6,b:20},
  {do:'npc',add:{id:'n1',name:'Cô Hằng (người yêu cũ)',x:68,b:20,look:LOOK.ex,pitch:1.2}},
  {do:'prop',add:{id:'hd',name:'contract',x:58,b:35,h:9}},
  {do:'walk',to:44},{do:'emote',who:'n1',name:'shock',ms:1500},
  {do:'say',pool:[
   [['n1','{boss}? Anh còn dám xuất hiện trước mặt em sao?','angry'],['boss','Dạ... em đến vì công việc ạ. Chỉ vì công việc thôi.','tired'],['n1','Công việc? Ba tháng trước anh cũng nói "chỉ vì công việc".']],
   [['n1','Ồ. Là anh. Cà phê của anh em đã gọi, đắng như cuộc đời anh.','angry'],['boss','Dạ... em chào chị Hằng ạ.','cry'],['n1','Chị Hằng? Trước kia anh gọi là em yêu cơ mà.']],
   [['n1','Anh đến đây làm gì? Tìm ai? Tìm em à?','shock'],['boss','Dạ không ạ... à có... à không... em đến ký hợp đồng ạ.','cry']]]},
  {do:'say',lines:[['me','(qua điện thoại) Nói chuyện lịch sự. Hợp đồng phải ký được. Tôi nghe đây.']]},
  {do:'choice',prompt:'Bạn bảo nhân viên làm gì?',options:[
   {label:'Nói thật lòng, nhận lỗi chuyện cũ',fx:{con:3},steps:[
     {do:'say',lines:[['boss','Hằng, anh xin lỗi vì chuyện lần trước. Anh nói thật, anh vẫn còn nghĩ về em.','cry'],['n1','...Đừng nói chuyện ngu ngốc. Còn hợp đồng thì sao?']]},
     {do:'random',branches:[[{do:'emote',who:'n1',name:'smile',ms:1800},{do:'say',lines:[['n1','Thôi được. Đưa em bút. Nhưng em thêm một điều khoản: anh không được nhắn tin nửa đêm.','smile']]},{do:'prop',cls:{id:'hd',add:'signed'}},{do:'flag',set:'signed'},{do:'sfx',name:'stamp'}],
                      [{do:'emote',who:'n1',name:'angry',ms:1800},{do:'say',lines:[['n1','Anh nghĩ nói vậy là xong? Em sẽ ký khi anh trả lại cái áo khoác.','angry'],['boss','Dạ... áo khoác của em ạ?','shock'],['n1','Của em. Anh mượn từ năm ngoái.']]},{do:'prop',cls:{id:'hd',add:'signed'}},{do:'flag',set:'signed'},{do:'sfx',name:'stamp'}]]}]},
   {label:'Mời cà phê, đền bù (tốn 300.000đ)',fx:{bud:-300000},steps:[
     {do:'say',lines:[['boss','Anh mời em ly cà phê và bánh. Anh biết em thích bánh phô mai ạ.','smile'],['n1','Anh nhớ à? ...Em không ngờ.']]},
     {do:'emote',who:'n1',name:'smile',ms:2000},{do:'sfx',name:'coin'},
     {do:'say',lines:[['n1','Thôi, đưa bút đây. Em ký, nhưng em ăn hết cái bánh này.','smile']]},{do:'prop',cls:{id:'hd',add:'signed'}},{do:'flag',set:'signed'},{do:'sfx',name:'stamp'}]},
   {label:'Hứa giảm giá 5% cho công ty cô ấy',fx:{bud:-500000},steps:[
     {do:'say',lines:[['boss','Em xin báo: công ty bên em có thể giảm 5% nếu chị ký hôm nay ạ.'],['n1','5%? Anh định mua em bằng 5% à?','angry'],['boss','Dạ không... em định mua giá trị của công ty chị ạ.','tired']]},
     {do:'random',branches:[[{do:'say',lines:[['n1','Hừ. Đưa bút. Chữ ký này vì 5%, không phải vì anh.']]},{do:'prop',cls:{id:'hd',add:'signed'}},{do:'flag',set:'signed'},{do:'sfx',name:'stamp'}],
                      [{do:'say',lines:[['n1','Không. Nghe như anh vẫn thế: cái gì cũng đem ra mặc cả.','angry'],['boss','(cúi đầu) Dạ...','cry']]},{do:'emote',who:'n1',name:'angry',ms:2000}]]}]},
   {label:'Bảo nhân viên bật khóc cho cô ấy mủi lòng',steps:[
     {do:'say',lines:[['boss','(sụt sịt) Hằng ơi... em không ký thì anh bị trừ lương... anh nghèo lắm...','cry'],['n1','Anh đang diễn à?','shock'],['boss','Dạ... diễn một nửa ạ. Nửa còn lại là thật.','cry']]},
     {do:'random',branches:[[{do:'emote',who:'n1',name:'smile',ms:1800},{do:'say',lines:[['n1','Thôi, nhìn anh tội quá. Em ký. Nhưng đừng khóc nữa.']]},{do:'prop',cls:{id:'hd',add:'signed'}},{do:'flag',set:'signed'},{do:'sfx',name:'stamp'}],
                      [{do:'say',lines:[['n1','Nghe đáng thương thật. Nhưng em không ký đâu.','angry']]}]]}]}]},
  {do:'say',lines:[['me','(qua điện thoại) Hợp đồng đâu? Kết quả thế nào?']]},
  {do:'if',cond:{signed:true},
   then:[{do:'say',pool:[
    [['boss','Dạ... em ký được rồi ạ. Cô ấy còn thêm một điều khoản riêng ạ.','tired'],['me','Điều khoản gì? Đọc cho tôi nghe.'],['boss','Dạ... "không nhắn tin nửa đêm" ạ.','cry']],
    [['boss','Xong rồi ạ. Hợp đồng đã ký, trái tim em vỡ nhẹ ạ.','cry'],['me','Trái tim không có trong bảng KPI. Hợp đồng thì có. Tốt.','smile']]]}],
   else:[{do:'say',pool:[
    [['boss','Dạ... em đã cố hết sức rồi ạ. Cô ấy không ký ạ.','cry'],['me','Cố hết sức không phải kết quả. Mai đi lại, mang thêm bánh.']],
    [['boss','Cô ấy đẩy hợp đồng lại cho em, còn bảo em đi chỗ khác ạ.','cry'],['me','Vậy trừ lương một ngày, và mai thử cách khác.','angry']]]}]},
  {do:'prop',remove:'hd'},{do:'npc',remove:'n1'},{do:'scene',place:'office',at:6,b:20},{do:'carry',item:null},{do:'walk',to:'boss'},
  {do:'if',cond:{signed:true},then:[{do:'say',pool:[
   [['me','Hợp đồng ký chưa? Để tôi xem... à, ký rồi. Tốt. Đây là lần đầu anh có ích với người yêu cũ.','smile'],['boss','Dạ... em cảm ơn sếp... (thở dài)','tired']],
   [['me','Tôi nghe nói cô Hằng cho anh ăn bánh phô mai. Tôi muốn một miếng.','smile'],['boss','Dạ... em để quên ở quán rồi ạ.','tired'],['me','Vậy trừ lương. He hé.','smile','laugh']]]}],else:[{do:'say',lines:[['me','Chưa ký? Anh làm hỏng cả chuyện công việc lẫn chuyện tình cảm. Tôi đánh giá thấp.','angry'],['boss','Dạ... em xin lỗi cả hai ạ.','cry']]}]},
  {do:'walk',to:'desk'}]},

{id:'tra-sua-dem',title:'Đi mua trà sữa lúc 11 giờ đêm',item:'ly trà sữa',cost:{en:16,mad:12,pow:14,hours:2},break:.15,
 brief:[[['me','{boss}, tôi thèm trà sữa. Quán đầu ngõ. Mua cho tôi một ly {trân châu|thạch|ít đường}, nhanh lên.']]],
 steps:[
  {do:'walk',to:'door'},{do:'scene',place:'street',kind:'night',at:6,b:20},{do:'walk',to:50},{do:'prop',add:{id:'q',name:'sign',x:52,b:34,h:8,p:{text:'QUÁN ĐÃ ĐÓNG CỬA'}}},
  {do:'say',lines:[['boss','Sếp ơi, quán đóng cửa rồi ạ. Cửa cuốn kéo xuống rồi ạ.','tired'],['me','Gõ cửa. Quán nào cũng có người ngủ trong đó.']]},
  {do:'sfx',name:'knock'},{do:'wait',ms:900},{do:'sfx',name:'knock'},
  {do:'npc',add:{id:'n1',name:'Chủ quán',x:64,b:20,look:LOOK.shop,pitch:.75}},
  {do:'say',pool:[
   [['n1','Ai đấy? Mười một giờ đêm gõ cửa nhà người ta làm gì!','angry'],['boss','Dạ xin lỗi bác ạ. Em mua một ly trà sữa cho sếp ạ.','cry'],['n1','Sếp anh bị gì vậy?']],
   [['n1','Đóng cửa rồi! Không bán!','angry'],['boss','Dạ... bác thương em bán một ly thôi ạ. Sếp em mà không có trà sữa là em mất việc ạ.','cry'],['n1','Thôi... chờ chút.']]]},
  {do:'sfx',name:'drawer'},{do:'wait',ms:1200},{do:'carry',item:'cup'},{do:'sfx',name:'coin'},{do:'npc',remove:'n1'},{do:'prop',remove:'q'},
  {do:'walk',to:6},{do:'scene',place:'office',at:6,b:20},{do:'walk',to:'boss'},{do:'carry',item:null},
  {do:'say',pool:[
   [['boss','Trà sữa của sếp đây ạ, còn nóng ạ.'],['me','Hmm... tôi đổi ý. Bây giờ tôi muốn uống nước lọc.'],['boss','(đơ người) Dạ...','shock'],['me','He hé hé. Anh uống đi, tôi mời.','smile','laugh']],
   [['boss','Trà sữa đây ạ, em xin bác chủ quán mãi mới được ạ.'],['me','Ngon đấy. Mà lần sau mua 2 ly, một ly cho anh... à thôi, anh tự mua.','smile'],['boss','Dạ...','tired']]]},
  {do:'walk',to:'desk'}]}
];
