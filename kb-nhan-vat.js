// Nhân vật phụ dùng chung cho các kịch bản. Dùng: ...them('lan','n1',30) rồi nói bằng id 'n1'.
export const LOOK={
 lan:{hs:4,hair:'#2a1a12',gl:0,body:0,h:1,shirt:'#c9302c',skin:'#f6d3b0',top:2,tie:0,beard:0,acc:0},
 bao:{hs:0,hair:'#1a1a1a',gl:0,body:2,h:2,shirt:'#3a4a6a',skin:'#d9a273',top:2,tie:1,beard:1,acc:2},
 thuy:{hs:4,hair:'#6b6b6b',gl:1,body:1,h:0,shirt:'#7a8f5a',skin:'#e8b890',top:1,tie:0,beard:0,acc:0},
 tuan:{hs:5,hair:'#222222',gl:1,body:0,h:1,shirt:'#9fd8f0',skin:'#f1c9a0',top:0,tie:1,beard:0,acc:0}
};
export const WHO={lan:{name:'Chị Lan (kế toán)',pitch:1.2},bao:{name:'Anh Bảo (bảo vệ)',pitch:.8},thuy:{name:'Cô Thủy (tạp vụ)',pitch:1.05},tuan:{name:'Anh Tuấn (nhân sự)',pitch:.95}};
export const them=(k,id,x)=>({do:'npc',add:{id,name:WHO[k].name,x,look:LOOK[k],pitch:WHO[k].pitch}});
