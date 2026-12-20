/* jc-reco-data.js —— 竞彩【推荐串】存档数据（程序生成，勿手改）
   ⚠️ 这是【数据】不是代码；计算逻辑在 jc-reco-archive.js 里。
   每期把「当时那一串推荐」原样存下来；比赛打完后由 jc-reco-build.mjs
   回填终场比分与红黑。窗口：比赛时间前后 36 小时。
   rows[] 字段：code,time,league,home,away,pick,label,type,odds,conf,score,hit,result
   batches[].verdict：红 / 黑 / （空 = 还有比赛没打完） */
const JC_RECO_DATA = {
 "updated": "2026-12-20 10:41",
 "note": "竞彩推荐串存档（程序生成，勿手改）",
 "batches": [
  {
   "at": "2026-12-20 10:41",
   "min": 58,
   "rows": [
    {
     "code": "周日002",
     "time": "2026-12-20 19:15",
     "league": "荷甲",
     "home": "奈梅亨",
     "away": "海牙",
     "pick": "home",
     "label": "主胜",
     "type": "three",
     "odds": 1.48,
     "conf": 62.2,
     "score": "",
     "hit": null,
     "result": ""
    },
    {
     "code": "周日004",
     "time": "2026-12-20 21:00",
     "league": "西甲",
     "home": "巴列卡诺",
     "away": "马拉加",
     "pick": "home",
     "label": "主胜",
     "type": "three",
     "odds": 1.57,
     "conf": 59.2,
     "score": "",
     "hit": null,
     "result": ""
    },
    {
     "code": "周日005",
     "time": "2026-12-20 21:45",
     "league": "法国杯",
     "home": "里昂",
     "away": "南锡",
     "pick": "home",
     "label": "主胜",
     "type": "three",
     "odds": 1.33,
     "conf": 71.9,
     "score": "",
     "hit": null,
     "result": ""
    },
    {
     "code": "周日012",
     "time": "2026-12-21 00:30",
     "league": "英超",
     "home": "阿森纳",
     "away": "曼联",
     "pick": "home",
     "label": "主胜",
     "type": "three",
     "odds": 1.4,
     "conf": 65.1,
     "score": "",
     "hit": null,
     "result": ""
    },
    {
     "code": "周一002",
     "time": "2026-12-22 02:45",
     "league": "葡超",
     "home": "里奥阿维",
     "away": "本菲卡",
     "pick": "away",
     "label": "客胜",
     "type": "three",
     "odds": 1.1,
     "conf": 82.8,
     "score": "",
     "hit": null,
     "result": ""
    },
    {
     "code": "周一005",
     "time": "2026-12-22 04:45",
     "league": "葡超",
     "home": "法马利康",
     "away": "波尔图",
     "pick": "away",
     "label": "客胜",
     "type": "three",
     "odds": 1.41,
     "conf": 62.3,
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
