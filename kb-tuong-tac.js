// Kịch bản tương tác: chạy khi bạn bấm nút (trigger). Mỗi trigger có nhiều kịch bản, game chọn ngẫu nhiên và không lặp liền kề.
//  banh-ve: nút "Vẽ bánh" · nghi-ngoi: nút "Cho nghỉ" · resign: đơn xin nghỉ việc · poke-head/body/legs: chạm vào nhân vật
//  ngay-moi / het-ngay: đầu và cuối ngày làm việc.  Thêm kịch bản mới: sao chép một khối cùng trigger rồi sửa.
import {them} from './kb-nhan-vat.js';
const BASE=(x={})=>({do:'stat',mad:-30,loy:2,con:-3,lies:1,...x});
const SKEP=(l)=>({do:'if',cond:{lies:[4,99]},then:[{do:'say',pool:[
 [['boss','Sếp ơi, sếp hứa câu này lần thứ {lies} rồi ạ...','tired'],['me','Lần này khác. Lần này tôi viết ra giấy.'],['boss','Giấy nào ạ?'],['me','Giấy tôi đang nghĩ.']],
 [['boss','Em nhớ tháng trước sếp cũng nói y như vậy ạ.','tired'],['me','Tháng trước là tháng trước. Tôi đã đổi. Tôi đổi lời hứa.']]]}]});
const LAUGH=[['me','Hí hí hí...','smile','laugh']];
export default [
// ====================== VẼ BÁNH ======================
{id:'bv-thang-chuc',trigger:'banh-ve',steps:[
 BASE(),
 {do:'say',pool:[
  [['me','{boss}, cậu cố gắng làm việc nhé. Tôi sẽ thăng chức trưởng phòng cho cậu.'],['boss','Thật không ạ?! Sếp nói thật chứ ạ?','shock'],['me','Tôi nói thật. {Cậu cứ yên tâm|Tin tôi đi|Tôi chưa bao giờ nói dối}.'],['boss','Em cảm ơn sếp! Em sẽ làm việc hết mình ạ!','smile']],
  [['me','Dạo này cậu làm tốt lắm. Tôi đang cân nhắc đề bạt cậu lên trưởng phòng.'],['boss','Trưởng phòng ạ?! Sếp không đùa em chứ ạ?','shock'],['me','Tôi nghiêm túc. Cứ cố gắng thêm một thời gian nữa.'],['boss','Dạ! Em xin cảm ơn sếp ạ!','smile']]]},
 SKEP(),
 them('lan','n1',28),them('bao','n2',44),{do:'walk',to:34},
 {do:'say',lines:[['boss','Chị Lan ơi, anh Bảo ơi! Sếp bảo em sắp lên trưởng phòng đó!','smile']]},
 {do:'emote',who:'n1',name:'shock',ms:1500},
 {do:'say',pool:[
  [['n1','Trưởng phòng nào? Chức đó {anh Tuấn bên nhân sự|cô Thủy tạp vụ|bạn thực tập sinh|bác bảo vệ} nhận từ tuần trước rồi mà.','shock'],['boss','Hả?! Không thể nào! Sếp mới hứa với em xong!','shock'],['n2','Ừ, tuần trước có tiệc ăn mừng luôn rồi. Cậu không được mời à?'],['boss','Không ạ... em không biết...','cry']],
  [['n2','Ủa, chức trưởng phòng hả? Sếp ký quyết định cho {anh Tuấn|chị Thủy|bạn kế toán mới} hồi thứ Hai rồi.'],['boss','Em... em tưởng đó là chức của em...','cry'],['n1','Hôm qua sếp còn hứa y chang với chị: "cố gắng đi, tôi sẽ thăng chức".','angry'],['boss','Dạ?! Sếp hứa với cả chị luôn ạ?!','shock']],
  [['n1','Em mừng sớm quá. Chức đó người ta đã khoe ở nhóm chat từ sáng.','shock'],['boss','Nhóm chat nào ạ? Em không có trong nhóm!','cry'],['n2','Nhóm "Những người biết trước". Cậu chưa được thêm vào.']]]},
 {do:'npc',remove:'n1'},{do:'npc',remove:'n2'},{do:'walk',to:'boss'},
 {do:'say',lines:[['boss','Sếp ơi... chức trưởng phòng đã có người khác rồi ạ... sếp có biết không ạ?','cry']]},
 {do:'emote',who:'me',name:'smile',ms:2800},
 {do:'say',pool:[
  [['me','Hí hí hí... Tôi bận quá nên chưa cập nhật tình hình.','smile','laugh'],['boss','Chưa... cập nhật tình hình ạ?!','shock'],['me','Ừ. Cậu cố gắng thêm, chức sau tôi nhớ. Hí hí.','smile','laugh']],
  [['me','Ồ, đã có người rồi à? Tôi bận quá không để ý. Hí hí hí.','smile','laugh'],['boss','Vậy lời hứa của sếp ạ?','cry'],['me','Lời hứa vẫn còn nguyên. Chức thì không. Hí hí.','smile','laugh']],
  [['me','À... à... đúng rồi, tôi quên mất. Cậu là người thứ ba tôi hứa tuần này đấy. Hí hí hí.','smile','laugh'],['boss','(đứng đơ) Dạ...','shock']]]},
 {do:'stat',mad:8,loy:-5,con:-1},{do:'emote',name:'tired',ms:2500},{do:'walk',to:'desk',slow:true}]},

{id:'bv-tang-luong',trigger:'banh-ve',steps:[
 BASE(),
 {do:'say',pool:[
  [['me','{boss}, cậu làm tốt thì tháng sau tôi tăng lương hai mươi phần trăm.'],['boss','Hai mươi phần trăm ạ?! Em cảm ơn sếp!','smile'],['me','Đừng nói với ai. Đây là chuyện giữa hai chúng ta.']],
  [['me','Lương cậu thấp hơn mặt bằng chung. Tôi sẽ lo. Tháng sau.'],['boss','Tháng sau ạ?! Sếp là người sếp tốt nhất em từng gặp ạ!','smile'],['me','Tôi biết.']]]},
 SKEP(),
 them('lan','n1',33),{do:'walk',to:36},
 {do:'say',pool:[
  [['boss','Chị Lan ơi, bảng lương tháng sau có mã tăng lương chưa ạ? Sếp vừa hứa với em.','smile'],['n1','Mã tăng lương nào? Chị chưa nhận phiếu duyệt nào hết.','shock'],['boss','Dạ?! Sếp bảo tăng hai mươi phần trăm mà!','shock'],['n1','Hai mươi phần trăm của... {lương cơ bản|tiền cơm|tiền xăng}? Cái đó chị mới thấy sếp giảm tuần trước.','angry']],
  [['boss','Chị Lan, em hỏi nhỏ: tháng sau lương em tăng đúng không ạ?'],['n1','Em ơi... bảng lương tháng sau chị làm xong từ hôm qua. Không có dòng nào là tăng.','tired'],['boss','Vậy sếp...','cry'],['n1','Chị chỉ làm theo giấy. Giấy chưa nghe tin vui nào.']]]},
 {do:'npc',remove:'n1'},{do:'walk',to:'boss'},
 {do:'say',lines:[['boss','Sếp ơi, chị Lan nói bảng lương chưa có dòng tăng nào ạ...','cry']]},
 {do:'say',pool:[
  [['me','À, tăng lương phải qua ba cấp duyệt. Tôi mới duyệt cấp một.','smile'],['boss','Cấp một là ai ạ?'],['me','Là tôi. Tôi tự cảm thấy cậu xứng đáng. Hí hí hí.','smile','laugh']],
  [['me','Ừ, mới là ý định. Ý định thì chưa vào bảng lương. Hí hí.','smile','laugh'],['boss','Vậy khi nào thành... quyết định ạ?','tired'],['me','Khi tôi nhớ ra. Hí hí hí.','smile','laugh']]]},
 {do:'stat',mad:8,loy:-5,con:-1},{do:'walk',to:'desk',slow:true}]},

{id:'bv-nghi-phep',trigger:'banh-ve',steps:[
 BASE(),
 {do:'say',pool:[
  [['me','{boss}, tuần sau tôi cho cậu nghỉ ba ngày, đi chơi cho khỏe.'],['boss','Thật ạ?! Em chưa nghỉ phép từ năm ngoái đến giờ ạ!','smile'],['me','Cứ đi đi. Tôi duyệt miệng.']],
  [['me','Cậu làm việc chăm chỉ quá. Thưởng cho cậu kỳ nghỉ năm ngày.'],['boss','Năm ngày ạ?! Em cảm ơn sếp! Em đặt vé ngay ạ!','smile'],['me','Đặt vé hoàn được nhé.']]]},
 SKEP(),
 them('tuan','n1',34),{do:'walk',to:38},
 {do:'say',pool:[
  [['boss','Anh Tuấn ơi, sếp cho em nghỉ phép tuần sau. Anh nhập giúp em ạ.','smile'],['n1','Phép em năm nay đã dùng hết từ tháng ba rồi.','shock'],['boss','Em đâu có nghỉ!','shock'],['n1','Tháng ba em xin về quê một ngày. Sếp ký là "nghỉ ba mươi ngày".','tired']],
  [['boss','Anh Tuấn, nhập giúp em ba ngày phép tuần sau với ạ.','smile'],['n1','Ba ngày? Em còn âm bốn ngày phép từ năm ngoái. Em nợ công ty.','shock'],['boss','Nợ... công ty ạ?!','cry'],['n1','Ừ, công ty không ghi nợ ngược. Nó chỉ ghi nợ xuôi.']]]},
 {do:'npc',remove:'n1'},{do:'walk',to:'boss'},
 {do:'say',lines:[['boss','Sếp ơi, nhân sự bảo em hết phép rồi ạ...','cry']]},
 {do:'say',pool:[
  [['me','Tôi nói tôi cho nghỉ. Còn công ty cho hay không là chuyện khác. Hí hí.','smile','laugh'],['boss','Vậy là em nghỉ ở nhà hay đi làm ạ?','tired'],['me','Anh cứ đi làm. Tôi không bắt anh nghỉ. Hí hí hí.','smile','laugh']],
  [['me','Nghỉ phép à? Anh làm tôi nhớ: tôi chưa hề hứa ngày nào. Hí hí.','smile','laugh'],['boss','Sếp vừa hứa ba ngày mà ạ!','shock'],['me','Ba ngày là ba "ngày làm việc không nghỉ". Hí hí.','smile','laugh']]]},
 {do:'stat',mad:8,loy:-5,con:-1},{do:'walk',to:'desk',slow:true}]},

{id:'bv-phong-bi',trigger:'banh-ve',steps:[
 BASE({mad:-26}),
 {do:'say',pool:[
  [['me','{boss}, cuối tháng này tôi có một phong bì dành riêng cho cậu.'],['boss','Phong bì ạ?! Dày không ạ?','smile'],['me','Dày. Cậu chờ xem.']],
  [['me','Cậu cố gắng nhé, cuối tháng sẽ có phong bì thưởng nóng.'],['boss','Thưởng nóng ạ?! Nóng cỡ nào ạ?','smile'],['me','Nóng như người vừa chạy ra khỏi nhà hoang.']]]},
 SKEP(),
 {do:'say',lines:[['narr','Vài ngày sau, cuối tháng.']]},
 {do:'walk',to:'boss'},{do:'prop',add:{id:'pb',name:'envelope',x:80,b:44,h:8}},
 {do:'say',lines:[['me','Đây, phong bì của cậu. Mở ra đi.','smile'],['boss','Em xin cảm ơn sếp! (mở phong bì)','smile']]},
 {do:'sfx',name:'paper'},{do:'emote',name:'shock',ms:1800},
 {do:'say',pool:[
  [['boss','Trong này có... một tờ giấy và... hai chục nghìn đồng ạ?','shock'],['me','Tờ giấy ghi: "Cảm ơn bạn đã nỗ lực". Hí hí.','smile','laugh'],['boss','Còn hai chục nghìn ạ?','tired'],['me','Mua cà phê cho tôi. Hí hí hí.','smile','laugh']],
  [['boss','Phong bì... nhẹ quá ạ. Bên trong chỉ có một cái kẹo ạ.','shock'],['me','Kẹo mút. Loại cao cấp. Hí hí.','smile','laugh'],['boss','Dạ... em cảm ơn sếp...','cry']],
  [['boss','Phong bì có... tờ chứng nhận "Nhân viên cố gắng nhất tháng" ạ?','shock'],['me','Có chữ ký tôi. Bản in màu. Hí hí.','smile','laugh'],['boss','Còn tiền thưởng ạ?','tired'],['me','Tiền là vật chất. Chứng nhận là tinh thần. Hí hí.','smile','laugh']]]},
 {do:'prop',remove:'pb'},{do:'stat',mad:8,loy:-5,con:-1},{do:'walk',to:'desk',slow:true}]},

{id:'bv-du-lich',trigger:'banh-ve',steps:[
 BASE(),
 {do:'say',pool:[
  [['me','Cậu cố gắng nhé. Quý sau công ty đi du lịch Đà Lạt cả phòng.'],['boss','Đà Lạt ạ?! Em chưa đi Đà Lạt bao giờ ạ!','smile'],['me','Lần này cậu sẽ đi. Chuẩn bị vali.']],
  [['me','Tôi đang lên kế hoạch cho chuyến đi Phú Quốc. Cậu nhớ mang đồ bơi.'],['boss','Phú Quốc ạ?! Sếp là người tốt nhất thế giới ạ!','smile'],['me','Tôi biết.']]]},
 SKEP(),
 {do:'prop',add:{id:'va',name:'bag',x:30,b:20,h:14}},them('bao','n2',46),{do:'walk',to:36},
 {do:'say',pool:[
  [['boss','Anh Bảo ơi, quý sau mình đi Đà Lạt đó! Anh đã mang vali chưa?','smile'],['n2','Đà Lạt? Hôm qua sếp chiếu slide "Du lịch Đà Lạt" ở phòng họp. Xem trên Google Maps.','shock'],['boss','Google... Maps ạ?!','shock'],['n2','Ừ. Sếp bảo du lịch ảo tiết kiệm chi phí.']],
  [['boss','Anh Bảo, anh có đồ bơi chưa? Mình đi Phú Quốc!','smile'],['n2','Phú Quốc? Anh nghe sếp nói ở khu vực... bể bơi tầng thượng công ty.','tired'],['boss','Bể bơi tầng thượng ạ?!','shock'],['n2','Ừ. Nó có nước. Khi trời mưa.']]]},
 {do:'npc',remove:'n2'},{do:'prop',remove:'va'},{do:'walk',to:'boss'},
 {do:'say',lines:[['boss','Sếp ơi, chuyến du lịch... là du lịch ảo ạ?','cry']]},
 {do:'say',pool:[
  [['me','Du lịch ảo tiết kiệm chi phí. Cậu đã thấy Đà Lạt chưa? Chưa à? Thì tưởng tượng đi. Hí hí.','smile','laugh'],['boss','Em tưởng tượng... lạnh lắm ạ.','tired']],
  [['me','Ừ, đi bằng trí tưởng tượng thôi. Tôi còn mua sẵn một cái ảnh nền cho cậu. Hí hí hí.','smile','laugh'],['boss','Ảnh nền ạ... cảm ơn sếp.','cry']]]},
 {do:'stat',mad:8,loy:-5,con:-1},{do:'walk',to:'desk',slow:true}]},

{id:'bv-co-phan',trigger:'banh-ve',steps:[
 BASE(),
 {do:'say',pool:[
  [['me','{boss}, cậu ở lại lâu dài nhé. Tôi sẽ chia cho cậu một phần cổ phần công ty.'],['boss','Cổ phần ạ?! Bao nhiêu phần trăm ạ?','shock'],['me','Một phần nhỏ. Rất nhỏ. Nhưng là cổ phần.']],
  [['me','Công ty sắp lên sàn. Cậu sẽ có cổ phiếu.'],['boss','Lên sàn ạ?! Sàn nào ạ?','shock'],['me','Sàn... nhà. Sàn nhà tôi vừa lau.']]]},
 SKEP(),
 them('thuy','n3',34),{do:'walk',to:38},
 {do:'say',pool:[
  [['boss','Cô Thủy ơi, em sắp có cổ phần công ty đó cô!','smile'],['n3','Cổ phần gì? Cổ phần cơm hộp phải không? Cô cũng có, hôm nào sếp ăn không hết cho.','shock'],['boss','Cơm hộp?!','shock'],['n3','Ừ, có hạn dùng trên nhãn nữa đó.']],
  [['boss','Cô Thủy, công ty sắp chia cổ phần, em nghe sếp nói thế.','smile'],['n3','Cổ phần của ai? Cô làm ở đây mười năm, chỉ có cổ phần... lau nhà.','tired'],['boss','Cổ phần lau nhà ạ?','shock'],['n3','Chia đều cho cả phòng. Em có thêm cây lau nữa.']]]},
 {do:'npc',remove:'n3'},{do:'walk',to:'boss'},
 {do:'say',lines:[['boss','Sếp ơi, cổ phần của em là... cổ phần cơm hộp ạ?','cry']]},
 {do:'say',pool:[
  [['me','Cổ phần là một khái niệm triết học. Hí hí hí.','smile','laugh'],['boss','Triết học ạ...','tired'],['me','Cậu cứ suy ngẫm. Suy ngẫm không mất tiền.','smile','laugh']],
  [['me','Cậu hiểu sai rồi, cổ phần ở đây nghĩa là "cổ" với "phần": phần cơm ở cổ... à thôi, hí hí.','smile','laugh'],['boss','Em xin phép không hiểu ạ.','tired']]]},
 {do:'stat',mad:8,loy:-5,con:-1},{do:'walk',to:'desk',slow:true}]},

{id:'bv-ghe',trigger:'banh-ve',steps:[
 BASE(),
 {do:'say',pool:[
  [['me','{boss}, lưng cậu hay đau nhỉ? Tháng sau tôi mua cho cậu ghế công thái học xịn.'],['boss','Thật ạ?! Cái ghế mà ngồi cả ngày không đau lưng ạ?','smile'],['me','Đúng. Nó có tựa lưng, tựa đầu, tựa cả... tinh thần.']]]},
 SKEP(),
 {do:'say',lines:[['narr','Vài ngày sau, ghế được giao.']]},
 {do:'walk',to:'desk'},{do:'prop',add:{id:'gh',name:'stool',x:22,b:20,h:16}},
 {do:'say',pool:[
  [['boss','Sếp ơi, ghế công thái học của em tới rồi. Nó... màu đỏ và làm bằng nhựa ạ?','shock'],['me','Đó là loại tối giản, cao cấp. Hí hí.','smile','laugh']],
  [['boss','Cái ghế này có ba chân và một dòng chữ "Quà tặng khuyến mại" ạ.','shock'],['me','Ba chân là vững nhất. Hình học đấy. Hí hí.','smile','laugh']]]},
 {do:'say',lines:[['me','Công thái học là học cách ngồi thẳng. Cậu ngồi thẳng là được. Hí hí hí.','smile','laugh'],['boss','Em hiểu rồi ạ... em sẽ ngồi rất thẳng.','tired']]},
 {do:'prop',remove:'gh'},{do:'stat',mad:8,loy:-5,con:-1}]},

{id:'bv-lam-xa',trigger:'banh-ve',steps:[
 BASE(),
 {do:'say',pool:[
  [['me','{boss}, từ ngày mai cậu làm việc từ xa nhé. Ở nhà, thoải mái, pha cà phê, ngồi ghế sofa.'],['boss','Thật ạ?! Em cảm ơn sếp! Em đỡ tiền xăng ạ!','smile'],['me','Nhớ bật điện thoại.']]]},
 SKEP(),
 {do:'walk',to:'door'},{do:'emote',name:'smile',ms:1800},{do:'wait',ms:900},
 {do:'sfx',name:'phone'},
 {do:'say',lines:[['me','(điện thoại) Alo {boss}? Anh đang ở đâu? Họp gấp năm phút nữa, tôi cần anh có mặt.'],['boss','Dạ... em đang ở nhà, làm việc từ xa ạ...','shock'],['me','Từ xa thì tôi gọi từ xa. Nhưng họp thì phải có mặt. Hí hí.','smile','laugh']]},
 {do:'walk',to:'boss',run:true},
 {do:'say',pool:[
  [['boss','(thở hổn hển) Em... tới rồi ạ... làm việc từ xa... mà họp gần ạ?','tired'],['me','Đúng. Làm việc từ xa, họp ở gần, trả lương từ rất xa. Hí hí.','smile','laugh']],
  [['boss','(thở dốc) Sếp... sếp bảo làm việc từ xa mà ạ...','cry'],['me','Từ xa nghĩa là tôi ở xa anh. Anh ở gần tôi. Hí hí hí.','smile','laugh']]]},
 {do:'stat',mad:8,loy:-5,con:-1},{do:'walk',to:'desk',slow:true}]},

// ====================== CHO NGHỈ ======================
{id:'nn-nam-phut',trigger:'nghi-ngoi',steps:[
 {do:'stat',en:30,pow:-10,loy:2,con:2},
 {do:'say',pool:[
  [['me','Nghỉ năm phút. Đừng nói tôi không nhân từ.'],['boss','Dạ, cảm ơn sếp. Năm phút thật ạ?','smile'],['me','Năm phút. Đồng hồ bắt đầu.'],['boss','Sếp tính cả thời gian em xin nghỉ ạ?','shock'],['me','Tính chứ.']],
  [['me','Ngồi xuống đi, trông anh sắp ngã rồi.'],['boss','Dạ... sếp quan tâm em ạ?','smile'],['me','Quan tâm bàn ghế. Ngã là phải đền.'],['boss','Dạ, em hiểu ạ.','tired']],
  [['me','Uống ly nước đi. Nước lọc, tôi mời.'],['boss','Em cảm ơn sếp... nước lọc ạ?','smile'],['me','Nước lọc là nước của sự tỉnh táo. Uống xong làm tiếp.'],['boss','Dạ...','tired']],
  [['me','Nghỉ mười phút, tôi chụp ảnh làm bằng chứng nhân viên được nghỉ.'],['boss','Chụp ảnh ạ?','shock'],['me','Phòng nhân sự cần. Cười lên. Hí hí.','smile','laugh'],['boss','(cười gượng) Dạ...','tired']]]}]},

// ====================== CHẠM VÀO NHÂN VẬT ======================
{id:'pk-dau-1',trigger:'poke-head',steps:[{do:'say',lines:[['boss','Ái! Sao sếp lại gõ đầu em?','shock'],['me','Muốn xem có ai ở nhà không.'],['boss','Dạ có, nhưng em đang lo chuyện lương ạ.','tired']]}]},
{id:'pk-dau-2',trigger:'poke-head',steps:[{do:'say',lines:[['boss','Á! Sếp ơi, đau ạ!','shock'],['me','Đau thì nhớ lần sau đừng cãi.'],['boss','Em có cãi đâu ạ...','tired'],['me','Thấy chưa, vẫn cãi.']]}]},
{id:'pk-dau-3',trigger:'poke-head',steps:[{do:'say',lines:[['boss','Sếp gõ đầu em là tiền phạt hay tiền thưởng ạ?'],['me','Tiền thưởng. Thưởng một cú gõ.','smile'],['boss','(xoa đầu) Dạ, em xin cảm ơn ạ...','tired']]}]},
{id:'pk-than-1',trigger:'poke-body',steps:[{do:'say',lines:[['boss','Dạ... sếp vỗ vai em ạ?','shock'],['me','Ừ. Làm tốt lắm.'],['boss','Thật ạ? Em xúc động quá!','smile'],['me','Đừng làm quá. Mai làm tốt hơn.'],['boss','Dạ vâng ạ!','smile']]}]},
{id:'pk-than-2',trigger:'poke-body',steps:[{do:'say',lines:[['boss','Sếp, em vừa thấy ấm áp.','smile'],['me','Đó là máy lạnh hỏng.'],['boss','Dạ... em hiểu ạ.','tired'],['me','Nhưng vẫn là ấm áp. Nhận đi. Hí hí.','smile','laugh']]}]},
{id:'pk-than-3',trigger:'poke-body',steps:[{do:'say',lines:[['boss','Sếp vỗ vai em có kèm hợp đồng không ạ?'],['me','Không. Vỗ vai là miễn phí.'],['boss','Miễn phí ạ? Em chưa bao giờ nhận cái gì miễn phí từ sếp.','shock'],['me','Hôm nay là ngày đặc biệt.']]}]},
{id:'pk-chan-1',trigger:'poke-legs',steps:[{do:'say',lines:[['boss','Ơ! Em vấp rồi!','shock'],['me','Đi đứng cẩn thận, tôi không muốn thêm chi phí y tế.'],['boss','Dạ, sếp quan tâm em ạ?','smile'],['me','Quan tâm quỹ phòng.'],['boss','Dạ...','tired']]}]},
{id:'pk-chan-2',trigger:'poke-legs',steps:[{do:'say',lines:[['boss','Sếp dẫm lên chân em ạ?','shock'],['me','Tôi chỉ đo xem chân anh có chắc không.'],['boss','Chắc ạ... nhưng đau ạ.','tired'],['me','Chắc và đau, tức là chân đạt chuẩn.']]}]},

// ====================== ĐẦU VÀ CUỐI NGÀY ======================
{id:'ngay-t2',trigger:'ngay-moi',when:{wd:[0]},steps:[{do:'say',lines:[['boss','Chào sếp... em đến rồi ạ. Thứ Hai mà em chưa tỉnh ạ.','tired'],['me','Tôi cũng chưa tỉnh. Nhưng việc thì tỉnh trước.'],['boss','Dạ... vậy em tỉnh sau ạ.','tired']]}]},
{id:'ngay-t6',trigger:'ngay-moi',when:{wd:[4]},steps:[{do:'say',lines:[['boss','Thứ Sáu rồi sếp ơi! Hôm nay mình về sớm nhỉ?','smile'],['me','Về sớm? Anh mơ à?','shock'],['boss','Dạ... em mơ ạ... chắc em ngủ quên.','tired'],['me','Tỉnh dậy đi, còn việc.']]}]},
{id:'ngay-thuong',trigger:'ngay-moi',steps:[{do:'say',pool:[
 [['boss','Chào sếp, em đến đúng giờ ạ.'],['me','Đúng giờ thì tốt, nhưng đến sớm hơn thì tốt hơn.'],['boss','Dạ... mai em đến sớm hơn ạ.','tired']],
 [['boss','Chào buổi sáng sếp ạ. Hôm nay em làm gì ạ?'],['me','Việc đầu tiên: tôi đang nghĩ.'],['boss','Dạ, em chờ ạ.','shock'],['me','Chờ lâu. Anh pha cà phê trước đi.']],
 [['boss','Chào sếp! Hôm nay trời đẹp nhỉ.','smile'],['me','Trời đẹp là việc của trời. Việc của anh là việc của anh.'],['boss','Dạ... vâng ạ.','tired']]]}]},
{id:'ngay-than',trigger:'ngay-moi',when:{loy:[70,100]},steps:[{do:'say',lines:[['boss','Chào sếp! Em mang trà sáng cho sếp rồi ạ.','smile'],['me','Ai bảo anh pha?'],['boss','Em tự thấy sếp mệt nên pha ạ.','smile'],['me','...Cảm ơn. Đừng nói ai tôi cảm ơn.','smile'],['boss','Dạ, em không nói ạ!','smile']]}]},
{id:'ngay-buc',trigger:'ngay-moi',when:{mad:[60,100]},steps:[{do:'say',lines:[['boss','(nghiến răng) Chào... sếp... ạ.','angry'],['me','Giọng anh nghe có vấn đề.'],['boss','Dạ không ạ! Em vui lắm ạ! Vui hết sức!','angry'],['me','Tốt. Nhìn mặt anh tôi cũng thấy vui lây.']]}]},
{id:'het-1',trigger:'het-ngay',steps:[{do:'say',lines:[['narr','Hết ngày làm việc. Hôm nay bạn đã giao {td} việc.'],['boss','{bye}','tired'],['me','Về cẩn thận. Mai đến sớm hơn.'],['boss','Dạ vâng, em chào sếp ạ.']]}]},
{id:'het-2',trigger:'het-ngay',steps:[{do:'say',lines:[['narr','Hết ngày làm việc. {td} việc đã giao, một văn phòng đã mệt.'],['boss','{bye}','tired'],['me','Nghỉ ngơi đi, mai còn nhiều việc.'],['boss','Dạ... "nhiều việc" là bao nhiêu ạ?','shock'],['me','Mai anh sẽ biết. Hí hí.','smile','laugh']]}]},
{id:'het-3',trigger:'het-ngay',when:{brokeN:[1,99]},steps:[{do:'say',lines:[['narr','Hết ngày. Hôm nay có {broke} món đồ đã ra đi.'],['boss','{bye}','tired'],['me','Anh nhớ: lương trừ vào cuối tháng.'],['boss','Dạ... em nhớ ạ. Em nhớ rất rõ ạ.','cry']]}]}
,{id:'het-4',trigger:'het-ngay',steps:[{do:'say',lines:[['narr','Hết ngày làm việc.'],['boss','{bye}','tired'],['me','Hôm nay tạm được. Mai cố hơn.'],['boss','Dạ vâng ạ.']]}]},

// ====================== ĐƠN XIN NGHỈ VIỆC ======================
{id:'resign-chinh',trigger:'resign',vars:{reason:[
 'Tôi muốn đi nuôi cá cảnh ở nơi không có KPI.','Tôi tính ra tiền cà phê tôi pha cho sếp nhiều hơn tiền lương của tôi.','Tôi nằm mơ thấy mình được nghỉ phép và không muốn tỉnh dậy.','Con mèo nhà tôi bảo nó cần tôi ở nhà.','Tôi bị dị ứng với từ "gấp".','Tôi muốn đi leo núi, tìm một nơi không có Wi-Fi và không có sếp.','Tôi muốn học làm bánh mì và ngủ đủ tám tiếng.','Bác sĩ bảo tôi thiếu vitamin D, mà văn phòng này không có cửa sổ cho tôi.','Tôi nghe nói ở nơi khác sếp không bắt nhân viên khiêng ghế massage.','Tôi muốn đi Đà Lạt thật, không phải Đà Lạt trên slide.','Tôi đau lưng, đau tay, và đau cả lòng.','Tôi muốn đi trồng rau, vì rau không đòi báo cáo.','Tôi nhận ra mình đã ký nhận "thưởng nóng" nhiều hơn số lần tôi nhận tiền.','Tôi muốn thử làm một công việc mà mỗi sáng không phải gõ nhầm số điện thoại ông Tám.','Tôi muốn về quê nuôi gà. Gà không bắt tôi pha cà phê lại.','Tôi phát hiện cái cốc của tôi có nhiều ngày nghỉ hơn tôi.','Tôi đã vẽ hơn mười cái bánh vẽ trong sổ tay của sếp, và tôi chưa được ăn cái nào.','Tôi không muốn trở thành trưởng phòng nữa, vì chức đó có người rồi.','Tôi muốn thử tìm nghề không cần leo thang để thay một bóng đèn đã sửa rồi.','Tôi muốn nghỉ để suy nghĩ lại về cuộc đời và về cái ghế massage.']},
 steps:[
  {do:'carry',item:'letter'},
  {do:'say',pool:[[['boss','Sếp ơi... em có chuyện muốn trình ạ.','cry']],[['boss','Thưa sếp, em xin phép... em có một lá thư ạ.','cry']],[['boss','Sếp ơi, em... em xin gặp riêng ạ. Em đã viết sẵn rồi.','cry']]]},
  {do:'walk',to:'boss',slow:true},{do:'letter',show:true},
  {do:'say',lines:[['boss','Kính gửi {role} {me}. Tôi, {boss}, xin nghỉ việc vì: {reason} Ký tên, {boss}.','cry']]},
  {do:'say',pool:[
   [['me','Nghỉ việc? Anh thử nói xem lý do thật sự là gì?'],['boss','Dạ... em kiệt sức rồi ạ. Em cảm thấy mình không còn là mình nữa.','cry']],
   [['me','Lý do này tôi chưa thấy bao giờ. Anh có chắc không?'],['boss','Dạ chắc ạ. Em đã nghĩ suốt ba đêm.','tired'],['me','Ba đêm là ít. Tôi nghĩ ba năm cơ.']],
   [['me','Anh làm tôi bất ngờ. Tôi tưởng anh yêu công ty này.'],['boss','Dạ em yêu... nhưng công ty không yêu em lại ạ.','cry'],['me','Tình yêu không cần có qua có lại. Tôi yêu công ty một mình mười năm rồi.']]]},
  {do:'choice',prompt:'Bạn xử lý đơn nghỉ việc thế nào?',letter:true,options:[
   {label:'Không duyệt, xé đơn',steps:[
     {do:'say',pool:[
      [['me','Không duyệt. Quay về làm việc, và tăng KPI cho {boss}.','angry'],['boss','Sếp... em chỉ muốn nghỉ thôi mà...','cry'],['me','Tôi nghe không rõ. Anh nói gì?'],['boss','...Dạ, không có gì ạ.','cry']],
      [['me','Đơn này có lỗi chính tả ở dòng ba. Không duyệt.','angry'],['boss','Dòng ba chỉ có chữ "Dạ" ạ...','shock'],['me','Vậy "Dạ" viết sai. Về làm việc.']]]},
     {do:'stamp',text:'KHÔNG DUYỆT'},{do:'resolve',kind:'reject'}]},
   {label:'Vẽ bánh: hứa thăng chức, tăng lương',steps:[
     {do:'if',cond:{lies:[4,99]},
      then:[{do:'say',lines:[['me','Thôi nào, tháng sau tôi tăng lương cho anh. Lần này viết ra giấy.'],['boss','Sếp hứa nhiều lần rồi ạ. Giấy đâu ạ?','tired'],['me','Giấy đang... in. Hí hí.','smile','laugh'],['boss','Em hiểu rồi ạ... em ở lại.','cry']]}],
      else:[{do:'say',pool:[
       [['me','Thôi nào, tháng sau tôi thăng chức trưởng phòng cho anh. Cứ làm tiếp.'],['boss','Thật không ạ? Em khoe với anh Bảo được không ạ?','smile'],['me','Khoan đã... cứ chờ chính thức.']],
       [['me','Anh nghỉ thì ai làm việc? Thôi tôi tăng lương cho anh ba mươi phần trăm.'],['boss','Ba mươi phần trăm của ba triệu rưỡi ạ?','shock'],['me','Của chính con số đó. Đừng so sánh.']],
       [['me','Anh ở lại, tôi cho cả phòng đi Đà Lạt.'],['boss','Đà Lạt thật hay Đà Lạt trên bản đồ ạ?','shock'],['me','Thật. Trên bản đồ thật.','smile']],
       [['me','Tôi hứa: tết này thưởng gấp đôi.'],['boss','Gấp đôi của năm ngoái là gấp đôi... số không ạ?','shock'],['me','Tôi chưa nói số không. Tôi nói gấp đôi.']]]}]},
     {do:'resolve',kind:'soft',fx:{mad:-35,loy:3,con:-3,lies:1}}]},
   {label:'Làm lơ: "tuần này tôi đi công tác"',steps:[
     {do:'say',pool:[
      [['me','Chuyện này nghiêm trọng, phải suy nghĩ kỹ.'],['boss','Dạ, vậy khi nào sếp quyết định ạ?'],['me','Tuần này tôi đi công tác, về rồi tôi xem xét sau nhé. Hé hé hé.','smile','laugh'],['boss','Sếp đi công tác ở đâu ạ?','shock'],['me','Công tác... bí mật. Hé hé.','smile','laugh']],
      [['me','Anh gửi đơn à? Hay nhỉ. Tôi sắp đi họp xa cả tuần.'],['boss','Dạ?! Họp ở đâu mà cả tuần ạ?','shock'],['me','Họp trong đầu tôi. Về rồi tôi xem xét. Hé hé.','smile','laugh']],
      [['me','Tờ đơn này... để tôi kẹp vào tập hồ sơ "xem xét sau".'],['boss','Tập đó ở đâu ạ?'],['me','Ở ngăn kéo thứ nhất, dưới cái bánh quy hết hạn. Hé hé.','smile','laugh']],
      [['me','Anh nộp đơn đúng lúc tôi chuẩn bị đi nghỉ mát. À, đi công tác. Hẹn tuần sau.'],['boss','Em xin nghỉ việc mà sếp đi nghỉ mát ạ?','shock'],['me','Công tác mà. Hé hé hé.','smile','laugh']]]},
     {do:'resolve',kind:'delay'}]},
   {label:'Hỏi han, cho nghỉ một tiếng',steps:[
     {do:'say',lines:[['me','Thôi, anh kể xem có chuyện gì.'],['boss','Dạ... mấy hôm nay em chỉ ngủ được ba tiếng, em nhớ nhà ạ.','cry'],['me','Được rồi, nghỉ một tiếng. Đừng nói ai.'],['boss','Em cảm ơn sếp... sếp là người tốt.','smile']]},
     {do:'resolve',kind:'soft',fx:{en:25,mad:-35,loy:8,con:6,pow:-15}}]},
   {label:'Bấm "Duyệt"',steps:[
     {do:'say',lines:[['me','Duyệt... à không, hệ thống không cho phép tôi duyệt.'],['boss','Hả? Em tưởng sếp là sếp?','shock'],['me','Ờ thì... Không duyệt vậy.'],['boss','(thở dài) Dạ...','cry']]},
     {do:'stamp',text:'KHÔNG DUYỆT'},{do:'resolve',kind:'reject'}]}]},
  {do:'emote',name:'cry',ms:2200},{do:'walk',to:'desk',slow:true}]}
];
