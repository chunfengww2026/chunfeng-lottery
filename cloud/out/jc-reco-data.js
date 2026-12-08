/* jc-reco-data.js —— 竞彩【推荐串】存档数据（程序生成，勿手改）
   ⚠️ 这是【数据】不是代码；计算逻辑在 jc-reco-archive.js 里。
   每期把「当时那一串推荐」原样存下来；比赛打完后由 jc-reco-build.mjs
   回填终场比分与红黑。窗口：比赛时间前后 36 小时。
   rows[] 字段：code,time,league,home,away,pick,label,type,odds,conf,score,hit,result
   batches[].verdict：红 / 黑 / （空 = 还有比赛没打完） */
const JC_RECO_DATA = {
 "updated": "2026-12-08 13:21",
 "note": "竞彩推荐串存档（程序生成，勿手改）",
 "batches": [
  {
   "at": "2026-12-08 13:21",
   "min": 58,
   "rows": [
    {
     "code": "周二001",
     "time": "2026-12-09 01:45",
     "league": "欧冠",
     "home": "比利亚雷",
     "away": "萨巴赫",
     "pick": "home",
     "label": "主胜",
     "type": "three",
     "odds": 1.18,
     "conf": 78.9,
     "score": "",
     "hit": null,
     "result": ""
    },
    {
     "code": "周二005",
     "time": "2026-12-09 04:00",
     "league": "欧冠",
     "home": "拜仁",
     "away": "斯拉维亚",
     "pick": "home",
     "label": "主胜",
     "type": "three",
     "odds": 1.14,
     "conf": 77.9,
     "score": "",
     "hit": null,
     "result": ""
    },
    {
     "code": "周三008",
     "time": "2026-12-10 04:00",
     "league": "欧冠",
     "home": "利物浦",
     "away": "波尔图",
     "pick": "home",
     "label": "主胜",
     "type": "three",
     "odds": 1.5,
     "conf": 60.8,
     "score": "",
     "hit": null,
     "result": ""
    }
   ],
   "hit": null,
   "miss": null,
   "pending": 3,
   "verdict": ""
  }
 ]
};
