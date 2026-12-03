/* jc-reco-data.js —— 竞彩【推荐串】存档数据（程序生成，勿手改）
   ⚠️ 这是【数据】不是代码；计算逻辑在 jc-reco-archive.js 里。
   每期把「当时那一串推荐」原样存下来；比赛打完后由 jc-reco-build.mjs
   回填终场比分与红黑。窗口：比赛时间前后 36 小时。
   rows[] 字段：code,time,league,home,away,pick,label,type,odds,conf,score,hit,result
   batches[].verdict：红 / 黑 / （空 = 还有比赛没打完） */
const JC_RECO_DATA = {
 "updated": "2026-12-04 00:17",
 "note": "竞彩推荐串存档（程序生成，勿手改）",
 "batches": [
  {
   "at": "2026-12-04 00:17",
   "min": 58,
   "rows": [
    {
     "code": "周四004",
     "time": "2026-12-04 04:00",
     "league": "荷杯",
     "home": "阿贾克斯",
     "away": "登博思",
     "pick": "home",
     "label": "主胜",
     "type": "three",
     "odds": 1.09,
     "conf": 86.1,
     "score": "",
     "hit": null,
     "result": ""
    },
    {
     "code": "周四003",
     "time": "2026-12-04 04:00",
     "league": "意杯",
     "home": "尤文图斯",
     "away": "萨索洛",
     "pick": "home",
     "label": "主胜",
     "type": "three",
     "odds": 1.36,
     "conf": 69.1,
     "score": "",
     "hit": null,
     "result": ""
    },
    {
     "code": "周五006",
     "time": "2026-12-05 03:30",
     "league": "德甲",
     "home": "拜仁",
     "away": "帕德博恩",
     "pick": "home",
     "label": "主胜",
     "type": "three",
     "odds": 1.17,
     "conf": 87.3,
     "score": "",
     "hit": null,
     "result": ""
    },
    {
     "code": "周五008",
     "time": "2026-12-05 03:45",
     "league": "法甲",
     "home": "图卢兹",
     "away": "巴黎圣曼",
     "pick": "away",
     "label": "客胜",
     "type": "three",
     "odds": 1.45,
     "conf": 67,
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
