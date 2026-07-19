    // 商业事实与计分规则：只记录“已开业/规划/未知”和真实到达方式，分数由规则自动生成。
    const commercialRules = Object.freeze({
      walkByAccess: {
        basement_direct:6,
        onsite_open:5,
        walk_5:5,
        walk_10:4,
        walk_15:3,
        daily_convenience:2,
        drive:0,
        unknown:0
      },
      radiusCoverage: {major_mall:4, grocery_market:2, dining_services:2, choice:1}
    });

    const commercialSources = {
      tianjieOpen:{title:"苏州市城管局：相城天街开业保障（2024-09）",url:"https://cgj.suzhou.gov.cn/srsz/qxdt/202409/31359714f0e8426bb61d3b907205a38b.shtml",level:"官方"},
      tianjieCurrent:{title:"苏州市政府：2026年活动在龙湖苏州相城天街举行",url:"https://www.suzhou.gov.cn/szsrmzf/qxkx/202607/baa3b4d15a0e42459cbe9a8a8cde4f47.shtml",level:"官方"},
      qiyuanDirect:{title:"苏州地产圈：龙湖启元住宅B1可直达天街",url:"https://fang.2500sz.com/doc/2022/03/25/827033.shtml",level:"项目媒体"},
      wuyueCurrent:{title:"公开报道：苏州高铁吾悦广场持续营业（2025-01）",url:"https://finance.sina.com.cn/jjxw/2025-01-22/doc-inefvzcy5527035.shtml",level:"公开报道"},
      chunheDistance:{title:"乐居楼盘页：春和万象至高铁吾悦约900米",url:"https://house.leju.com/su/178057/",level:"房产平台"},
      jiufengRadius:{title:"房天下：玖峰汇3km内商场信息",url:"https://m.fang.com/xf/suzhou/1822209534.htm",level:"房产平台"},
      jiufengPlanned:{title:"项目公开资料：约6000㎡社区商业（尚待兑现）",url:"https://m.sohu.com/a/1029672954_122475911/",level:"项目宣传"},
      xinglanNearby:{title:"项目公开资料：星澜启明周边吾悦、圆融",url:"https://www.sohu.com/a/1016907451_121680073",level:"项目宣传"},
      meidiRound:{title:"楼盘网：美的云筑邻近已开业圆融广场",url:"https://sh.loupan.com/community/around/8731748.html",level:"房产平台"}
    };

    const mallCoverage = ["major_mall","grocery_market","dining_services","choice"];
    const commercialFacts = {
      "ex-lhqy":{
        reviewed:true, verifiedAt:"2026-07-19",
        walk:[{name:"龙湖苏州相城天街",status:"open",relationship:"confirmed",access:"basement_direct",distance:"住宅地下车库/B1直达",coverage:mallCoverage,sourceKeys:["tianjieOpen","tianjieCurrent","qiyuanDirect"],note:"商场已开业；地下直连同时得到用户现场信息确认。"}],
        radius3km:[{name:"龙湖苏州相城天街",status:"open",relationship:"confirmed",coverage:mallCoverage,sourceKeys:["tianjieOpen","tianjieCurrent"]}],
        planned:[],
        risks:["直连商业便利，但临近商场的楼栋仍要实测夜间噪音、停车和回家车流"]
      },
      "gt-05":{
        reviewed:true, verifiedAt:"2026-07-19",
        walk:[{name:"苏州高铁吾悦广场",status:"open",relationship:"confirmed",access:"walk_15",distance:"公开资料称直线约900米；实际步行路线待现场复核",coverage:mallCoverage,sourceKeys:["chunheDistance","wuyueCurrent"]}],
        radius3km:[{name:"苏州高铁吾悦广场",status:"open",relationship:"confirmed",coverage:mallCoverage,sourceKeys:["chunheDistance","wuyueCurrent"]}],
        planned:[{name:"项目商业街",status:"unknown",note:"公开页面存在未开业描述，不计分",sourceKeys:["chunheDistance"]}],
        risks:["900米是直线口径，过街、入口位置和真实步行时间需要现场走一次"]
      },
      "gt-13":{
        reviewed:true, verifiedAt:"2026-07-19",
        walk:[],
        radius3km:[{name:"苏州高铁吾悦广场等现有商场",status:"open",relationship:"confirmed",coverage:mallCoverage,distance:"房产平台列入3km范围",sourceKeys:["jiufengRadius","wuyueCurrent"]}],
        planned:[{name:"约6000㎡社区商业",status:"planned",note:"项目宣传中的未来配套，当前按0分",sourceKeys:["jiufengPlanned"]}],
        confirmedNone:"根据用户现场了解，楼下目前几乎没有现成商业。",
        risks:["楼下日常便利目前较弱；宣传中的社区商业在实际开业前不计分"]
      },
      "gt-14":{
        reviewed:true, verifiedAt:"2026-07-19",
        walk:[],
        radius3km:[{name:"苏州高铁吾悦广场、圆融购物中心",status:"open",relationship:"unverified",coverage:mallCoverage,distance:"项目宣传称位于周边；尚未取得可靠的3km位置关系",sourceKeys:["xinglanNearby","wuyueCurrent"]}],
        planned:[],
        confirmedNone:"暂未找到可确认已开业的楼下商业。",
        risks:["现有大商业在生活圈内，但楼下便利店、生鲜和早餐仍需按具体入口核实"]
      },
      "ex-mdyz":{
        reviewed:true, verifiedAt:"2026-07-19",
        walk:[{name:"高铁新城圆融购物中心",status:"open",relationship:"unverified",access:"walk_5",distance:"公开小区页描述为邻近；缺少可靠路线或第二来源",coverage:mallCoverage,sourceKeys:["meidiRound"]}],
        radius3km:[{name:"高铁新城圆融购物中心",status:"open",relationship:"unverified",coverage:mallCoverage,sourceKeys:["meidiRound"]}],
        planned:[],
        risks:["邻近商场的判断来自房产平台，后续优先用地图路线或现场步行校准"]
      }
    };

    const commercialPending = r => ({
      reviewed:false,
      verifiedAt:"",
      walk:[],
      radius3km:[],
      planned:[],
      confirmedNone:"",
      risks:[`尚未完成${r.name}的逐盘商业事实核实`]
    });
    const getCommercialFacts = r => commercialFacts[r.id] || commercialPending(r);
    const openCommercialItems = items => (items || []).filter(item=>item.status === "open");
    const countableCommercialItems = items => openCommercialItems(items).filter(item=>item.relationship === "confirmed");
    const commercialWalkScore = r => Math.min(appConfig.commercialWeights.walk, countableCommercialItems(getCommercialFacts(r).walk).reduce((best,item)=>Math.max(best,commercialRules.walkByAccess[item.access] || 0),0));
    const commercialRadiusScore = r => {
      const coverage = new Set(countableCommercialItems(getCommercialFacts(r).radius3km).flatMap(item=>item.coverage || []));
      return Math.min(appConfig.commercialWeights.radius3km, Object.entries(commercialRules.radiusCoverage).reduce((sum,[key,points])=>sum+(coverage.has(key)?points:0),0));
    };
    const commercialScore = r => commercialWalkScore(r) + commercialRadiusScore(r);
    const commercialAccessText = access => ({
      basement_direct:"地下车库/B1直达", onsite_open:"小区内已开业", walk_5:"步行约5分钟", walk_10:"步行约10分钟", walk_15:"步行约15分钟", daily_convenience:"仅基础日常商业", drive:"需要开车", unknown:"到达方式待核实"
    }[access] || "到达方式待核实");
    const commercialItemText = item => `${item.name}${item.distance?`（${item.distance}）`:""}`;
    const commercialSourceList = facts => {
      const keys = new Set([...(facts.walk||[]),...(facts.radius3km||[]),...(facts.planned||[])].flatMap(item=>item.sourceKeys||[]));
      return [...keys].map(key=>commercialSources[key]).filter(Boolean);
    };
    const getCommercial = r => {
      const facts = getCommercialFacts(r), walkItems=countableCommercialItems(facts.walk), radiusItems=countableCommercialItems(facts.radius3km);
      const unverifiedItems = [...openCommercialItems(facts.walk),...openCommercialItems(facts.radius3km)].filter(item=>item.relationship !== "confirmed");
      const walkScore=commercialWalkScore(r), radiusScore=commercialRadiusScore(r);
      const near = walkItems.length
        ? walkItems.map(item=>`${commercialItemText(item)}；${commercialAccessText(item.access)}`).join("；")
        : facts.confirmedNone || "尚未完成楼下及真实步行路线核实。";
      const within = radiusItems.length ? radiusItems.map(commercialItemText).join("；") : "3km现有商业事实待补充。";
      const planned = (facts.planned||[]).length ? facts.planned.map(item=>`${item.name}：${item.note||"规划或待兑现，不计分"}`).join("；") : "无计分中的规划商业。";
      const unverified = unverifiedItems.length ? [...new Map(unverifiedItems.map(item=>[item.name,commercialItemText(item)])).values()].join("；") + "（位置关系待核，不计分）" : "无。";
      const brief = facts.reviewed
        ? `步行${walkScore}/6 + 3km ${radiusScore}/9`
        : "逐盘商业事实待核实";
      const judgement = facts.reviewed
        ? `仅计算已开业且位置关系可确认的资源；当前商业得分${walkScore+radiusScore}/15。`
        : "当前不使用板块印象代替项目事实，因此商业暂不计分。";
      return {reviewed:facts.reviewed,verifiedAt:facts.verifiedAt,walkScore,radiusScore,brief,near,within,planned,unverified,hasUnverified:unverifiedItems.length>0,judgement,risks:facts.risks||[],sources:commercialSourceList(facts)};
    };
    const commercialRating = r => {
      const c=getCommercial(r), score=commercialScore(r);
      if (!c.reviewed || (score === 0 && c.hasUnverified)) return {level:"待核实",levelClass:"verify"};
      return score >= 12 ? {level:"强",levelClass:"strong"} : score >= 8 ? {level:"中",levelClass:"medium"} : {level:"弱",levelClass:"weak"};
    };
    const walkEvidenceText = r => {
      const c=getCommercial(r);
      if (!c.reviewed) return "逐盘事实尚未核实，按0分";
      return c.walkScore > 0 ? "已确认现成可用" : "无已确认的现成步行商业，按0分";
    };
    const commercialMarkup = r => {
      const c=getCommercial(r), rating=commercialRating(r);
      return `<span class="commercial-level ${rating.levelClass}">${esc(rating.level)}</span><div class="commercial-brief">${esc(c.brief)}</div>`;
    };
