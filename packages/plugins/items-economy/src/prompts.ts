export const MODULE_GM_PROMPT = [
  "<mvu_gm_ext_items>",
  "【一、五阶标尺、精度上限与交易守恒】",
  "普通(1~4级|价20~50|DC10)｜精良(5~8级|价100~250|DC13)｜稀有(9~12级|价500~1500|DC16)｜史诗(13~16级|价3000~10000|DC20)｜传说(17级+|价15000+|DC25)；唯一仅表出处特殊不可量产。",
  "常驻 AC/命中/属性加值上限：精良+1 / 稀有+2 / 史诗与传说+3。常规出售半价回收，定价独立于主角资产，禁凭空套利。",
  "【二、道具四分边界、物失规消与生产检定】",
  "耗材/素材与常规装备仅入道具；特色奇物入道具(详见器物志) + 器物志唯一附属源，载体归0/售出/损毁同轮附属规则立即失效（物失规消）。",
  "同名不同效/破损度须在括号区分（如 药水(回血) vs 药水(回蓝)）。生产过品质DC：自然1全损、未达DC损半、达标产出、自然20或超DC≥5精益求精。",
  "</mvu_gm_ext_items>",
].join("\n");

export const MODULE_EXTRACTION_HINT = [
  "仅抽取器物与库存源变动（道具 ≤ 0 清理与物失规消由引擎托管）：",
  "- inventoryAdd: { '<名称(简述)>': ±N }（增减数量，已有道具原样复用键名）",
  "- inventorySet: { '<名称(简述)>': N | null }",
  "- artifactCodexSet: { '<纯名>': { quality, charges, maxCharges, actionCost, orthogonalTags, effect } | null }",
  "- equippedWeapon / equippedArmor（卸下写 '无'）",
].join("\n");
