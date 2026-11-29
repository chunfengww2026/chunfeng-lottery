/* jc-reco-data.js —— 竞彩【推荐串】存档数据（程序生成，勿手改）
   ⚠️ 这是【数据】不是代码；计算逻辑在 jc-reco-archive.js 里。
   每期把「当时那一串推荐」原样存下来；比赛打完后由 jc-reco-build.mjs
   回填终场比分与红黑。窗口：比赛时间前后 36 小时。
   rows[] 字段：code,time,league,home,away,pick,label,type,odds,conf,score,hit,result
   batches[].verdict：红 / 黑 / （空 = 还有比赛没打完） */
const JC_RECO_DATA = {
 "updated": "2026-11-29 17:12",
 "note": "竞彩推荐串存档（程序生成，勿手改）",
 "batches": [
  {
   "at": "2026-11-29 17:12",
   "min": 58,
   "rows": [
    {
     "code": "周日015",
     "time": "2026-11-29 23:15",
     "league": "西甲",
     "home": "拉科",
     "away": "巴萨",
     "pick": "away",
     "label": "客胜",
     "type": "three",
     "odds": 1.17,
     "conf": 78.1,
     "score": "",
     "hit": null,
     "result": ""
    },
    {
     "code": "周一002",
     "time": "2026-12-01 02:00",
     "league": "挪超",
     "home": "利勒斯特",
     "away": "汉坎",
     "pick": "home",
     "label": "主胜",
     "type": "three",
     "odds": 1.6,
     "conf": 58,
     "score": "",
     "hit": null,
     "result": ""
    },
    {
     "code": "周一006",
     "time": "2026-12-01 04:15",
     "league": "葡超",
     "home": "本菲卡",
     "away": "法马利康",
     "pick": "home",
     "label": "主胜",
     "type": "three",
     "odds": 1.15,
     "conf": 78.6,
     "score": "",
     "hit": null,
     "result": ""
    },
    {
     "code": "周一005",
     "time": "2026-12-01 04:15",
     "league": "葡超",
     "home": "卡萨皮亚",
     "away": "布拉加",
     "pick": "away",
     "label": "客胜",
     "type": "three",
     "odds": 1.45,
     "conf": 64.8,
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
