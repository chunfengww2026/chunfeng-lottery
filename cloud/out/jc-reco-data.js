/* jc-reco-data.js —— 竞彩【推荐串】存档数据（程序生成，勿手改）
   ⚠️ 这是【数据】不是代码；计算逻辑在 jc-reco-archive.js 里。
   每期把「当时那一串推荐」原样存下来；比赛打完后由 jc-reco-build.mjs
   回填终场比分与红黑。窗口：比赛时间前后 36 小时。
   rows[] 字段：code,time,league,home,away,pick,label,type,odds,conf,score,hit,result
   batches[].verdict：红 / 黑 / （空 = 还有比赛没打完） */
const JC_RECO_DATA = {
 "updated": "2026-12-13 16:12",
 "note": "竞彩推荐串存档（程序生成，勿手改）",
 "batches": [
  {
   "at": "2026-12-13 16:12",
   "min": 58,
   "rows": [
    {
     "code": "周日006",
     "time": "2026-12-13 21:00",
     "league": "西甲",
     "home": "马竞",
     "away": "巴伦西亚",
     "pick": "home",
     "label": "主胜",
     "type": "three",
     "odds": 1.42,
     "conf": 70.5,
     "score": "",
     "hit": null,
     "result": ""
    },
    {
     "code": "周日008",
     "time": "2026-12-13 22:00",
     "league": "英超",
     "home": "阿森纳",
     "away": "伯恩茅斯",
     "pick": "home",
     "label": "主胜",
     "type": "three",
     "odds": 1.62,
     "conf": 60.6,
     "score": "",
     "hit": null,
     "result": ""
    },
    {
     "code": "周日016",
     "time": "2026-12-14 00:30",
     "league": "德甲",
     "home": "霍芬海姆",
     "away": "拜仁",
     "pick": "away",
     "label": "客胜",
     "type": "three",
     "odds": 1.85,
     "conf": 63.6,
     "score": "",
     "hit": null,
     "result": ""
    },
    {
     "code": "周一002",
     "time": "2026-12-15 03:45",
     "league": "意甲",
     "home": "尤文图斯",
     "away": "蒙扎",
     "pick": "home",
     "label": "主胜",
     "type": "three",
     "odds": 1.4,
     "conf": 70.5,
     "score": "",
     "hit": null,
     "result": ""
    },
    {
     "code": "周一006",
     "time": "2026-12-15 04:15",
     "league": "葡超",
     "home": "本菲卡",
     "away": "布拉加",
     "pick": "home",
     "label": "主胜",
     "type": "three",
     "odds": 1.45,
     "conf": 66.2,
     "score": "",
     "hit": null,
     "result": ""
    }
   ],
   "hit": null,
   "miss": null,
   "pending": 5,
   "verdict": ""
  }
 ]
};
