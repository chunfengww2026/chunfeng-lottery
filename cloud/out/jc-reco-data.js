/* jc-reco-data.js —— 竞彩【推荐串】存档数据（程序生成，勿手改）
   ⚠️ 这是【数据】不是代码；计算逻辑在 jc-reco-archive.js 里。
   每期把「当时那一串推荐」原样存下来；比赛打完后由 jc-reco-build.mjs
   回填终场比分与红黑。窗口：比赛时间前后 36 小时。
   rows[] 字段：code,time,league,home,away,pick,label,type,odds,conf,score,hit,result
   batches[].verdict：红 / 黑 / （空 = 还有比赛没打完） */
const JC_RECO_DATA = {
 "updated": "2026-12-10 13:12",
 "note": "竞彩推荐串存档（程序生成，勿手改）",
 "batches": [
  {
   "at": "2026-12-10 13:12",
   "min": 58,
   "rows": [
    {
     "code": "周四004",
     "time": "2026-12-11 01:45",
     "league": "欧罗巴",
     "home": "阿尔克马",
     "away": "格风暴",
     "pick": "home",
     "label": "主胜",
     "type": "three",
     "odds": 1.42,
     "conf": 63.9,
     "score": "",
     "hit": null,
     "result": ""
    },
    {
     "code": "周四002",
     "time": "2026-12-11 01:45",
     "league": "欧罗巴",
     "home": "比亚韦",
     "away": "水晶宫",
     "pick": "away",
     "label": "客胜",
     "type": "three",
     "odds": 1.7,
     "conf": 58.2,
     "score": "",
     "hit": null,
     "result": ""
    },
    {
     "code": "周四009",
     "time": "2026-12-11 04:00",
     "league": "欧罗巴",
     "home": "伯恩茅斯",
     "away": "比尔森",
     "pick": "home",
     "label": "主胜",
     "type": "three",
     "odds": 1.29,
     "conf": 76,
     "score": "",
     "hit": null,
     "result": ""
    },
    {
     "code": "周四008",
     "time": "2026-12-11 04:00",
     "league": "欧罗巴",
     "home": "勒沃库森",
     "away": "贝西克塔",
     "pick": "home",
     "label": "主胜",
     "type": "three",
     "odds": 1.45,
     "conf": 60.3,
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
