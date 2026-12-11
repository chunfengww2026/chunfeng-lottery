/* jc-reco-data.js —— 竞彩【推荐串】存档数据（程序生成，勿手改）
   ⚠️ 这是【数据】不是代码；计算逻辑在 jc-reco-archive.js 里。
   每期把「当时那一串推荐」原样存下来；比赛打完后由 jc-reco-build.mjs
   回填终场比分与红黑。窗口：比赛时间前后 36 小时。
   rows[] 字段：code,time,league,home,away,pick,label,type,odds,conf,score,hit,result
   batches[].verdict：红 / 黑 / （空 = 还有比赛没打完） */
const JC_RECO_DATA = {
 "updated": "2026-12-11 18:47",
 "note": "竞彩推荐串存档（程序生成，勿手改）",
 "batches": [
  {
   "at": "2026-12-11 18:47",
   "min": 58,
   "rows": [
    {
     "code": "周六008",
     "time": "2026-12-12 22:30",
     "league": "德甲",
     "home": "多特蒙德",
     "away": "奥格斯堡",
     "pick": "home",
     "label": "主胜",
     "type": "three",
     "odds": 1.53,
     "conf": 66.7,
     "score": "",
     "hit": null,
     "result": ""
    },
    {
     "code": "周六013",
     "time": "2026-12-13 00:15",
     "league": "法甲",
     "home": "巴黎圣曼",
     "away": "巴黎FC",
     "pick": "home",
     "label": "主胜",
     "type": "three",
     "odds": 1.42,
     "conf": 65.4,
     "score": "",
     "hit": null,
     "result": ""
    },
    {
     "code": "周六015",
     "time": "2026-12-13 01:30",
     "league": "英超",
     "home": "曼城",
     "away": "切尔西",
     "pick": "home",
     "label": "主胜",
     "type": "three",
     "odds": 1.62,
     "conf": 58.4,
     "score": "",
     "hit": null,
     "result": ""
    },
    {
     "code": "周六018",
     "time": "2026-12-13 03:45",
     "league": "意甲",
     "home": "科莫",
     "away": "博洛尼亚",
     "pick": "home",
     "label": "主胜",
     "type": "three",
     "odds": 1.57,
     "conf": 60,
     "score": "",
     "hit": null,
     "result": ""
    },
    {
     "code": "周六019",
     "time": "2026-12-13 04:30",
     "league": "葡超",
     "home": "吉维森特",
     "away": "里斯本",
     "pick": "away",
     "label": "客胜",
     "type": "three",
     "odds": 1.7,
     "conf": 59.1,
     "score": "",
     "hit": null,
     "result": ""
    },
    {
     "code": "周日006",
     "time": "2026-12-13 21:00",
     "league": "西甲",
     "home": "马竞",
     "away": "巴伦西亚",
     "pick": "home",
     "label": "主胜",
     "type": "three",
     "odds": 1.3,
     "conf": 72.9,
     "score": "",
     "hit": null,
     "result": ""
    }
   ],
   "hit": null,
   "miss": null,
   "pending": 6,
   "verdict": ""
  }
 ]
};
