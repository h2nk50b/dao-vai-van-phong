// Bộ sinh hội thoại có trí nhớ: ghép từ nhiều "ngăn" (mở đầu, cặp đối đáp, sự cố, kết) + gọi lại chuyện cũ, và nhớ câu đã dùng để không lặp.
// Mục: [người nói, câu, cảm xúc?] hoặc {inc:{a:hoạt ảnh, s:âm thanh, n:lời dẫn}}.  x1,x2,x3 = đồng nghiệp trong phòng họp.
const P=(a,b,c)=>c?[a,b,c]:[a,b];
export const DLG={
 tiger:{nm:'hổ',
  open:['Hổ ăn lúc mười giờ. Anh cầm xô thức ăn, bước chậm, đừng nhìn thẳng vào mắt nó.','Hôm nay hổ ăn bít tết. Anh cắt miếng to. Nó chê thì anh tự ăn.','{boss}, anh phụ trách hổ. Nó cần một người bình tĩnh, còn anh thì... có tinh thần.','Khẩu phần của hổ ghi trên bảng. Nếu thiếu, hổ sẽ tự bù bằng anh.'],
  pairs:[[['boss','Sếp ơi, hổ nhìn em từ nãy tới giờ ạ.','shock'],['me','Tốt, nó đang xem hồ sơ ứng viên.']],
   [['boss','Xô thức ăn nặng quá, em thấy nó nặng bằng cả đời em ạ.','tired'],['me','Đời anh nhẹ lắm, đừng nói quá.']],
   [['boss','Hổ vừa gầm nhẹ, em không biết nó đói hay bực ạ?'],['me','Có khác gì nhau. Cứ thả thịt xuống nhanh.']],
   [['boss','Em đã đọc sách: gặp hổ thì phải nói chuyện nhẹ nhàng ạ.'],['me','Vậy anh nói gì với nó?'],['boss','Dạ, em nói: "Mời anh dùng bữa ạ".','smile']],
   [['boss','Thưa sếp, hàng rào cao mấy mét ạ?'],['me','Ba mét. Hổ nhảy được bốn. Đừng hỏi thêm.']],
   [['boss','Em xin gọi quản thú đứng gần hơn ạ.'],['me','Quản thú đang đứng sau anh. Quay lại đi.','shock']]],
  tail:['Làm xong thì báo. Nếu hổ còn ăn thì coi như hoàn thành.','Nhớ đóng cửa. Lần trước có người quên, tôi mất một nhân viên giỏi.','Anh làm tốt thì hổ sẽ nhớ mùi anh.'],
  inc:[{a:'yawn',s:'roar',n:'Hổ ngáp một cái dài, để lộ hàm răng to bằng cái thước kẻ.',b:'Dạ... hổ ngáp là buồn ngủ hay là đói ạ?',m:'Chắc là cả hai. Anh đừng ngáp theo.'},
   {a:'roar',s:'roar',n:'Hổ gầm một tiếng. Chim trên cây bay hết, riêng sếp cũ bay lùi ba bước.',b:'Dạ em nghe rõ lời nhắn rồi ạ!',m:'Nó nhắn gì?',b2:'Nó nhắn... "mau lên" ạ.'},
   {a:'swish',s:'growl',n:'Đuôi hổ quất qua quất lại như cái chổi lông gà.',b:'Sếp ơi, đuôi nó đang viết chữ gì đó ạ.',m:'Chữ KPI. Anh tăng tốc đi.'},
   {a:'sniff',s:'sniff',n:'Hổ ngửi xô thức ăn, rồi ngửi sếp cũ, như đang so sánh hai món.',b:'Nó ngửi em lâu hơn ngửi thịt ạ!',m:'Đó là lời khen. Mùi anh đậm đà.'}],
  after:[[['boss','Hổ ăn xong rồi ạ. Nó nấc một cái làm em tưởng mình được thăng chức.'],['me','Hổ chấm anh bốn sao, trừ một sao vì không biết gầm.']],
   [['boss','Em còn sống, thưa sếp. Em nghĩ đây là thành tích lớn nhất đời em ạ.','smile'],['me','Nhỏ thôi. Tôi sẽ ghi vào KPI.']],
   [['boss','Hổ vẫy đuôi chào em đó ạ!','smile'],['me','Nó không chào. Nó đang tính khoảng cách nhảy.']],
   [['boss','Em xin nghỉ một lát cho tim đập lại bình thường ạ.','tired'],['me','Tim anh chạy tốt rồi, không cần nghỉ.']]],
  end:['Mai anh cho hổ ăn lần nữa. Nó đã quen mùi anh.','Hôm nay anh làm tốt hơn hôm qua, tức là vẫn còn sống.','Về chỗ. Trước khi hổ đổi ý.']},
 python:{nm:'trăn',
  open:['Trăn ăn hai con chuột đông lạnh, rã đông đủ. Anh dùng kẹp, đừng dùng tay.','Cho trăn ăn. Nó ăn chậm, anh làm nhanh, nhưng đừng nhầm ai là thức ăn.','{boss}, trăn cần vệ sinh bể và bữa trưa. Anh nhớ: bữa trưa của trăn, không phải của anh.','Mở bể từ từ. Nếu trăn nhìn anh, anh nhìn lại, rồi anh lùi.'],
  pairs:[[['boss','Sếp ơi, trăn nhìn em như nhìn món tráng miệng ạ.','shock'],['me','Món tráng miệng đứng sau món chính. Anh yên tâm.']],
   [['boss','Cái kẹp này ngắn quá ạ.','tired'],['me','Là em nó dài thêm. Anh làm nhanh lên.']],
   [['boss','Trăn thè lưỡi rồi ạ. Nó đang ngửi em hay đang nhận xét em ạ?'],['me','Chắc nó đang chấm điểm. Anh đứng thẳng lên.']],
   [['boss','Em hỏi thật: nó có... nhớ mặt người cho nó ăn không ạ?'],['me','Nhớ. Càng nhớ càng tốt cho anh.']],
   [['boss','Sếp ơi, nó dài hơn em tưởng ạ.','shock'],['me','Mới ba mét. Đừng sợ, nó chưa ăn sáng.']],
   [['boss','Em xin phép đeo găng hai lớp ạ.'],['me','Găng dày thì nó vẫn thấy tay anh. Cứ bình tĩnh.']]],
  tail:['Xong thì rửa tay. Rửa kỹ, kẻo trăn nhầm anh là món ăn.','Đóng nắp bể thật kỹ. Tuần trước nó đi dạo một vòng.','Anh làm tốt thì trăn sẽ ngủ ngon, anh cũng vậy.'],
  inc:[{a:'tongue',s:'hiss',n:'Trăn thè lưỡi chẻ đôi, quét một đường rất chậm ngang bàn tay sếp cũ.',b:'Dạ... nó vừa nếm em ạ!',m:'Anh có vị tạm được. Giữ nguyên.'},
   {a:'lift',s:'hiss',n:'Trăn ngẩng đầu cao, nhìn thẳng vào mắt sếp cũ không chớp.',b:'Sếp ơi, nó nhìn em như sếp nhìn lỗi chính tả ạ.',m:'Vậy là nó có mắt thẩm mỹ.'},
   {a:'coil',s:'hiss',n:'Trăn cuộn thêm một vòng quanh cành cây, nghe rõ tiếng vảy cọ vào gỗ.',b:'Dạ, nó đang tập thể dục hay đang tính toán ạ?',m:'Cả hai. Đừng đứng quá gần.'},
   {a:'strike',s:'gasp',n:'Trăn bất ngờ phóng nhanh vào cái kẹp. Sếp cũ nhảy lùi, suýt đổ cả hộp chuột.',b:'Dạ nó cắn cái kẹp, không phải em ạ! Em vẫn ổn!',m:'Rất tốt. Cái kẹp đã hy sinh.'}],
  after:[[['boss','Trăn ăn xong, nằm im rồi ạ. Em cũng muốn nằm im như nó.','tired'],['me','Anh nằm im thì tôi trừ lương, trăn nằm im thì tôi thương.']],
   [['boss','Em thấy mình dũng cảm quá, sếp ạ.','smile'],['me','Dũng cảm là nhìn cái kẹp, không phải nhìn mặt trăn.']],
   [['boss','Nó mới cho em ba giây yên tĩnh. Em trân trọng ba giây này.'],['me','Giữ lấy. Tôi chưa chắc cho anh giây thứ tư.']],
   [['boss','Em hứa từ nay sẽ không nghĩ trăn là cái dây thừng ạ.','shock'],['me','Hiểu biết đến muộn còn hơn không biết.']]],
  end:['Mai kiểm tra bể tiếp. Anh quen mặt nó rồi.','Về chỗ. Trăn cần yên tĩnh, anh cũng cần.','Được. Anh còn đủ mười ngón tay, tôi ghi nhận.']},
 leopard:{nm:'báo',
  open:['Dắt báo đi dạo hết vòng sân. Bước đều, đừng chạy trước nó.','Báo cần vận động mười lăm phút. Anh cần vận động cả đời, nhưng bắt đầu từ báo.','{boss}, anh cầm dây dắt. Nếu báo chạy, anh buông dây trước khi dây buông anh.','Hôm nay trời đẹp, đi dạo cùng báo. Nhớ giữ khoảng cách, và giữ cả bình tĩnh.'],
  pairs:[[['boss','Dạ, nó mới nhìn em một cái mà đồng hồ em báo hoàn thành mục tiêu cardio rồi ạ.','shock'],['me','Vậy tốt, tiết kiệm hai mươi phút tập.']],
   [['boss','Sếp ơi, báo bước nhanh quá, em theo không kịp ạ.','tired'],['me','Là anh bước chậm. Nó đang đi bình thường.']],
   [['boss','Dây dắt có chắc không ạ?'],['me','Chắc hơn lời hứa của tôi. Anh yên tâm.']],
   [['boss','Báo vừa ngoái lại nhìn em ạ.'],['me','Đừng nhìn lại. Nhìn lại là nó biết anh sợ.']],
   [['boss','Em xin phép nói chuyện với nó cho đỡ căng thẳng ạ.'],['me','Nói gì?'],['boss','Dạ... "Hôm nay trời đẹp nhỉ"...','smile']],
   [['boss','Quản thú đi sau em, còn em đi sau báo, vậy ai đi trước ạ?'],['me','Báo. Đó là điều duy nhất rõ ràng.']]],
  tail:['Về tới cổng thì nói. Đừng để nó đi dạo thêm một mình.','Dây dắt phải còn trong tay anh. Còn tay anh thì tùy.','Anh đi tốt thì mai dắt nó tiếp.'],
  inc:[{a:'sniff',s:'sniff',n:'Báo dừng lại, mũi sát đất, ngửi kỹ một vệt nước như thám tử.',b:'Dạ, nó tìm manh mối gì thế ạ?',m:'Chắc tìm lý do để không đi tiếp.'},
   {a:'stare',s:'growl',n:'Báo bỗng đứng khựng, mắt dán vào một con chim bồ câu trên hàng rào.',b:'Sếp ơi, nó ngắm con chim kỹ quá ạ!',m:'Anh cũng nên ngắm KPI kỹ như vậy.'},
   {a:'sprint',s:'gasp',n:'Báo phóng một đoạn ngắn làm dây dắt căng bật. Sếp cũ chúi người, bay nửa mét.',b:'Dạ em... đang bay ạ!',m:'Báo dắt anh đi dạo thì phải. Giữ dây.'},
   {a:'sit',s:'purr',n:'Báo ngồi phịch xuống bãi cỏ, nhìn sếp cũ như bảo "mệt rồi, đi tiếp đi".',b:'Em xin thương lượng với nó ạ.',m:'Thương lượng với báo là việc của anh. Cố lên.'}],
  after:[[['boss','Đi dạo xong rồi ạ. Em mới hiểu thế nào là cardio bằng linh hồn.','tired'],['me','Báo khỏe thì KPI quý này cũng phải khỏe.']],
   [['boss','Báo cọ đầu vào em một cái ạ. Em không biết nó thương hay nó đánh dấu ạ.','shock'],['me','Thương và đánh dấu là một. Anh thuộc sở hữu của báo.']],
   [['boss','Em đề nghị KPI chạy chậm hơn báo một chút ạ.'],['me','Đề nghị ghi nhận, và đã bị bác bỏ.']],
   [['boss','Sếp ơi, em sống sót được và báo vẫn vui ạ.','smile'],['me','Đó là chỉ số xuất sắc nhất tuần.']]],
  end:['Mai đi dạo tiếp. Báo chọn anh làm người dắt.','Anh đi tạm được. Nếu lần sau còn tay, tôi cho đi hai vòng.','Về chỗ. Rửa tay, mùi báo đậm lắm.']},
 elephant:{nm:'voi',
  open:['Cắt móng cho voi. Bác sĩ thú y làm chính, anh phụ cầm dụng cụ và giữ bình tĩnh.','Voi cần cắt móng, và voi không thích đau. Anh cũng đừng la nếu nó giẫm chân anh.','{boss}, hôm nay anh làm trợ lý cho bác sĩ. Việc của anh là đưa kìm cắt đúng lúc.','Hôm nay voi làm đẹp. Anh đứng cạnh, cười tươi, và đừng đứng dưới chân.'],
  pairs:[[['boss','Móng voi to bằng cái chén ạ. Em cắt bằng gì ạ?','shock'],['me','Bằng kìm của bác sĩ. Anh cầm giùm thôi.']],
   [['boss','Sếp ơi, voi nhìn em hiền quá, em thấy tội ạ.'],['me','Đó là lúc nó giẫm. Đừng tin vẻ hiền.']],
   [['boss','Dạ, bác sĩ bảo em đứng im. Em đang im, nhưng chân em không im ạ.','tired'],['me','Chân anh có KPI riêng à?']],
   [['boss','Voi vừa thở dài ạ. Em thấy đồng cảm ghê.'],['me','Voi thở dài vì thấy anh, không phải vì đau.']],
   [['boss','Cái kìm nặng bằng nửa em ạ.'],['me','Vậy tập tạ trước đi. Hôm nay là buổi khởi động.']],
   [['boss','Em có thể hỏi voi có thích màu móng nào không ạ?'],['me','Ghi sẵn vào báo cáo: voi từ chối trả lời.']]],
  tail:['Cắt từng cái, đừng vội. Voi có trí nhớ tốt, nhớ cả người làm đau nó.','Xong thì xoa chân cho voi. Nó không nói, nhưng nó biết.','Bác sĩ nhờ anh. Anh nhờ ai thì tôi không biết.'],
  inc:[{a:'ear',s:'trumpet',n:'Voi vỗ tai phành phạch, tạo ra một cơn gió thổi bay cả tờ giấy hướng dẫn.',b:'Dạ... em xin giữ tờ giấy ạ!',m:'Tờ giấy bay rồi thì dùng trí nhớ.'},
   {a:'spray',s:'splash',n:'Voi vòi nước phun thẳng vào sếp cũ, ướt từ tóc xuống tới giày.',b:'Dạ... em được tắm miễn phí ạ.',m:'Tốt. Tiết kiệm tiền nước cho văn phòng.'},
   {a:'lift',s:'trumpet',n:'Voi nhấc chân lên cao, rồi đặt xuống cách sếp cũ đúng một gang tay.',b:'Sếp ơi, em còn sống không ạ?',m:'Anh còn đứng. Đó là một thành tích.'},
   {a:'trunk',s:'sniff',n:'Vòi voi quặp nhẹ lấy cái mũ của sếp cũ, ngửi, rồi đội lại lên đầu anh.',b:'Dạ... nó đội mũ cho em ạ!',m:'Nó cho anh thấy ai là sếp. Anh nên nhớ.'}],
  after:[[['boss','Cắt xong rồi ạ. Voi nhắm mắt lim dim, chắc rất sướng.','smile'],['me','Voi sướng thì chủ sở hữu sướng. Anh không nằm trong danh sách đó.']],
   [['boss','Em xin được xoa chân voi một lát cho nó khỏe ạ.'],['me','Xoa nhẹ. Xoa mạnh là nó nhớ.']],
   [['boss','Voi nhìn em rồi gật đầu ạ!','smile'],['me','Nó gật hay nó lắc tai, tôi chưa chắc.']],
   [['boss','Em vừa làm xong việc lớn nhất cuộc đời.','tired'],['me','Ghi vào hồ sơ. Việc nhỏ nhất ghi sau.']]],
  end:['Mai bác sĩ khám tiếp. Anh phụ tiếp.','Voi nhớ anh. Anh đừng nhớ voi quá, nó nặng lắm.','Về chỗ. Rửa chân, voi để lại mùi đấy.']},
 pig:{nm:'lợn',
  open:['Hôm nay lợn được spa bùn. Anh pha bùn cho mịn, không vón cục.','Lợn cần massage bằng bàn chải. Nhẹ tay. Nếu lợn kêu, tức là anh làm sai hoặc làm đúng.','{boss}, anh phụ trách spa cho lợn. Nó khách VIP, nó chọn gói bùn nâng cao.','Lợn đã đặt lịch từ sáng. Anh đóng vai kỹ thuật viên, nhớ tươi cười.'],
  pairs:[[['boss','Sếp ơi, bùn này ấm hay lạnh ạ?'],['me','Ấm vừa phải. Lợn là khách, anh là người ngâm tay.']],
   [['boss','Lợn nhìn em ra vẻ hài lòng ạ.','smile'],['me','Hay nó nhìn anh ra vẻ buồn cười.']],
   [['boss','Em có cần đeo tạp dề không ạ?'],['me','Có. Và đeo luôn cả sự chuyên nghiệp.']],
   [['boss','Em chà lưng thì lợn kêu ụt ụt ạ.'],['me','Đó là tiếng khen. Chà tiếp.']],
   [['boss','Bùn bắn lên mặt em rồi ạ.','shock'],['me','Đó là mặt nạ miễn phí. Giữ đủ mười phút.']],
   [['boss','Dạ, lợn muốn massage bụng ạ.'],['me','Anh biết nó muốn bằng cách nào?'],['boss','Dạ nó nằm ngửa ra ạ.','smile']]],
  tail:['Rửa sạch sau đó. Đừng để bùn vào máy lạnh.','Lợn hài lòng thì cho điểm. Anh chưa hài lòng thì kệ.','Làm xong báo. Tôi cần xem lợn có bóng không.'],
  inc:[{a:'roll',s:'oink',n:'Lợn lăn lộn hai vòng trong bùn, bắn bùn tung tóe lên áo sếp cũ.',b:'Dạ em... đang được trang trí ạ.',m:'Rất hợp. Bộ vest này tôi chưa thích.'},
   {a:'snort',s:'oink',n:'Lợn hắt hơi một cái, phun một chùm bùn thẳng vào mặt sếp cũ.',b:'Dạ... lợn hắt hơi vào em ạ.',m:'Đó là chúc phúc của lợn. Lau bằng khăn.'},
   {a:'steal',s:'oink',n:'Lợn ngậm lấy cái bàn chải, chạy nhẹ một vòng quanh chuồng như khoe chiến lợi phẩm.',b:'Sếp ơi, nó lấy dụng cụ của em ạ!',m:'Vậy anh bắt nó đưa lại, bằng thái độ chuyên nghiệp.'},
   {a:'nap',s:'purr',n:'Lợn khoan khoái nhắm mắt, ngáy khò khò giữa lúc đang được chà lưng.',b:'Dạ, nó ngủ rồi ạ. Em có nên dừng không ạ?',m:'Tuyệt đối không. Spa cho người ngủ là cao cấp nhất.'}],
  after:[[['boss','Spa xong lợn bóng mượt hơn cả tóc em ạ.','smile'],['me','Tóc anh không cần so. Cái đó là bi kịch khác.']],
   [['boss','Dạ lợn thích lắm, nó còn thơm mùi bùn mới ạ.'],['me','Thơm hơn anh. Ghi vào đánh giá.']],
   [['boss','Em xin được chụp ảnh với lợn làm kỷ niệm ạ.','smile'],['me','Chụp. Ảnh sẽ treo ở phòng họp để nhắc anh khiêm tốn.']],
   [['boss','Em xin lỗi vì bùn bắn lên áo sếp ạ.','tired'],['me','Áo tôi sạch. Bùn chỉ bắn lên người anh.']]],
  end:['Mai spa tiếp. Lợn đã đặt lịch cho anh.','Anh làm tốt, lợn khen. Đừng sung sướng quá.','Về chỗ tắm đi. Mùi spa bám lâu lắm.']},
 cat:{nm:'mèo',
  open:['Cắt tỉa lông cho mèo. Mục tiêu là gọn gàng, không biến nó thành cây chổi.','Mèo đến làm đẹp. Anh làm nhẹ, nói nhỏ, và đừng làm nó nổi giận.','{boss}, anh cắt tỉa cho mèo. Nó khó chiều, nhưng anh còn khó chiều hơn.','Mèo cần chải lông và cắt móng. Anh đứng đúng chỗ, đeo găng dày.'],
  pairs:[[['boss','Mèo nhìn em kiểu... đánh giá chất lượng dịch vụ ạ.','shock'],['me','Cứ làm tốt. Nó chấm điểm cả anh lẫn tôi.']],
   [['boss','Cái kéo này nhỏ quá, em lo cắt nhầm ạ.'],['me','Nhỏ thì nhẹ tay. Lớn thì anh cũng chưa dám dùng.']],
   [['boss','Mèo kêu meo meo ạ. Em hiểu là nó khen em.','smile'],['me','Hay là nó đòi anh dừng.']],
   [['boss','Em chải lông thì nó ngửa bụng ạ.'],['me','Đừng vuốt bụng. Cái bẫy cổ điển.','shock']],
   [['boss','Lông bay vào mũi em ạ... hắt xì!','tired'],['me','Hắt xì xong thì làm tiếp. Mèo không chờ ai.']],
   [['boss','Em xin phép gọi nó là "bé" cho thân thiện ạ.'],['me','Gọi gì cũng được, miễn mèo không đổi ý.']]],
  tail:['Làm xong thì cho ăn cá khô. Phần thưởng của mèo, không phải của anh.','Mèo hài lòng thì trả công bằng một tiếng gừ.','Cẩn thận móng. Móng mèo nhớ lâu.'],
  inc:[{a:'hiss',s:'hiss',n:'Mèo xù lông, rít lên một tiếng làm cái kéo trong tay sếp cũ rơi xuống bàn.',b:'Dạ em xin lỗi, tại nó kêu to quá ạ!',m:'Xin lỗi nó, đừng xin lỗi tôi.'},
   {a:'arch',s:'purr',n:'Mèo uốn cong lưng, duỗi dài, rồi ngáp một cái như vừa nghe một bài giảng chán.',b:'Dạ... nó ngáp em ạ.',m:'Đừng tự ái. Nó ngáp cả tôi.'},
   {a:'lick',s:'purr',n:'Mèo liếm chân, rồi liếm luôn chỗ lông vừa được tỉa, như tự chấm điểm.',b:'Dạ nó đang... đánh giá kết quả ạ.',m:'Mèo chấm khắt khe hơn cả tôi. Cố lên.'},
   {a:'jump',s:'meow',n:'Mèo nhảy phốc khỏi bàn, chạy một vòng rồi chui tọt xuống gầm tủ.',b:'Dạ... em có nên chui theo ạ?',m:'Không. Anh đợi nó tự ra, hoặc đợi thêm ba tiếng.'}],
  after:[[['boss','Lông mèo mượt như lụa ạ. Em thấy mình có tay nghề thiên bẩm.','smile'],['me','Thiên bẩm làm phiền thiên hạ. Nhưng được.']],
   [['boss','Mèo cọ vào chân em một cái rồi đi. Em xúc động lắm ạ.','smile'],['me','Đó là chữ ký. Hóa đơn tôi gửi sau.']],
   [['boss','Em xin lỗi vì cắt hơi ngắn ạ.','tired'],['me','Ngắn thì gọi là phong cách. Mèo không phản đối.']],
   [['boss','Em nghĩ mình hợp nghề thợ làm đẹp cho mèo ạ.'],['me','Anh hợp nhiều nghề. Tiếc là ở đây không ai tuyển.']]],
  end:['Mai chải lông tiếp. Mèo đã đặt lịch.','Anh làm tạm được. Lần sau đừng làm nó hoảng.','Về chỗ. Lông mèo còn dính đầy áo kìa.']},
 review:{nm:'cuộc họp',
  open:['Mời cả phòng ngồi. Hôm nay kiểm điểm anh {boss} vì một lỗi nhỏ mà tôi nhìn thấy rất to.','Họp khẩn. Nội dung: tại sao tờ giấy chưa in lại bị in hai lần.','{boss}, đứng lên. Phòng họp cần một người để mọi người tập trung nhìn.','Chúng ta họp rút kinh nghiệm. Kinh nghiệm của anh trước, kinh nghiệm của cả phòng sau.'],
  pairs:[[['boss','Dạ em xin nhận lỗi, và nhận cả lỗi của người khác nếu cần ạ.'],['x1','Anh đừng nhận hộ em, em đang nợ nhiều rồi!','shock']],
   [['x2','Sếp ơi, anh {boss} bị kiểm điểm vì chuyện gì ạ?'],['me','Vì chuyện... tôi chưa nghĩ ra. Cứ ghi là vì tinh thần.']],
   [['boss','Em có chuẩn bị bản kiểm điểm bốn trang, có mục lục ạ.'],['me','Mục lục có mục "xin nghỉ việc" không?'],['boss','Dạ có, ở trang cuối ạ.','tired']],
   [['x3','Em xin phép đi pha trà ạ. Họp lâu quá rồi.'],['me','Pha xong thì ngồi lại. Trà không phải lý do để thoát.']],
   [['x1','Em thấy anh {boss} làm việc chăm lắm, sao phải kiểm điểm ạ?'],['me','Chăm thì kiểm điểm cho chăm hơn.']],
   [['boss','Thưa sếp, em xin được phản biện ạ.'],['me','Phản biện thì ghi nhận. Ghi nhận là một chuyện, chấp nhận là chuyện khác.']]],
  tail:['Biên bản họp phải có chữ ký. Chữ ký của anh, và nước mắt tùy chọn.','Ai cũng phát biểu một câu. Câu dài hơn mười chữ thì phải kèm số liệu.','Họp xong ai cũng rút kinh nghiệm, trừ tôi.'],
  inc:[{a:'laugh',s:'notify',n:'Chị Lan bật cười rồi che miệng bằng bản kiểm điểm.',b:'Dạ... em xin lỗi vì đã làm chị cười ạ.',m:'Cười trong họp phải xin phép. Chị Lan, nộp phạt.'},
   {a:'yawn',s:'sigh',n:'Anh Bảo ngáp một cái dài, cái ghế dưới anh kêu kẽo kẹt theo.',b:'Dạ, anh Bảo buồn ngủ ạ.',m:'Chuyên gia bảo vệ giấc ngủ đang làm việc. Cứ để anh ấy ngáp.'},
   {a:'phone',s:'phone',n:'Điện thoại cô Thủy reo giữa cuộc họp, chuông vang cả phòng.',b:'Dạ... chắc là điện thoại khẩn ạ.',m:'Nhạc chuông gì mà vui vậy? Tắt đi, rồi cho tôi bản sao.'},
   {a:'clap',s:'click',n:'Ai đó vỗ tay một cái nhầm lúc, cả phòng quay lại nhìn.',b:'Dạ... em xin hiểu đó là sự ủng hộ ạ.',m:'Đó là sự hiểu lầm. Nhưng tôi sẽ ghi vào biên bản.'}],
  after:[[['boss','Em đã hát xong và chống đẩy mười cái. Cái thứ sáu là do em tưởng tượng.'],['me','Tốt. Giờ khóc hu hu đúng ba giây để cuộc họp có cảm xúc.']],
   [['x2','Cuộc họp này có làm bữa trưa muộn không ạ?'],['me','Có. Nhưng tinh thần đồng đội đủ no rồi.']],
   [['boss','Dạ từ mai em sẽ kiểm tra chính tả bằng cả hai mắt ạ.','smile'],['me','Một mắt thôi. Mắt kia dành cho tôi.']],
   [['x3','Em xin phép đề xuất kiểm điểm cả sếp ạ.','shock'],['me','Đề xuất đã nhận. Đã bị tiêu hủy.']]],
  end:['Họp kết thúc. Biên bản gửi lại trong vòng một giờ, tôi sẽ không đọc.','Tan họp. Nhớ rút kinh nghiệm, nhất là kinh nghiệm của người khác.','Giải tán. Ai nói "họp" lần nữa trong hôm nay sẽ phải làm chủ trì.']}
};
const CB=[
 c=>c.rej>0?`{boss}, anh còn nhớ ${c.rej} lần xin nghỉ việc chứ? Hôm nay anh chưa xin lần nào, tôi mừng.`:null,
 c=>c.broke>=2?`Anh đã làm vỡ ${c.broke} món rồi. Lần này đừng làm tròn con số.`:null,
 c=>c.wd===0?'Thứ Hai mà anh còn tỉnh táo, tôi thấy lạ.':null,
 c=>c.wd===4?'Thứ Sáu, ai cũng muốn về sớm. Anh thì không, tôi biết.':null,
 c=>c.hour>=15?`Đã ${c.hour} giờ rồi mà ca làm còn dài.`:null,
 c=>c.n>=2?`Lần thứ ${c.n} làm việc này rồi. Anh quen tay chưa?`:null,
 c=>c.mad>=65?'Mặt anh đỏ lên rồi đấy. Tức thì ghi vào sổ, đừng ghi lên mặt.':null,
 c=>c.loy>=70?'Hôm nay anh ít cãi hẳn. Tôi nghi ngờ.':null,
 c=>c.last?`Lần trước ${c.last}, anh nhớ không?`:null
];
const CBR=['Dạ, em nhớ ạ.','Dạ... em không dám quên ạ.','Dạ, em đang cố ạ.','Thật ra em quên rồi, nhưng em sẽ nói là em nhớ ạ.'];
const rnd=a=>a[Math.floor(Math.random()*a.length)];
// Chọn phần tử chưa dùng gần đây (nhớ trong mem.used[khóa])
export function fresh(pool,key,mem){
 const u=(mem.used[key]=mem.used[key]||[]),keep=Math.min(pool.length-1,Math.max(1,Math.floor(pool.length*.7)));
 let ok=pool.map((_,i)=>i).filter(i=>!u.includes(i));if(!ok.length)ok=pool.map((_,i)=>i);
 const i=rnd(ok);u.push(i);while(u.length>keep)u.shift();return pool[i];
}
export const newMem=()=>({used:{},n:{},last:''});
const fx=(s,c)=>s.replaceAll('{boss}',c.boss).replaceAll('{me}',c.me).replaceAll('{nm}',c.nm||'').replaceAll('{n}',c.n);
// Ngữ cảnh -> danh sách lượt nói. kind: loại cảnh. phase: 'brief' hoặc 'finish'.
export function gen(kind,phase,c){
 const D=DLG[kind];if(!D)return null;const m=c.mem;c.nm=D.nm;
 c.n=(m.n[kind]||0)+(phase=='brief'?1:0);if(phase=='brief')m.n[kind]=c.n;
 const out=[];const L=(w,t,e)=>out.push(e?[w,fx(t,c),e]:[w,fx(t,c)]);
 const addPair=(pool,key)=>fresh(pool,key,m).forEach(l=>L(l[0],l[1],l[2]));
 if(phase=='brief'){
  L('me',fresh(D.open,kind+'.open',m));
  const useCb=Math.random()<.5,cbs=CB.map(f=>f(c)).filter(Boolean);
  if(useCb&&cbs.length){L('me',fresh(cbs,'cb',m));L('boss',rnd(CBR),'tired')}
  addPair(D.pairs,kind+'.pairs');
  if(Math.random()<.6)addPair(D.pairs,kind+'.pairs');
  if(Math.random()<.5)L('me',fresh(D.tail,kind+'.tail',m));
 }else{
  const inc=fresh(D.inc,kind+'.inc',m);
  out.push({inc:{a:inc.a,s:inc.s,n:fx(inc.n,c)}});
  L('boss',inc.b,'shock');L('me',inc.m);if(inc.b2)L('boss',inc.b2,'tired');
  m.last=fx(inc.n,c).replace(/\.$/,'').replace(/^(\S+)/,(w)=>w.toLowerCase());
  addPair(D.after,kind+'.after');
  if(Math.random()<.55)L('me',fresh(D.end,kind+'.end',m));
 }
 return out;
}
