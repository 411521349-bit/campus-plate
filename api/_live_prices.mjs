// Written every week by scripts/update-prices.mjs (GitHub Actions). Do not edit by hand.
// factor = how much each vegetable or fruit shelf price in _ingredients.mjs moves with this week's wholesale market.
// retail = the official retail price index for everything else (index) and, for eggs, this week's farm price (factor).
export const LIVE={
 "updated": "2026-12-29",
 "checked": "2026-12-29",
 "window": [
  "2026-12-22",
  "2026-12-28"
 ],
 "source": "MOA wholesale market trades (農產品交易行情)",
 "notes": [
  "FamilyMart food safety site not read: HTTP 403",
  "mushroom: no trades"
 ],
 "items": {
  "cabbage": {
   "factor": 1.3,
   "now": 27.6,
   "now_kg": 3731759,
   "ref": 18.4,
   "ref_kg": 3964452,
   "base_date": "2026-12-14",
   "crops": [
    "甘藍-初秋",
    "甘藍-改良尖",
    "甘藍-改良種"
   ]
  },
  "carrot": {
   "factor": 0.96,
   "now": 26.1,
   "now_kg": 718204,
   "ref": 28.1,
   "ref_kg": 558271,
   "base_date": "2026-11",
   "crops": [
    "胡蘿蔔-清洗",
    "胡蘿蔔-未洗"
   ]
  },
  "tomato": {
   "factor": 0.89,
   "now": 24.5,
   "now_kg": 802874,
   "ref": 29.9,
   "ref_kg": 1030279,
   "base_date": "2026-12",
   "crops": [
    "番茄-牛番茄"
   ]
  },
  "potato": {
   "factor": 1.28,
   "now": 37,
   "now_kg": 202204,
   "ref": 25.3,
   "ref_kg": 434004,
   "base_date": "2026-09",
   "crops": [
    "馬鈴薯-本產",
    "馬鈴薯-進口"
   ]
  },
  "onion": {
   "factor": 1.04,
   "now": 25.1,
   "now_kg": 428383,
   "ref": 23.7,
   "ref_kg": 460980,
   "base_date": "2026-12-14",
   "crops": [
    "洋蔥-進口",
    "洋蔥-本產"
   ]
  },
  "spinach": {
   "factor": 1.32,
   "now": 56,
   "now_kg": 415359,
   "ref": 36.4,
   "ref_kg": 580941,
   "base_date": "2026-12",
   "crops": [
    "菠菜-圓葉",
    "菠菜-角葉",
    "菠菜-甜菠菜"
   ]
  },
  "cucumber": {
   "factor": 1.31,
   "now": 30,
   "now_kg": 255660,
   "ref": 19.8,
   "ref_kg": 470473,
   "base_date": "2026-11",
   "crops": [
    "胡瓜-黑刺",
    "胡瓜-改良種"
   ]
  },
  "bok_choy": {
   "factor": 0.83,
   "now": 30.6,
   "now_kg": 867284,
   "ref": 43.2,
   "ref_kg": 836728,
   "base_date": "2026-11",
   "crops": [
    "小白菜-蚵仔白",
    "青江白菜-小梗",
    "小白菜-土白菜"
   ]
  },
  "lettuce": {
   "factor": 0.84,
   "now": 33.3,
   "now_kg": 530568,
   "ref": 45.6,
   "ref_kg": 474957,
   "base_date": "2026-11",
   "crops": [
    "萵苣菜-油麥菜",
    "萵苣菜-結球萵",
    "萵苣菜-本島圓葉"
   ]
  },
  "daikon": {
   "factor": 0.96,
   "now": 12.3,
   "now_kg": 1603765,
   "ref": 13.2,
   "ref_kg": 1601812,
   "base_date": "2026-11",
   "crops": [
    "蘿蔔-矸仔",
    "蘿蔔-進口",
    "蘿蔔-白玉蘿蔔"
   ]
  },
  "loofah": {
   "factor": 1.02,
   "now": 48.3,
   "now_kg": 214220,
   "ref": 46.5,
   "ref_kg": 312500,
   "base_date": "2026-11",
   "crops": [
    "絲瓜",
    "絲瓜-角瓜",
    "絲瓜-其他"
   ]
  },
  "enoki": {
   "factor": 0.84,
   "now": 26.6,
   "now_kg": 84277,
   "ref": 36.4,
   "ref_kg": 41589,
   "base_date": "2026-09",
   "crops": [
    "金絲菇-金針菇",
    "金絲菇-盒裝"
   ]
  },
  "king_oyster": {
   "factor": 0.92,
   "now": 66.8,
   "now_kg": 88934,
   "ref": 76.9,
   "ref_kg": 73671,
   "base_date": "2026-11",
   "crops": [
    "杏鮑菇",
    "杏鮑菇-盒裝",
    "杏鮑菇-其他"
   ]
  },
  "pumpkin": {
   "factor": 1.09,
   "now": 24.8,
   "now_kg": 524210,
   "ref": 21.7,
   "ref_kg": 623640,
   "base_date": "2026-12-20",
   "crops": [
    "南瓜-木瓜型 阿成",
    "南瓜-青如意",
    "南瓜-進口 栗子"
   ]
  },
  "sweet_potato": {
   "factor": 1.19,
   "now": 20.1,
   "now_kg": 425164,
   "ref": 15.3,
   "ref_kg": 820042,
   "base_date": "2026-09",
   "crops": [
    "甘薯-臺農57號",
    "甘薯-臺農66號",
    "甘薯-其他"
   ]
  },
  "banana": {
   "factor": 1.36,
   "now": 43.9,
   "now_kg": 567828,
   "ref": 27.3,
   "ref_kg": 740385,
   "base_date": "2026-10",
   "crops": [
    "香蕉",
    "香蕉-芭蕉紅芭蕉",
    "香蕉-越旦"
   ]
  },
  "broccoli": {
   "factor": 1.28,
   "now": 44.1,
   "now_kg": 472649,
   "ref": 29.9,
   "ref_kg": 727490,
   "base_date": "2026-12",
   "crops": [
    "青花苔",
    "青花苔-進口",
    "青花苔-青花筍"
   ]
  }
 },
 "retail": {
  "month": "2026-11",
  "checked": "2026-12-29",
  "source": "DGBAS consumer price index by item group (主計總處 消費者物價項目群指數); eggs also MOA farm price (農業部 家禽交易行情)",
  "items": {
   "white_rice": {
    "index": 1,
    "base": 110.96,
    "now": 110.96,
    "group": "1米",
    "base_date": "2026-12-14"
   },
   "brown_rice": {
    "index": 1.016,
    "base": 109.22,
    "now": 110.96,
    "group": "1米",
    "base_date": "2026"
   },
   "noodles_egg": {
    "index": 1,
    "base": 112.45,
    "now": 112.45,
    "group": "5麵條",
    "base_date": "2026-12-14"
   },
   "noodles_thin": {
    "index": 1,
    "base": 112.45,
    "now": 112.45,
    "group": "5麵條",
    "base_date": "2026-12-14"
   },
   "pasta": {
    "index": 1.011,
    "base": 111.26,
    "now": 112.45,
    "group": "5麵條",
    "base_date": "2026"
   },
   "bread": {
    "index": 1,
    "base": 122.86,
    "now": 122.86,
    "group": "6麵包",
    "base_date": "2026-12-14"
   },
   "oats": {
    "index": 1,
    "base": 115.04,
    "now": 115.04,
    "group": "8麥片(粉)",
    "base_date": "2026-11"
   },
   "pork_loin": {
    "index": 1,
    "base": 133.04,
    "now": 133.04,
    "group": "11豬肉",
    "base_date": "2026-12"
   },
   "pork_belly": {
    "index": 1,
    "base": 133.04,
    "now": 133.04,
    "group": "11豬肉",
    "base_date": "2026-12"
   },
   "ground_pork": {
    "index": 1,
    "base": 133.04,
    "now": 133.04,
    "group": "11豬肉",
    "base_date": "2026-12-14"
   },
   "beef": {
    "index": 1,
    "base": 129.61,
    "now": 129.61,
    "group": "13牛肉、牛內臟",
    "base_date": "2026-12"
   },
   "ground_beef": {
    "index": 1,
    "base": 129.61,
    "now": 129.61,
    "group": "13牛肉、牛內臟",
    "base_date": "2026-12"
   },
   "chicken_breast": {
    "index": 1,
    "base": 114.62,
    "now": 114.62,
    "group": "15雞肉",
    "base_date": "2026-12-14"
   },
   "chicken_thigh": {
    "index": 0.992,
    "base": 115.54,
    "now": 114.62,
    "group": "15雞肉",
    "base_date": "2026-07"
   },
   "chicken_wings": {
    "index": 1,
    "base": 114.62,
    "now": 114.62,
    "group": "15雞肉",
    "base_date": "2026-12"
   },
   "eggs": {
    "index": 1,
    "base": 131.96,
    "now": 131.96,
    "group": "20雞蛋",
    "base_date": "2026-12-14",
    "factor": 1.003,
    "farm": "2026-12-28",
    "farm_now": 42.5,
    "farm_then": 42.2
   },
   "eggs_premium": {
    "index": 1,
    "base": 131.96,
    "now": 131.96,
    "group": "20雞蛋",
    "base_date": "2026-12-14",
    "factor": 1.003,
    "farm": "2026-12-28",
    "farm_now": 42.5,
    "farm_then": 42.2
   },
   "fish_fillet": {
    "index": 1.007,
    "base": 117.22,
    "now": 118.07,
    "group": "26吳郭魚",
    "base_date": "2026"
   },
   "salmon": {
    "index": 1.015,
    "base": 131.32,
    "now": 133.3,
    "group": "30鮭魚",
    "base_date": "2026"
   },
   "shrimp": {
    "index": 0.996,
    "base": 110.43,
    "now": 109.96,
    "group": "38蝦蟹類",
    "base_date": "2026"
   },
   "garlic": {
    "index": 1.019,
    "base": 90.24,
    "now": 91.92,
    "group": "54蒜頭",
    "base_date": "2026"
   },
   "ginger": {
    "index": 1.543,
    "base": 107.01,
    "now": 165.07,
    "group": "57薑",
    "base_date": "2025"
   },
   "mushroom": {
    "index": 1,
    "base": 121.29,
    "now": 121.29,
    "group": "87菇類",
    "base_date": "2026-12-14"
   },
   "lentils": {
    "index": 1,
    "base": 121.8,
    "now": 121.8,
    "group": "92乾豆(花生、紅豆、綠豆等)",
    "base_date": "2026-12"
   },
   "edamame": {
    "index": 0.991,
    "base": 121.87,
    "now": 120.77,
    "group": "93豆類製品",
    "base_date": "2026-10"
   },
   "tofu": {
    "index": 1,
    "base": 120.77,
    "now": 120.77,
    "group": "93豆類製品",
    "base_date": "2026-12-14"
   },
   "firm_tofu": {
    "index": 1,
    "base": 120.77,
    "now": 120.77,
    "group": "93豆類製品",
    "base_date": "2026-12-20"
   },
   "soy_milk": {
    "index": 1,
    "base": 120.77,
    "now": 120.77,
    "group": "93豆類製品",
    "base_date": "2026-12-14"
   },
   "apple": {
    "index": 1.024,
    "base": 124.22,
    "now": 127.18,
    "group": "115蘋果",
    "base_date": "2026-09"
   },
   "milk": {
    "index": 1,
    "base": 104.75,
    "now": 104.75,
    "group": "121鮮奶",
    "base_date": "2026-12-14"
   },
   "greek_yogurt": {
    "index": 0.998,
    "base": 109.27,
    "now": 109.06,
    "group": "123發酵乳及優格",
    "base_date": "2026-10"
   },
   "cooking_oil": {
    "index": 1,
    "base": 123.38,
    "now": 123.38,
    "group": "126沙拉油、調理油",
    "base_date": "2026-12"
   },
   "olive_oil": {
    "index": 1.01,
    "base": 124.12,
    "now": 125.33,
    "group": "127其他食用油(橄欖油、葵花籽油、葡萄籽油等)",
    "base_date": "2026"
   },
   "soy_sauce": {
    "index": 0.997,
    "base": 106.16,
    "now": 105.82,
    "group": "129醬油",
    "base_date": "2026"
   }
  }
 },
 "ready": {
  "checked": "2026-12-29",
  "source": "7-Eleven food list and FamilyMart food safety site",
  "items": {
   "r_corn": {
    "price": 49,
    "kcal": 264
   },
   "r_dumplings": {
    "price": 59
   },
   "r_fit_box": {
    "price": 99
   },
   "r_garlic_box": {
    "price": 99,
    "kcal": 374
   },
   "r_chicken_rice": {
    "price": 99,
    "kcal": 639
   },
   "r_curry": {
    "price": 89,
    "kcal": 653
   },
   "r_tofu_noodles": {
    "price": 89,
    "kcal": 470
   }
  }
 }
};
