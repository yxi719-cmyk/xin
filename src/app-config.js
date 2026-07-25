    // 购房偏好与评分口径：以后改预算、权重、推荐线，只改本文件。
    const appConfig = Object.freeze({
      budget: {
        comfortable: 350,
        hardMax: 380,
        softCeiling: 420,
        ticketOffset: 25,
        scoreBands: [[330,25],[350,23],[380,21],[400,18],[420,14],[450,9],[Infinity,5]]
      },
      preferences: {minArea:120, idealAreaMin:130, idealAreaMax:150, maxAgeYears:5, severeAgeYears:8},
      recommendation: {focusMin:85, backupMin:75},
      scoreWeights: {price:25, area:20, commercial:15, layout:12, size:10, delivery:8, quality:7, type:3},
      commercialWeights: {walk:6, radius3km:9},
      hardAdjustments: {recentAge:8, severeAge:12, size:12},
      defaults: {columns:["size","price","commercial","layout"], filters:["size","price","fit"]},
      storage: {
        personal:"xiangcheng-homebook-v1",
        columns:"xiangcheng-homebook-columns-v3",
        scores:"xiangcheng-homebook-show-scores-v1",
        filterFields:"xiangcheng-homebook-filter-fields-v1",
        filterValues:"xiangcheng-homebook-filter-values-v1"
      }
    });
