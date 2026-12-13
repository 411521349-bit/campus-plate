// Reference retail prices (TWD) gathered from public Taiwanese retailer pages and news reports.
// Only items with a named source are listed. Prices move, so each item carries its own "asOf" note.
// confidence: official = retailer's own page; press = news report quoting the retailer; aggregator = price-comparison site; blog/forum = unverified third party.
export const PRICES = [
  {id:'eggs10',name:'Eggs, 10-pack (budget brands)',zh:'雞蛋 10入（平價品牌）',unit:'per 10 eggs',low:29,high:63,store:'PX Mart (全聯)',asOf:'2026, shelf listing compiled by a blog',confidence:'blog',url:'https://baliman.tw/blog/post/%E5%85%A8%E8%81%AF%E9%9B%9E%E8%9B%8B%E6%8E%A8%E8%96%A6',note:'Premium brands cost 85-128. Egg prices were rising in Nov 2026.'},
  {id:'rice22',name:'White rice, CNS grade 1, 2.2 kg',zh:'白米 一等米 2.2公斤',unit:'per 2.2 kg bag',low:179,high:209,store:'PX Mart (全聯)',asOf:'2026, via FindPrice',confidence:'aggregator',url:'https://www.findprice.com.tw/g/%E5%85%A8%E8%81%AF%E7%99%BD%E7%B1%B3',note:'About NT$80-95 per kg.'},
  {id:'rice2',name:'White rice, grade 2, 2 kg (Guanshan)',zh:'關山鎮農會良質米 二等米 2公斤',unit:'per 2 kg bag',low:125,high:179,store:'PX Mart online shop',asOf:'online shop listing (sale price to regular price)',confidence:'official',url:'https://pxbox.es.pxmart.com.tw/product/172388',note:'Organic Fuli rice 2 kg is NT$255-269.'},
  {id:'cabbage',name:'Cabbage',zh:'高麗菜',unit:'per kg',low:45,high:59,store:'PX Mart (全聯)',asOf:'Feb 2025 promotion (sale price to regular price)',confidence:'press',url:'https://www.ctee.com.tw/news/20250225701816-431401',note:'Market stalls can reach NT$65-70 per jin after storms.'},
  {id:'tomato',name:'Tomatoes (box)',zh:'牛心蕃茄 單盒',unit:'per box',low:49,high:69,store:'PX Mart (全聯)',asOf:'Feb 2025 promotion (sale price to regular price)',confidence:'press',url:'https://www.ctee.com.tw/news/20250225701816-431401',note:''},
  {id:'enoki',name:'Enoki mushrooms, 200 g pack',zh:'金針菇 約200g/包',unit:'per 200 g pack',low:11,high:16,store:'PX Mart (全聯)',asOf:'Sep 2026 promotion (2 packs for NT$22 to regular NT$16)',confidence:'press',url:'https://www.nownews.com/news/6881725',note:''},
  {id:'riceball711',name:'Rice ball (onigiri)',zh:'御飯糰',unit:'each',low:25,high:59,store:'7-ELEVEN',asOf:'official product list; most are NT$39-55',confidence:'official',url:'https://www.7-11.com.tw/freshfoods/1_Ricerolls/index.aspx',note:'Premium ones reach NT$79.'},
  {id:'bento711',name:'Hand-roll bento (握便當)',zh:'握便當',unit:'each',low:59,high:79,store:'7-ELEVEN',asOf:'official product list',confidence:'official',url:'https://www.7-11.com.tw/freshfoods/1_Ricerolls/index.aspx',note:''},
  {id:'teaegg711',name:'Tea egg',zh:'茶葉蛋',unit:'each',low:10,high:13,store:'7-ELEVEN NT$10, FamilyMart NT$13',asOf:'2024 news report; check current price',confidence:'press',url:'https://udn.com/news/story/7270/8026699',note:''},
  {id:'combo_fm',name:'Large bento + 700 ml drink set (全家超級配)',zh:'全家超級配 大便當+大飲料',unit:'per set',low:99,high:109,store:'FamilyMart',asOf:'Mar 2026 promotion',confidence:'press',url:'https://www.nownews.com/news/6795811',note:''},
  {id:'breakfast711',name:'Convenience-store breakfast set',zh:'超商早餐組合',unit:'per set',low:39,high:95,store:'7-ELEVEN',asOf:'Mar-Apr 2026 promotion (rice ball + milk tea NT$39)',confidence:'press',url:'https://www.ettoday.net/news/20260313/3131793.htm',note:'FamilyMart: 2 tea eggs + small coffee NT$39 (Oct-Dec 2026).'},
  {id:'soymilk1l',name:'Unsweetened soy milk, 1 L (convenience store)',zh:'無糖豆漿 1公升（超商）',unit:'per 1 L',low:46,high:46,store:'Convenience stores',asOf:'Jan 2026 forum post, unverified',confidence:'forum',url:'https://disp.cc/b/CVS/hTGs',note:'Forum report, treat as a rough guide.'}
];
export const PRICE_GAPS = ['tofu','chicken breast','pork','fish','bread','noodles','bananas and other fruit'];
export function priceReference(){
  return PRICES.filter(p=>p.confidence!=='forum').map(p=>`${p.name}: NT$${p.low===p.high?p.low:p.low+'-'+p.high} ${p.unit} (${p.store})`).join('; ');
}
