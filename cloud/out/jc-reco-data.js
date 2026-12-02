/* jc-reco-data.js —— 竞彩【推荐串】存档数据（程序生成，勿手改）
   ⚠️ 这是【数据】不是代码；计算逻辑在 jc-reco-archive.js 里。
   每期把「当时那一串推荐」原样存下来；比赛打完后由 jc-reco-build.mjs
   回填终场比分与红黑。窗口：比赛时间前后 36 小时。
   rows[] 字段：code,time,league,home,away,pick,label,type,odds,conf,score,hit,result
   batches[].verdict：红 / 黑 / （空 = 还有比赛没打完） */
const JC_RECO_DATA = {
 "updated": "2026-12-02 20:06",
 "note": "竞彩推荐串存档（程序生成，勿手改）",
 "batches": [
  {
   "at": "2026-12-02 20:06",
   "min": 58,
   "rows": [
    {
     "code": "周三003",
     "time": "2026-12-03 03:30",
     "league": "英超",
     "home": "利物浦",
     "away": "桑德兰",
     "pick": "home",
     "label": "主胜",
     "type": "three",
     "odds": 1.3,
     "conf": 70.3,
     "score": "",
     "hit": null,
     "result": ""
    },
    {
     "code": "周三005",
     "time": "2026-12-03 03:30",
     "league": "英超",
     "home": "切尔西",
     "away": "水晶宫",
     "pick": "home",
     "label": "主胜",
     "type": "three",
     "odds": 1.6,
     "conf": 59.6,
     "score": "",
     "hit": null,
     "result": ""
    },
    {
     "code": "周三006",
     "time": "2026-12-03 03:30",
     "league": "英超",
     "home": "曼城",
     "away": "利兹联",
     "pick": "home",
     "label": "主胜",
     "type": "three",
     "odds": 1.65,
     "conf": 59.6,
     "score": "",
     "hit": null,
     "result": ""
    },
    {
     "code": "周三011",
     "time": "2026-12-03 04:30",
     "league": "西甲",
     "home": "巴萨",
     "away": "马竞",
     "pick": "home",
     "label": "主胜",
     "type": "three",
     "odds": 1.38,
     "conf": 66.7,
     "score": "",
     "hit": null,
     "result": ""
    }
   ],
   "hit": null,
   "miss": null,
   "pending": 4,
   "verdict": ""
  }
 ]
};
