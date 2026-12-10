// 게임 데이터 통합 export 파일
// 실제 데이터는 기능별 파일에서 관리합니다.

export { weaponTypes, weaponCatalog, masteryLevels } from "./weapons/weapons.js";
export { accessoryCatalog } from "./accessories/accessories.js";
export { skillCatalog } from "./skills/skills.js";
export { effectDefinitions } from "./effect-definitions.js";

export { startEvents } from "./events/start-events.js";
export { defaultEvents, userEvents } from "./events/general-events.js";
export { bondEvents } from "./events/bond-events.js";

export { MAX_PROGRESS, BOSS_COUNT_RANGES, bossStages } from "./bosses/boss-stages.js";
export { bosses } from "./bosses/bosses.js";
export { bossPatterns } from "./bosses/boss-patterns.js";

export { factions } from "./factions/factions.js";
export { bondCharacters } from "./characters/bond-characters.js";

export {
    statsKeys,
    statNames,
    statLimits,
    combatLimitsByProgress,
    MAX_CYCLE_EVENTS,
    MAX_WEAPONS,
    MAX_ACCESSORIES
} from "./game-rules.js";
