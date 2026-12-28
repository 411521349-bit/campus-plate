// Written every week by scripts/update-prices.mjs (GitHub Actions). Do not edit by hand.
// factor = how much each vegetable or fruit shelf price in _ingredients.mjs moves with this week's wholesale market.
export const LIVE={
 "updated": "2026-12-28",
 "checked": "2026-12-28",
 "window": [
  "2026-12-21",
  "2026-12-27"
 ],
 "source": "MOA wholesale market trades (農產品交易行情)",
 "notes": [
  "mushroom: no trades"
 ],
 "items": {
  "cabbage": {
   "factor": 1.3,
   "now": 27.6,
   "now_kg": 3760791,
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
   "now_kg": 720998,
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
   "now_kg": 814995,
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
   "now_kg": 202876,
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
   "now_kg": 431083,
   "ref": 23.7,
   "ref_kg": 460980,
   "base_date": "2026-12-14",
   "crops": [
    "洋蔥-進口",
    "洋蔥-本產"
   ]
  },
  "spinach": {
   "factor": 1.31,
   "now": 55.1,
   "now_kg": 423829,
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
   "now_kg": 260885,
   "ref": 19.8,
   "ref_kg": 470473,
   "base_date": "2026-11",
   "crops": [
    "胡瓜-黑刺",
    "胡瓜-改良種"
   ]
  },
  "bok_choy": {
   "factor": 0.82,
   "now": 30.2,
   "now_kg": 876776,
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
   "now": 33.4,
   "now_kg": 531034,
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
   "now_kg": 1614621,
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
   "factor": 1.01,
   "now": 46.9,
   "now_kg": 220178,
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
   "factor": 1.08,
   "now": 24.7,
   "now_kg": 528485,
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
   "now_kg": 427575,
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
   "now_kg": 567928,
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
   "now": 43.8,
   "now_kg": 483877,
   "ref": 29.9,
   "ref_kg": 727490,
   "base_date": "2026-12",
   "crops": [
    "青花苔",
    "青花苔-進口",
    "青花苔-青花筍"
   ]
  }
 }
};
