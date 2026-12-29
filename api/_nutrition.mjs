// Nutrition per 100 g of raw food as [kcal, protein g, fat g, carbs g, TFDA code, edible share if the pack price weight includes bone].
// Source: Taiwan Food and Drug Administration, Food Composition Database (衛生福利部食品藥物管理署 食品營養成分資料集,
// https://data.gov.tw/dataset/8543, open government data licence 1.0), read on 29 December 2026. The code finds the exact entry.
export const TFDA={
 chicken_breast:[117,23.3,1.9,0.6,'I0402402'], chicken_thigh:[196,14.4,14.9,1.7,'I0404102'], chicken_wings:[226,18.1,16.4,0,'I04061',0.552],
 pork_loin:[212,19.2,14.4,0,'I0304101'], pork_belly:[360,14.9,32.9,0.5,'I0308101'], ground_pork:[205,18.5,14,0,'I0310402'],
 beef:[120,20.3,3.7,0.9,'I0110103'], salmon:[221,20.2,14.9,0,'J04024'], shrimp:[99,21.3,0.9,0,'J21009'], fish_fillet:[110,18.2,3.6,2.5,'J0412002'],
 eggs:[135,12.7,8.9,1.6,'K01001'], eggs_premium:[135,12.7,8.9,1.6,'K01001'], tofu:[79,6.9,4.6,2.7,'R4701301'], firm_tofu:[96,9.6,5.5,1.9,'R4700902'],
 soy_milk:[35,3.6,1.9,0.7,'H1150201'], edamame:[135,12.5,6.1,9.8,'H1100301'], lentils:[343,25.3,2.1,58.3,'H1505101'],
 cabbage:[23,1.3,0.1,4.8,'E30001'], carrot:[39,1.1,0.1,8.9,'E02001'], tomato:[19,0.7,0.1,4,'E7400101'], potato:[70,2.3,0,14.9,'B0700202'],
 onion:[42,1,0.2,9.5,'E2400301'], spinach:[18,2.2,0.3,2.4,'E5000101'], cucumber:[15,0.8,0.1,3.1,'E6400201'], mushroom:[39,3,0.1,7.6,'G08001'],
 bok_choy:[13,1.2,0.1,2.2,'E3201202'], lettuce:[17,1.6,0.4,2.5,'E5300201'], daikon:[18,0.5,0.1,3.9,'E04001'], loofah:[19,1.1,0.1,3.9,'E6800101'],
 enoki:[37,2.6,0.3,7.2,'G1600101'], king_oyster:[41,2.7,0.2,8.3,'G13002'], pumpkin:[74,1.9,0.2,17.3,'E63001'], broccoli:[38,3.4,0.4,6.5,'E5800402'],
 garlic:[122,6.7,0.2,26.4,'E2100101'], ginger:[53,1.1,0.5,11.7,'E1900103'], sweet_potato:[121,1.3,0.2,27.8,'B0400601'],
 banana:[85,1.5,0.1,22.1,'D08001'], apple:[49,0.2,0.1,13.1,'D3200404'],
 white_rice:[354,7,0.7,77.8,'A05002'], brown_rice:[364,7.4,2.3,76.6,'A05013'], noodles_thin:[350,11.6,1.5,72.5,'R2000101'], noodles_egg:[350,11.6,1.5,72.5,'R2000101'],
 pasta:[359,13.8,1.4,72.6,'R2000401'], oats:[393,12.3,9.7,64.1,'A0810101'], bread:[289,9.5,6.3,48.6,'Q1000101'],
 milk:[63,3.1,3.6,4.8,'L01021'], cooking_oil:[884,0,100,0,'M2500101'], olive_oil:[884,0,100,0,'M2700101'], soy_sauce:[90,7.8,0,14.7,'P0700101'],
};
// Not in the database: ground beef and Greek yogurt. They keep the food exchange table in _ingredients.mjs.
