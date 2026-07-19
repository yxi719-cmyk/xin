import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const code = ["app-config.js", "commercial-model.js"]
  .map(file => fs.readFileSync(path.join(root, "src", file), "utf8"))
  .join("\n") + `\nresult = {
    qiyuan: [commercialWalkScore({id:"ex-lhqy",name:"龙湖启元"}), commercialRadiusScore({id:"ex-lhqy",name:"龙湖启元"}), commercialScore({id:"ex-lhqy",name:"龙湖启元"}), commercialRating({id:"ex-lhqy",name:"龙湖启元"}).level],
    chunhe: [commercialWalkScore({id:"gt-05",name:"春和万象"}), commercialRadiusScore({id:"gt-05",name:"春和万象"}), commercialScore({id:"gt-05",name:"春和万象"})],
    jiufeng: [commercialWalkScore({id:"gt-13",name:"玖峰汇"}), commercialRadiusScore({id:"gt-13",name:"玖峰汇"}), commercialScore({id:"gt-13",name:"玖峰汇"})],
    xinglan: commercialScore({id:"gt-14",name:"星澜启明"}),
    meidi: commercialScore({id:"ex-mdyz",name:"美的云筑"}),
    pending: [commercialScore({id:"unknown",name:"未核实楼盘"}), commercialRating({id:"unknown",name:"未核实楼盘"}).level]
  };`;

const sandbox = {result:null};
vm.runInNewContext(code, sandbox);
assert.deepEqual([...sandbox.result.qiyuan], [6,9,15,"强"]);
assert.deepEqual([...sandbox.result.chunhe], [3,9,12]);
assert.deepEqual([...sandbox.result.jiufeng], [0,9,9]);
assert.equal(sandbox.result.xinglan, 0);
assert.equal(sandbox.result.meidi, 0);
assert.deepEqual([...sandbox.result.pending], [0,"待核实"]);
console.log("商业规则测试通过", JSON.stringify(sandbox.result));
