import {
    MAX_PROGRESS,
    BOSS_COUNT_RANGES,
    bossStages,
    bosses,
    bossPatterns,
    startEvents,
    defaultEvents,
    userEvents,
    bondEvents,
    weaponTypes,
    weaponCatalog,
    masteryLevels,
    accessoryCatalog,
    skillCatalog,
    factions,
    bondCharacters,
    statsKeys,
    statNames,
    statLimits,
    MAX_CYCLE_EVENTS,
    MAX_WEAPONS,
    MAX_ACCESSORIES,
    combatLimitsByProgress,
    effectDefinitions,
} from "./data/game-data.js";

let state = null, rng = null;
const expandedWeaponDetails = new Set();
const expandedAccessoryDetails = new Set();
const expandedSkillDetails = new Set();
// 레이드 체력 동기화
let raidSyncTimer = null;
let raidSyncBusy = false;
// 보스전 BGM 시스템
const bossBgm = new Audio();
bossBgm.loop = true;
bossBgm.volume = 0.15;

let currentBgm = "";

function playBossBgm(path) {
    if (!path) {
        stopBossBgm();
        return;
    }

    // 이미 같은 음악이 재생 중이면 유지
    if (currentBgm === path && !bossBgm.paused)
        return;

    currentBgm = path;
    bossBgm.src = path;
    bossBgm.volume = Number(document.getElementById("bgmVolume")?.value ?? 15) / 100;

    bossBgm.play().catch(error => {
        console.warn("BGM 재생 실패:", error);
    });
}

// 레이드 공용 체력 주기적 동기화
function startRaidSync() {
    stopRaidSync();

    raidSyncTimer = setInterval(async () => {
        const f = state?.boss;

        if (
            !f?.isRaid ||
            f.raidActionPending ||
            raidSyncBusy
        ) {
            return;
        }

        raidSyncBusy = true;

        try {
            const response = await fetch(
                `/api/raid/state?boss_id=${encodeURIComponent(f.id)}`
            );

            if (!response.ok)
                throw new Error("레이드 상태 조회 실패");

            const data = await response.json();

            // 조회 중 전투가 종료되거나 변경된 경우 무시
            if (state?.boss !== f)
                return;

            if (
                data.boss.encounter_number !== f.encounterNumber
            ) {
                return;
            }

            // 서버 체력을 로컬 화면에 반영
            const sharedHp = Number(data.boss.current_hp);
            const sharedMaxHp = Number(data.boss.max_hp);
            const raidFloorHp = Math.ceil(sharedMaxHp * 0.20);

            f.maxHp = sharedMaxHp;

            if (sharedHp <= raidFloorHp) {
                if (f.hp > raidFloorHp) {
                    f.hp = sharedHp;
                }

                stopRaidSync();
                renderBoss();
                return;
            }

            f.hp = sharedHp;

            renderBoss();

        } catch (error) {
            console.error("레이드 동기화 오류:", error);

        } finally {
            raidSyncBusy = false;
        }

    }, 5000);
}

// 레이드 동기화 중지
function stopRaidSync() {
    if (raidSyncTimer !== null) {
        clearInterval(raidSyncTimer);
        raidSyncTimer = null;
    }
}

function stopBossBgm() {
    bossBgm.pause();
    bossBgm.currentTime = 0;
    bossBgm.removeAttribute("src");
    bossBgm.load();
    currentBgm = "";
}

// BGM 음량 조절 UI
function createBgmControl() {
    if (document.getElementById("bgmControl"))
        return;

    const control = document.createElement("div");
    control.id = "bgmControl";
    control.innerHTML = `
        <button type="button" id="bgmToggleBtn" aria-label="BGM 음량 조절 열기" aria-expanded="false">♫</button>
        <label for="bgmVolume">BGM 음량</label>
        <input
            id="bgmVolume"
            type="range"
            min="0"
            max="30"
            value="15"
        >
        <span id="bgmVolumeText">15%</span>
    `;

    control.style.cssText = `
        position: fixed;
        right: 16px;
        bottom: 16px;
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px 14px;
        border: 1px solid #555;
        border-radius: 8px;
        background: #222;
        color: white;
        font-size: 13px;
    `;

    document.body.appendChild(control);

    const slider = control.querySelector("#bgmVolume");
    const volumeText = control.querySelector("#bgmVolumeText");
    const toggleButton = control.querySelector("#bgmToggleBtn");

    toggleButton.addEventListener("click", () => {
        const expanded = control.classList.toggle("bgm-expanded");
        toggleButton.setAttribute("aria-expanded", String(expanded));
        toggleButton.setAttribute(
            "aria-label",
            expanded ? "BGM 음량 조절 닫기" : "BGM 음량 조절 열기"
        );
    });

    slider.addEventListener("input", () => {
        const volume = Number(slider.value);
        bossBgm.volume = volume / 100;
        volumeText.textContent = `${volume}%`;
    });
}
createBgmControl();
let selectedStartWeapon = "random";

function renderStartWeaponChoices() {
    const panel = document.getElementById("startWeaponChoices");
    if (!panel) return;

    const weaponRows = Object.entries(weaponCatalog)
    .filter(([id, weapon]) => weapon.tier === "basic")
    .map(([id, weapon]) => {
        const selected = selectedStartWeapon === id;

        return `
            <button
                type="button"
                class="start-weapon-option ${selected ? "selected" : ""}"
                data-start-weapon="${escapeHtml(id)}"
            >
                <b>${escapeHtml(weapon.name)}</b>
                <small>
                    ${escapeHtml(weaponTypes[weapon.type])}
                    · 공격력 +${weapon.attack}
                </small>
            </button>
        `;
    }).join("");

    panel.innerHTML = `
        <h3>시작 무기 선택</h3>
        <div class="start-weapon-list">
            <button
                type="button"
                class="start-weapon-option ${selectedStartWeapon === "random" ? "selected" : ""}"
                data-start-weapon="random"
            >
                <b>무작위</b>
                <small>무작위 무기를 지급합니다.</small>
            </button>
            ${weaponRows}
        </div>
    `;

    panel.querySelectorAll("[data-start-weapon]").forEach(button => {
        button.addEventListener("click", () => {
            selectedStartWeapon = button.dataset.startWeapon;
            renderStartWeaponChoices();
        });
    });
}

(function injectWeaponStyles() {
    if (document.getElementById("weaponSystemStyles")) return;
    const style = document.createElement("style");
    style.id = "weaponSystemStyles";
    style.textContent = `
            /* 보스 피격 효과 */
        @keyframes bossHit {
            0% { transform: translateX(0); border-color: var(--line); }
            20% { transform: translateX(-3px); border-color: white; }
            40% { transform: translateX(3px); border-color: white; }
            60% { transform: translateX(-2px); border-color: white; }
            80% { transform: translateX(2px); border-color: var(--line); }
            100% { transform: translateX(0); border-color: var(--line); }
        }

        /* 플레이어 피격 효과 */
        @keyframes playerHit {
            0% { transform: translateX(0); border-color: var(--line); }
            20% { transform: translateX(-3px); border-color: #ff4444; }
            40% { transform: translateX(3px); border-color: #ff4444; }
            60% { transform: translateX(-2px); border-color: #ff7777; }
            80% { transform: translateX(2px); border-color: var(--line); }
            100% { transform: translateX(0); border-color: var(--line); }
        }

        .boss-hit-effect {
            animation: bossHit 0.3s ease;
        }

        .player-hit-effect {
            animation: playerHit 0.3s ease;
        }
        #weaponPanel .weapon-description {
            margin-top: 4px;
            color: var(--muted);
            font-size: .8rem;
            line-height: 1.5;
        }
        #weaponPanel {
            margin-top: 12px;
            padding: 14px;
            border: 1px solid var(--line);
            border-radius: 10px;
            background: var(--panel);
        }
        #weaponPanel h3 {
            margin: 8px 0;
            font-size: 1rem;
        }
        #weaponPanel .weapon-row,
        #weaponPanel .mastery-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 10px;
            padding: 6px 0;
            border-bottom: 1px solid var(--line);
        }
        #weaponPanel small {
            display: block;
            color: var(--muted);
            font-size: .78rem;
        }
        #weaponPanel .weapon-equipped {
            color: var(--good);
            font-size: .8rem;
        }
        #weaponPanel .weapon-equip {
            padding: 4px 9px;
            font-size: .8rem;
        }
        .choice small {
            display: block;
            margin-top: 4px;
            color: var(--muted);
            font-size: .78rem;
            font-weight: 400;
            white-space: normal;
        }
        #weaponPanel .weapon-layout {
        display: grid;
        grid-template-columns: minmax(150px, 0.8fr) minmax(0, 1.2fr);
        gap: 18px;
        align-items: start;
        }

        #weaponPanel .mastery-row {
            display: flex;
            justify-content: space-between;
            gap: 6px;
            padding: 5px 0;
            font-size: 0.82rem;
        }

        #weaponPanel .mastery-row small {
            white-space: nowrap;
        }

        @media (max-width: 600px) {
            #weaponPanel .weapon-layout {
                grid-template-columns: 1fr;
            }
        }

        /* 시작 무기 선택 */
        .start-weapon-choices {
            margin-top: 16px;
        }

        .start-weapon-choices h3 {
            margin-bottom: 8px;
        }

        .start-weapon-list {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
            gap: 8px;
        }

        .start-weapon-option {
            text-align: left;
            padding: 10px;
            border: 1px solid var(--line);
            background: var(--panel);
        }

        .start-weapon-option.selected {
            border-color: var(--accent);
        }

        .start-weapon-option small {
            display: block;
            margin-top: 5px;
            color: var(--muted);
        }

        /* 숙련도 진행 바 */
        #weaponPanel .mastery-row {
            display: flex;
            flex-direction: column;
            align-items: stretch;
            gap: 5px;
            padding: 8px 0;
        }

        #weaponPanel .mastery-bar {
            height: 7px;
            width: 100%;
            overflow: hidden;
            border-radius: 10px;
            background: var(--line);
        }

        #weaponPanel .mastery-bar div {
            height: 100%;
            background: var(--good);
            border-radius: 10px;
        }
        `;
        document.head.appendChild(style);
})();

function getFactionEffect(effectId, defaultValue = 0) {
    let result = defaultValue;
    for (const factionId of Object.keys(state.factions || {})) {
        const faction = factions[factionId];
        if (!faction)
            continue;
        const rankId = state.factions[factionId].rank;
        const rank = faction.ranks.find(r => r.id === rankId);
        if (!rank || !rank.effects)
            continue;
        const value = Number(rank.effects[effectId]);
        if (Number.isFinite(value))
            result = Math.max(result, value);
    }
    return result;
}
function seedHash(value) {
    let hash = 2166136261;

    for (let i = 0; i < value.length; i++) {
        hash ^= value.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }

    return hash >>> 0;
}

function makeRng(seed) {
    let value = seedHash(String(seed)) || 123456789;

    return () => {
        value ^= value << 13;
        value ^= value >>> 17;
        value ^= value << 5;
        return (value >>> 0) / 4294967296;
    };
}

function randInt(max) {
    return Math.floor(rng() * max);
}

function randRange(min, max) {
    return min + randInt(max - min + 1);
}

function shuffle(array) {
    const result = array.slice();

    for (let i = result.length - 1; i > 0; i--) {
        const j = randInt(i + 1);
        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}

function hasTrait(trait) {
    return state.traits.includes(trait);
}

function checkTraitRequirement(requirement) {
    if (!requirement) return true;

    const required = Array.isArray(requirement)
        ? requirement
        : [requirement];

    return required.every(trait => hasTrait(trait));
}
// 특정 이벤트를 만났는지 검사
function checkEventSeenRequirement(requirement) {
    if (!requirement) return true;

    const required = Array.isArray(requirement)
        ? requirement
        : [requirement];

    return required.every(id =>
        state.eventFlags.includes(`event:${id}`)
    );
}

// 특정 이벤트를 만나지 않았는지 검사
function checkEventSeenExclusion(exclusion) {
    if (!exclusion) return true;

    const excluded = Array.isArray(exclusion)
        ? exclusion
        : [exclusion];

    return !excluded.some(id =>
        state.eventFlags.includes(`event:${id}`)
    );
}

// 사용자 정의 플래그 검사
function checkEventFlagRequirement(requirement) {
    if (!requirement) return true;

    const required = Array.isArray(requirement)
        ? requirement
        : [requirement];

    return required.every(flag =>
        state.eventFlags.includes(flag)
    );
}

function checkEventFlagExclusion(exclusion) {
    if (!exclusion) return true;

    const excluded = Array.isArray(exclusion)
        ? exclusion
        : [exclusion];

    return excluded.every(flag =>
        !state.eventFlags.includes(flag)
    );
}
// 퀘스트 조건 검사
function checkQuestRequirement(requirement) {
    if (!requirement) return true;

    const requirements = Array.isArray(requirement)
        ? requirement
        : [requirement];

    return requirements.every(req => {
        if (!req?.id) return false;

        const quest = state.quests?.[req.id];

        // 해당 퀘스트가 존재하지 않으면 조건 불충족
        if (!quest) return false;

        // 진행 중 여부
        if (
            req.active !== undefined &&
            quest.active !== req.active
        ) return false;

        // 완료 여부
        if (
            req.completed !== undefined &&
            quest.completed !== req.completed
        ) return false;

        // 최소 진행도
        if (
            req.min !== undefined &&
            quest.progress < req.min
        ) return false;

        // 최대 진행도
        if (
            req.max !== undefined &&
            quest.progress > req.max
        ) return false;

        return true;
    });
}
// 숨겨진 스택 조건 검사
function checkStackRequirement(requirement) {
    if (!requirement) return true;

    for (const [stackId, condition] of Object.entries(requirement)) {
        const value = Number(state.stacks?.[stackId] ?? 0);

        if (condition.min !== undefined && value < condition.min)
            return false;

        if (condition.max !== undefined && value > condition.max)
            return false;

        if (condition.equal !== undefined && value !== condition.equal)
            return false;
    }

    return true;
}
// 인연 스택 조건 검사
function checkBondRequirement(requirement) {
    if (!requirement) return true;

    for (const [characterId, condition] of Object.entries(requirement)) {
        const value = Number(state.bonds?.[characterId]?.points ?? 0);

        if (condition.min !== undefined && value < condition.min)
            return false;

        if (condition.max !== undefined && value > condition.max)
            return false;

        if (condition.equal !== undefined && value !== condition.equal)
            return false;
    }

    return true;
}
// 일반 이벤트 선택지의 인연 조건 검사
function checkBondChoiceRequirement(requirement) {
    if (!requirement) return true;

    for (const [characterId, condition] of Object.entries(requirement)) {
        const bond = state.bonds?.[characterId];

        // 인연 상태가 없거나 단절·엔딩 상태면 선택지 비노출
        if (!bond || bond.broken || bond.ended)
            return false;

        if (
            condition.unlocked !== undefined &&
            bond.unlocked !== condition.unlocked
        ) return false;

        if (
            condition.min !== undefined &&
            bond.points < condition.min
        ) return false;

        if (
            condition.max !== undefined &&
            bond.points > condition.max
        ) return false;

        if (
            condition.equal !== undefined &&
            bond.points !== condition.equal
        ) return false;

        if (
            condition.meetMin !== undefined &&
            bond.meetCount < condition.meetMin
        ) return false;
    }

    return true;
}
// 인연 이벤트 해금 여부 확인
function checkAvailableBondEvents() {
    for (const event of bondEvents) {
        const characterId = event.characterId;
        const bond = state.bonds[characterId];

        // 해당 캐릭터의 인연 상태가 없으면 건너뜀
        if (!bond) continue;

        // 인연이 끊겼거나 엔딩을 본 캐릭터는 제외
        if (bond.broken || bond.ended) continue;

        // 이미 실행했거나 대기 중인 이벤트는 제외
        if (state.bondEventsSeen.includes(event.id)) continue;
        if (state.bondEventQueue.includes(event.id)) continue;
        if (state.currentBondEventId === event.id) continue;

        // 인연 스택 조건 검사
        if (!checkBondRequirement(event.bondRequirement)) continue;

        // 조건을 만족하면 대기열에 추가
        state.bondEventQueue.push(event.id);
    }
}
// 대기 중인 인연 이벤트 실행
function nextBondEvent() {
    if (state.dead || state.runCleared || state.boss) return false;

    while (state.bondEventQueue.length > 0) {
        const eventId = state.bondEventQueue.shift();

        const event = bondEvents.find(e => e.id === eventId);

        if (!event) continue;

        const bond = state.bonds[event.characterId];

        // 실행 전에 인연 상태 재검사
        if (!bond || bond.broken || bond.ended) continue;

        state.currentBondEventId = event.id;
        state.bondEventsSeen.push(event.id);

        showEvent(event, false);
        return true;
    }

    return false;
}
// ── 소속 관리 ─────────────────────────────────────────────
function hasFaction(factionId) {
    return !!state.factions?.[factionId];
}
function getFactionRankIndex(factionId) {
    const faction = factions[factionId];
    const membership = state.factions?.[factionId];
    if (!faction || !membership)
        return -1;
    return faction.ranks.findIndex(rank => rank.id === membership.rank);
}
function canJoinFaction(factionId) {
    const faction = factions[factionId];
    if (!faction)
        return false;
    if (faction.type !== 'unique')
        return true;
    const group = faction.group || '__all_unique__';
    return !Object.keys(state.factions || {}).some(ownedId => {
        const owned = factions[ownedId];
        if (!owned || owned.type !== 'unique')
            return false;
        return (owned.group || '__all_unique__') === group;
    });
}
function addFaction(factionId, rankId = null) {
    const faction = factions[factionId];
    if (!faction || hasFaction(factionId) || !canJoinFaction(factionId))
        return false;
    const rank = rankId || faction.ranks[0]?.id;
    if (!faction.ranks.some(r => r.id === rank))
        return false;
    state.factions[factionId] = { rank, questsCompleted: 0 };
    return true;
}
function removeFaction(factionId) {
    if (!hasFaction(factionId))
        return false;
    delete state.factions[factionId];
    return true;
}
function hasFactionRank(factionId, rankId) {
    const faction = factions[factionId];
    if (!faction || !hasFaction(factionId))
        return false;
    const currentIndex = getFactionRankIndex(factionId);
    const requiredIndex = faction.ranks.findIndex(r => r.id === rankId);
    return currentIndex >= 0 && requiredIndex >= 0 && currentIndex >= requiredIndex;
}
function checkFactionRequirement(requirement) {
    if (!requirement)
        return true;

    const requirements = Array.isArray(requirement) ? requirement : [requirement];

    return requirements.every(req => {
        if (typeof req === 'string')
            return hasFaction(req);

        if (!req?.id || !hasFaction(req.id))
            return false;

        const currentIndex = getFactionRankIndex(req.id);
        const faction = factions[req.id];

        if (req.rank) {
            const requiredIndex = faction.ranks.findIndex(r => r.id === req.rank);
            if (currentIndex < requiredIndex || requiredIndex < 0)
                return false;
        }

        if (req.maxRank) {
            const maxIndex = faction.ranks.findIndex(r => r.id === req.maxRank);
            if (currentIndex > maxIndex || maxIndex < 0)
                return false;
        }

        return true;
    });
}
function checkFactionExclusion(exclusion) {
    if (!exclusion)
        return true;
    const exclusions = Array.isArray(exclusion) ? exclusion : [exclusion];
    return !exclusions.some(req => {
        if (typeof req === 'string')
            return hasFaction(req);
        if (!req?.id || !hasFaction(req.id))
            return false;
        return req.rank ? hasFactionRank(req.id, req.rank) : true;
    });
}
function promoteFaction(factionId, rankId) {
    const faction = factions[factionId];
    if (!faction || !hasFaction(factionId))
        return false;
    const currentIndex = getFactionRankIndex(factionId);
    const newIndex = faction.ranks.findIndex(r => r.id === rankId);
    if (newIndex <= currentIndex || newIndex < 0)
        return false;
    state.factions[factionId].rank = rankId;
    return true;
}
function checkTraitExclusion(exclusion) {
    if (!exclusion)
        return true;
    const excluded = Array.isArray(exclusion)
        ? exclusion
        : [exclusion];
    return !excluded.some(trait => hasTrait(trait));
}
function checkStatRequirement(requirement) {
    if (!requirement)
        return true;
    for (const [stat, condition] of Object.entries(requirement)) {
        const value = stat === "hp" ? state.hp : state.stats[stat];
        if (value === undefined)
            return false;
        if (typeof condition === "number") {
            if (value < condition)
                return false;
        }
        else {
            if (condition.min !== undefined && value < condition.min)
                return false;
            if (condition.max !== undefined && value > condition.max)
                return false;
        }
    }
    return true;
}
function checkStatExclusion(exclusion) {
    if (!exclusion)
        return true;

    for (const [stat, condition] of Object.entries(exclusion)) {
        const value = stat === "hp" ? state.hp : state.stats[stat];
        if (value === undefined)
            continue;

        if (typeof condition === "number") {
            if (value >= condition)
                return false;
            continue;
        }

        if (!condition || typeof condition !== "object")
            continue;

        const min = condition.min ?? -Infinity;
        const max = condition.max ?? Infinity;
        if (value >= min && value <= max)
            return false;
    }
    return true;
}
function checkFactionGroupExclusion(exclusion) {
    if (!exclusion) return true;

    const excludedGroups = Array.isArray(exclusion)
        ? exclusion
        : [exclusion];

    return !Object.keys(state.factions || {}).some(factionId => {
        const faction = factions[factionId];
        return faction && excludedGroups.includes(faction.group);
    });
}
function getRollSuccessChance(stat, difficulty, bonus = 0, limits = {}) {
    const statValue = stat === "hp"
        ? state.hp
        : (state.stats[stat] || 0);
    let successfulRolls = 0;

    for (let roll = 1; roll <= 10; roll++) {
        if (statValue + roll + bonus >= difficulty) successfulRolls++;
    }

    const minRolls = Math.ceil(Number(limits.minChance ?? 0) / 10);
    const maxRolls = Math.floor(Number(limits.maxChance ?? 100) / 10);
    successfulRolls = Math.max(minRolls, Math.min(maxRolls, successfulRolls));

    return successfulRolls * 10;
}

function formatRollSuccessChance(stat, difficulty, bonus = 0, limits = {}) {
    return `성공 확률 ${getRollSuccessChance(stat, difficulty, bonus, limits)}%`;
}

function statRoll(stat, difficulty, bonus = 0, limits = {}) {
    const roll = randRange(1, 10);
    const statValue = stat === "hp"
        ? state.hp
        : (state.stats[stat] || 0);
    const total = statValue + roll + bonus;
    const successChance = getRollSuccessChance(stat, difficulty, bonus, limits);

    return {
        roll,
        statValue,
        bonus,
        total,
        difficulty,
        successChance,
        success: roll >= 11 - successChance / 10
    };
}

function getBossActionRollChance(kind, optionIndex = null, targetBoss = null) {
    const f = state?.boss;
    if (!f) return 0;

    const b = bosses[f.id];
    const p = f.pattern || bossPatterns.claw;
    let difficulty;
    let bonus = 0;
    let limits = {};

    if (kind === "attack") {
        const target = targetBoss || b;
        difficulty = (target.attackDifficulty ?? 10) +
            Number(f.contractDifficultyBonus || 0) +
            Number(f.phaseDifficultyBonus || 0);
        bonus = getSharedEffect("combatBonus") +
            getSharedEffect("attackCheckBonus") +
            Number(f.preparation?.bossAttackBonus || 0);
    } else if (kind === "defend") {
        difficulty = (p.defendDifficulty ?? b.defendDifficulty ?? 8) +
            Number(p.defendDifficultyBonus || 0) +
            Number(f.contractDifficultyBonus || 0) +
            Number(f.progressDifficultyBonus || 0) +
            Number(f.phaseDifficultyBonus || 0);
        bonus = getSharedEffect("combatBonus") +
            getSharedEffect("defendCheckBonus") +
            Number(f.preparation?.bossDefenseBonus || 0);
    } else if (kind === "dodge") {
        difficulty = (p.dodgeDifficulty ?? b.dodgeDifficulty ?? 12) +
            Number(p.dodgeDifficultyBonus || 0) +
            Number(f.contractDifficultyBonus || 0) +
            Number(f.progressDifficultyBonus || 0) +
            Number(f.phaseDifficultyBonus || 0);
        bonus = getSharedEffect("combatBonus") +
            getSharedEffect("dodgeBonus") +
            Number(f.preparation?.bossDefenseBonus || 0);
        limits = { minChance: 10, maxChance: 90 };
    } else if (kind === "removeTrap") {
        difficulty = 24 + Number(f.phaseDifficultyBonus || 0);
    } else if (kind === "special") {
        const option = p.special?.[optionIndex];
        if (!option) return 0;
        difficulty = Number(option.difficulty ?? 10) +
            Number(p.specialDifficultyBonus || 0) +
            Number(f.contractDifficultyBonus || 0) +
            Number(f.progressDifficultyBonus || 0) +
            Number(f.phaseDifficultyBonus || 0);
        bonus = getSharedEffect("combatBonus") +
            Number(f.preparation?.bossDefenseBonus || 0);
    } else {
        return 0;
    }

    return getRollSuccessChance("combat", difficulty, bonus, limits);
}
function rollBossTarget(type) {
    const range = BOSS_COUNT_RANGES[type];
    return randRange(range.min, range.max);
}
function resetStageBossProgress() {
    state.stageEventCount = 0;

    state.normalBossTarget = state.progress === 1
        ? null
        : rollBossTarget("normal");

    state.gateBossTarget = state.progress === 1
        ? rollBossTarget("gate")
        : rollBossTarget("lateGate");

    state.normalBossTriggered = false;
    state.gateBossTriggered = false;

    state.normalBossPreview = null;
    state.gateBossPreview = null;

    state.eventQueue = [];

    prepareBossPreviews();
}

function getEquippedWeapon() {
    const ownedWeapons = state?.weapons || [];

    const equippedId = ownedWeapons.includes(state?.equippedWeapon)
        ? state.equippedWeapon
        : ownedWeapons[0];

    return weaponCatalog[equippedId] || null;
}
function getAccessorySetEffects() {
    const groups = new Map();

    for (const id of state?.accessories || []) {
        const item = accessoryCatalog[id];
        const bonus = item?.setBonus;
        if (!bonus?.id) continue;

        if (!groups.has(bonus.id)) {
            groups.set(bonus.id, { count: 0, bonus });
        }

        groups.get(bonus.id).count++;
    }

    const result = {};
    const equippedSetId = getEquippedWeapon()?.setId;

    for (const [setId, group] of groups) {
        if (group.count < 2) continue;

        for (const [key, value] of Object.entries(group.bonus.twoPieceEffects || {})) {
            result[key] = Number(result[key] || 0) + Number(value || 0);
        }

        if (equippedSetId === setId) {
            for (const [key, value] of Object.entries(group.bonus.threePieceEffects || {})) {
                result[key] = Number(result[key] || 0) + Number(value || 0);
            }
        }
    }

    return result;
}

function getSharedEffect(effectName) {
    const sources = [
        getEquippedWeapon(),
        ...(state?.accessories || []).map(id => accessoryCatalog[id]),
        ...(state?.skills || []).map(id => skillCatalog[id])
    ];
    const itemEffects = sources.reduce(
        (sum, source) => sum + Number(source?.effects?.[effectName] || 0),
        0
    );

    return itemEffects + Number(getAccessorySetEffects()[effectName] || 0);
}

function formatEffectText(effects = {}) {
    return Object.entries(effects)
        .filter(([key, value]) => Number(value) !== 0)
        .map(([key, value]) => {
            const definition = effectDefinitions[key];
            const amount = Number(value);
            if (!definition)
                return `${key}: ${amount > 0 ? "+" : ""}${amount}`;
            if (definition.type === "rate")
                return `${definition.label} ${Math.round(amount * 100)}%`;
            return `${definition.label} ${amount > 0 ? "+" : ""}${amount}`;
        })
        .join(" · ");
}

function grantAccessory(id) {
    if (!accessoryCatalog[id] || state.accessories.includes(id) || state.accessories.length >= MAX_ACCESSORIES) return false;
    state.accessories.push(id);
    return true;
}

function grantSkill(id) {
    if (!skillCatalog[id] || state.skills.includes(id)) return false;
    state.skills.push(id);
    return true;
}

function processAccessoryRewards(queue, logs, onComplete, contextLabel = "새 장신구") {
    const choices = document.getElementById("choices");
    const processNext = index => {
        if (index >= queue.length) {
            onComplete();
            return;
        }
        const id = queue[index];
        const incoming = accessoryCatalog[id];
        if (!incoming) {
            logs.push(`장신구 획득 실패: 알 수 없는 장신구 (${id})`);
            processNext(index + 1);
            return;
        }
        if (state.accessories.includes(id)) {
            logs.push(`장신구 획득 실패: 이미 보유 중인 장신구 (${incoming.name})`);
            processNext(index + 1);
            return;
        }
        if (state.accessories.length < MAX_ACCESSORIES) {
            if (grantAccessory(id)) logs.push(`장신구 획득: ${incoming.name}`);
            processNext(index + 1);
            return;
        }

        choices.innerHTML = "";
        choices.classList.remove("hidden");
        const message = document.createElement("p");
        message.textContent = `${contextLabel} [${incoming.name}]를 획득하려면 기존 장신구를 교체해야 합니다.`;
        choices.appendChild(message);

        state.accessories.forEach((oldId, slot) => {
            const oldItem = accessoryCatalog[oldId];
            if (!oldItem) return;
            const button = document.createElement("button");
            button.className = "choice";
            button.innerHTML = `${escapeHtml(oldItem.name)} 버리고 획득<small>${escapeHtml(incoming.name)}으로 교체합니다.</small>`;
            button.onclick = () => {
                state.accessories[slot] = id;
                logs.push(`장신구 교체: ${oldItem.name} → ${incoming.name}`);
                render();
                processNext(index + 1);
            };
            choices.appendChild(button);
        });

        const decline = document.createElement("button");
        decline.className = "choice";
        decline.textContent = "장신구 획득 포기";
        decline.onclick = () => {
            logs.push(`장신구 획득 포기: ${incoming.name}`);
            processNext(index + 1);
        };
        choices.appendChild(decline);
    };
    processNext(0);
}
function getWeaponMastery(type) {
    return Number(state?.weaponMastery?.[type] || 0);
}
function getMasteryLevel(type) {
    return masteryLevels.reduce((current, level) =>
        getWeaponMastery(type) >= level.value ? level : current, masteryLevels[0]);
}
function addWeaponMastery(type, amount) {
    if (!weaponTypes[type]) return;
    state.weaponMastery[type] = getWeaponMastery(type) + amount;
}
function grantWeapon(id) {
    const weapon = weaponCatalog[id];
    if (!weapon) return false;
    if (state.weapons.includes(id)) return false;
    if (state.weapons.length >= MAX_WEAPONS) return false;
    state.weapons.push(id);
    if (!state.equippedWeapon) state.equippedWeapon = id;
    return true;
}
function processWeaponRewards(queue, logs, onComplete, contextLabel = "새 무기") {
    const choices = document.getElementById("choices");

    const processNext = index => {
        if (index >= queue.length) {
            onComplete();
            return;
        }

        const weaponId = queue[index];
        const newWeapon = weaponCatalog[weaponId];

        if (!newWeapon) {
            logs.push(`무기 획득 실패: 알 수 없는 무기 (${weaponId})`);
            processNext(index + 1);
            return;
        }

        if (state.weapons.includes(weaponId)) {
            logs.push(`무기 획득 실패: 이미 보유 중인 무기 (${newWeapon.name})`);
            processNext(index + 1);
            return;
        }

        if (state.weapons.length < MAX_WEAPONS) {
            if (grantWeapon(weaponId)) logs.push(`무기 획득: ${newWeapon.name}`);
            processNext(index + 1);
            return;
        }

        choices.innerHTML = "";
        choices.classList.remove("hidden");

        const message = document.createElement("p");
        message.textContent = `${contextLabel} [${newWeapon.name}]를 획득하려면 기존 무기를 교체해야 합니다.`;
        choices.appendChild(message);

        state.weapons.forEach((oldId, weaponIndex) => {
            const oldWeapon = weaponCatalog[oldId];
            if (!oldWeapon) return;

            const button = document.createElement("button");
            button.className = "choice";
            button.innerHTML =
                `${escapeHtml(oldWeapon.name)} 버리고 획득` +
                `<small>${escapeHtml(newWeapon.name)}으로 교체합니다.</small>`;

            button.onclick = () => {
                const wasEquipped = state.equippedWeapon === oldId;
                state.weapons[weaponIndex] = weaponId;
                if (wasEquipped) state.equippedWeapon = weaponId;
                logs.push(`무기 교체: ${oldWeapon.name} → ${newWeapon.name}`);
                processNext(index + 1);
            };
            choices.appendChild(button);
        });

        const declineButton = document.createElement("button");
        declineButton.className = "choice";
        declineButton.textContent = "무기 획득 포기";
        declineButton.onclick = () => {
            logs.push(`무기 획득 포기: ${newWeapon.name}`);
            processNext(index + 1);
        };
        choices.appendChild(declineButton);
    };

    processNext(0);
}
function renderWeaponPanel() {
    if (!state) return;
    let panel = document.getElementById("weaponPanel");
    if (!panel) {
        const weaponSidebar = document.getElementById("weaponSidebar");
        if (!weaponSidebar) return;
        panel = document.createElement("section");
        panel.id = "weaponPanel";
        panel.className = "card";
        weaponSidebar.appendChild(panel);
    }

    const equipped = getEquippedWeapon();
    const weaponRows = state.weapons.map(id => {
        const weapon = weaponCatalog[id];
        if (!weapon) return "";
        const selected = id === state.equippedWeapon;
        const effects = weapon.effects || {};
        const effectText = formatEffectText(effects);
        return `<div class="weapon-row">
            <div class="weapon-item">
                <details class="item-details" data-detail-id="${escapeHtml(id)}" ${expandedWeaponDetails.has(id) ? "open" : ""}>
                    <summary>
                        <b>${escapeHtml(weapon.name)}</b>
                        <small>${escapeHtml(weaponTypes[weapon.type])} · 공격력 +${weapon.attack}</small>
                    </summary>
                    <div class="item-detail-content">
                        <small class="weapon-description">${escapeHtml(weapon.description || "설명 없음")}</small>
                        ${effectText ? `<small class="weapon-effects">${escapeHtml(effectText)}</small>` : ""}
                    </div>
                </details>
            </div>
            ${selected ? '<span class="weapon-equipped">장착 중</span>'
                : `<button type="button" class="weapon-equip" data-weapon="${escapeHtml(id)}">장착</button>`}
        </div>`;
    }).join("");

    const masteryRows = Object.entries(weaponTypes).map(([type, label]) => {
        const value = getWeaponMastery(type);
        const level = getMasteryLevel(type);
        const next = masteryLevels.find(item => item.value > value);
        if (!next) {
            return `
                <div class="mastery-row">
                    <div><b>${label} · 달인</b><small>숙련도 ${value} · 전투 보너스 +${level.bonus} · 최대 등급</small></div>
                    <div class="mastery-bar"><div style="width:100%"></div></div>
                </div>`;
        }
        const current = value - level.value;
        const required = next.value - level.value;
        const percent = Math.max(0, Math.min(100, current / required * 100));
        return `
            <div class="mastery-row">
                <div><b>${label} · ${level.name}</b><small>${current} / ${required} · 총 ${value} · 전투 보너스 +${level.bonus}</small></div>
                <div class="mastery-bar"><div style="width:${percent}%"></div></div>
            </div>`;
    }).join("");

    panel.innerHTML = `
        <div class="weapon-layout">
            <div class="weapon-section">
                <h3>무기</h3>
                <p class="muted">장착 무기: ${escapeHtml(equipped.name)} · ${escapeHtml(weaponTypes[equipped.type])} · 공격력 +${equipped.attack}</p>
                <div class="weapon-list">${weaponRows || '<small>보유 무기가 없습니다.</small>'}</div>
            </div>
            <div class="mastery-section">
                <h3>무기 숙련도</h3>
                <div class="mastery-list">${masteryRows}</div>
            </div>
        </div>`;

    panel.querySelectorAll("details[data-detail-id]").forEach(details => {
        details.addEventListener("toggle", () => {
            const id = details.dataset.detailId;
            if (details.open) expandedWeaponDetails.add(id);
            else expandedWeaponDetails.delete(id);
        });
    });
    panel.querySelectorAll("[data-weapon]").forEach(button => {
        button.addEventListener("click", () => {
            const id = button.dataset.weapon;
            if (!state.weapons.includes(id)) return;
            state.equippedWeapon = id;
            renderWeaponPanel();
        });
    });
}

function renderAccessoryPanel() {
    if (!state) return;
    let panel = document.getElementById("accessoryPanel");
    if (!panel) {
        panel = document.createElement("section");
        panel.id = "accessoryPanel";
        panel.className = "card accessory-panel";
        document.getElementById("weaponSidebar")?.appendChild(panel);
    }
    const accessoryCounts = new Map();
    for (const id of state.accessories || []) {
        const setId = accessoryCatalog[id]?.setBonus?.id;
        if (setId) accessoryCounts.set(setId, (accessoryCounts.get(setId) || 0) + 1);
    }
    const equippedSetId = getEquippedWeapon()?.setId;
    const rows = (state.accessories || []).map(id => {
        const item = accessoryCatalog[id];
        if (!item) return "";
        const effectText = item.effectDescription || formatEffectText(item.effects || {});
        const bonus = item.setBonus;
        let setText = "";
        if (bonus?.id) {
            const count = accessoryCounts.get(bonus.id) || 0;
            const twoActive = count >= 2;
            const threeActive = twoActive && equippedSetId === bonus.id;
            const twoText = bonus.twoPieceDescription || formatEffectText(bonus.twoPieceEffects || {});
            const threeText = bonus.threePieceDescription || formatEffectText(bonus.threePieceEffects || {});
            setText = `<small>세트 효과 (장신구 2개 · ${twoActive ? "활성화" : "미활성화"}): ${escapeHtml(twoText || "효과 미설정")}</small>` +
                (bonus.threePieceEffects || bonus.threePieceDescription
                    ? `<small>세트 효과 (세트 무기 · ${threeActive ? "활성화" : "미활성화"}): ${escapeHtml(threeText || "효과 미설정")}</small>`
                    : "");
        }
        return `<article class="accessory-row">
            <details class="item-details" data-detail-id="${escapeHtml(id)}" ${expandedAccessoryDetails.has(id) ? "open" : ""}>
                <summary><b>${escapeHtml(item.name)}</b></summary>
                <div class="item-detail-content">
                    <p>${escapeHtml(item.description || "설명 없음")}</p>
                    ${effectText ? `<small>${escapeHtml(effectText)}</small>` : ""}
                    ${setText}
                </div>
            </details>
        </article>`;
    }).join("");
    panel.innerHTML = `
        <h3>장신구</h3>
        <p class="muted">장착 중: ${state.accessories.length}/${MAX_ACCESSORIES}</p>
        <div class="accessory-list">${rows || '<small class="muted">장착한 장신구가 없습니다.</small>'}</div>`;
    panel.querySelectorAll("details[data-detail-id]").forEach(details => {
        details.addEventListener("toggle", () => {
            const id = details.dataset.detailId;
            if (details.open) expandedAccessoryDetails.add(id);
            else expandedAccessoryDetails.delete(id);
        });
    });
}

function renderSkillPanel() {
    if (!state) return;
    let panel = document.getElementById("skillPanel");
    if (!panel) {
        panel = document.createElement("section");
        panel.id = "skillPanel";
        panel.className = "card skill-panel";
        document.getElementById("characterSidebar")?.appendChild(panel);
    }
    const rows = (state.skills || []).map(id => {
        const skill = skillCatalog[id];
        if (!skill) return "";
        const effectText = skill.effectDescription || formatEffectText(skill.effects || {});
        return `<article class="skill-row">
            <details class="item-details" data-detail-id="${escapeHtml(id)}" ${expandedSkillDetails.has(id) ? "open" : ""}>
                <summary><b>${escapeHtml(skill.name)}</b></summary>
                <div class="item-detail-content">
                    <p>${escapeHtml(skill.description || "설명 없음")}</p>
                    ${effectText ? `<small>${escapeHtml(effectText)}</small>` : ""}
                </div>
            </details>
        </article>`;
    }).join("");
    panel.innerHTML = `
        <h3>스킬</h3>
        <p class="muted">보유: ${state.skills.length}</p>
        <div class="skill-list">${rows || '<small class="muted">습득한 스킬이 없습니다.</small>'}</div>`;
    panel.querySelectorAll("details[data-detail-id]").forEach(details => {
        details.addEventListener("toggle", () => {
            const id = details.dataset.detailId;
            if (details.open) expandedSkillDetails.add(id);
            else expandedSkillDetails.delete(id);
        });
    });
}

function previewEffectText(effects = {}) {
    const parts = [];
    const labels = { hp: "HP", combat: "무력", asset: "자산", fame: "명성" };
    for (const [key, label] of Object.entries(labels)) {
        const amount = Number(effects[key] || 0);
        if (amount) parts.push(`${label} ${amount > 0 ? "+" : ""}${amount}`);
    }
    const added = effects.traitsAdd
        ? (Array.isArray(effects.traitsAdd) ? effects.traitsAdd : [effects.traitsAdd])
        : [];
    const removed = effects.traitsRemove
        ? (Array.isArray(effects.traitsRemove) ? effects.traitsRemove : [effects.traitsRemove])
        : [];
    if (added.length) parts.push(`특성 획득: ${added.join(", ")}`);
    if (removed.length) parts.push(`특성 제거: ${removed.join(", ")}`);
    const factionAdds = effects.factionsAdd
        ? (Array.isArray(effects.factionsAdd) ? effects.factionsAdd : [effects.factionsAdd])
        : [];
    const factionRemoves = effects.factionsRemove
        ? (Array.isArray(effects.factionsRemove) ? effects.factionsRemove : [effects.factionsRemove])
        : [];
    const factionPromotes = effects.factionsPromote
        ? (Array.isArray(effects.factionsPromote) ? effects.factionsPromote : [effects.factionsPromote])
        : [];
    factionAdds.forEach(item => {
        const id = typeof item === "string" ? item : item?.id;
        parts.push(`소속 가입: ${factions[id]?.name || id}`);
    });
    factionRemoves.forEach(id => parts.push(`소속 탈퇴: ${factions[id]?.name || id}`));
    factionPromotes.forEach(item => {
        const id = typeof item === "string" ? item : item?.id;
        parts.push(`소속 승급: ${factions[id]?.name || id}`);
    });
    const weapons = effects.weaponsAdd ? (Array.isArray(effects.weaponsAdd) ? effects.weaponsAdd : [effects.weaponsAdd]) : [];
    weapons.forEach(id => parts.push(`무기 획득: ${weaponCatalog[id]?.name || id}`));
    const accessories = effects.accessoriesAdd ? (Array.isArray(effects.accessoriesAdd) ? effects.accessoriesAdd : [effects.accessoriesAdd]) : [];
    accessories.forEach(id => parts.push(`장신구 획득: ${accessoryCatalog[id]?.name || id}`));
    const skills = effects.skillsAdd
        ? (Array.isArray(effects.skillsAdd) ? effects.skillsAdd : [effects.skillsAdd])
        : [];
    skills.forEach(id => parts.push(`스킬 습득: ${skillCatalog[id]?.name || id}`));

    if (Number(effects.weaponMastery) > 0) {
        parts.push(`장착 무기 숙련도 +${Number(effects.weaponMastery)}`);
    }
    // 다음 보스전 준비 효과 표시
    if (effects.bossAttackBonus) {
        parts.push(`다음 보스전 공격 판정 +${effects.bossAttackBonus}`);
    }

    if (effects.bossDefenseBonus) {
        parts.push(`다음 보스전 방어·회피 판정 +${effects.bossDefenseBonus}`);
    }

    if (effects.bossDamageBonus) {
        parts.push(`다음 보스전 피해 +${effects.bossDamageBonus}`);
    }

    if (effects.bossDamageReduction) {
        parts.push(`다음 보스전 받는 피해 -${effects.bossDamageReduction}`);
    }

    return parts.join(" · ");
}
function choicePreviewText(choice) {
    // 랜덤 결과 선택지는 개별 결과와 보상을 표시하지 않습니다.
    if (choice.randomOutcomes) return "";

    if (choice.roll) {
        const success = previewEffectText(choice.success?.effects || {});
        const failure = previewEffectText(choice.failure?.effects || {});

        if (success || failure) {
            return `성공: ${success || "변화 없음"} / 실패: ${failure || "변화 없음"}`;
        }
    }

    const preview = previewEffectText(choice.effects || {});

    const weapon = weaponCatalog[choice._weaponRandomId];
    const accessory = accessoryCatalog[choice._accessoryRandomId];
    const randomRewards = [
        weapon ? `무기 획득: ${weapon.name}` : "",
        accessory ? `장신구 획득: ${accessory.name}` : ""
    ].filter(Boolean);

    return [...(preview ? [preview] : []), ...randomRewards].join(" · ");
}

function getChoiceWeaponRewardGroups(choice) {
    const groups = [];
    const addGroup = (label, effects) => {
        if (!effects) return;
        const ids = [];
        const additions = effects.weaponsAdd
            ? (Array.isArray(effects.weaponsAdd) ? effects.weaponsAdd : [effects.weaponsAdd])
            : [];
        ids.push(...additions);

        if (effects.weaponRandom) {
            const weaponId = effects._weaponRandomId || choice._weaponRandomId;
            if (weaponId) ids.push(weaponId);
        }

        const weapons = [...new Set(ids)]
            .map(id => ({ id, weapon: weaponCatalog[id] }))
            .filter(item => item.weapon);
        const accessoryIds = effects.accessoriesAdd
            ? (Array.isArray(effects.accessoriesAdd) ? effects.accessoriesAdd : [effects.accessoriesAdd])
            : [];
        if (effects.accessoryRandom) {
            const accessoryId = effects._accessoryRandomId || choice._accessoryRandomId;
            if (accessoryId) accessoryIds.push(accessoryId);
        }
        const accessories = [...new Set(accessoryIds)]
            .map(id => ({ id, accessory: accessoryCatalog[id] }))
            .filter(item => item.accessory);
        const skillIds = effects.skillsAdd
            ? (Array.isArray(effects.skillsAdd) ? effects.skillsAdd : [effects.skillsAdd])
            : [];
        const skills = [...new Set(skillIds)]
            .map(id => ({ id, skill: skillCatalog[id] }))
            .filter(item => item.skill);
        if (weapons.length || accessories.length || skills.length) {
            groups.push({ label, weapons, accessories, skills });
        }
    };

    if (choice.roll) {
        addGroup("판정 성공 시", choice.success?.effects);
        addGroup("판정 실패 시", choice.failure?.effects);
    } else if (choice.randomOutcomes) {
        choice.randomOutcomes.forEach((outcome, index) => {
            addGroup(outcome.result || `확률 결과 ${index + 1}`, outcome.effects);
        });
    } else {
        addGroup("선택 보상", choice.effects);
    }
    return groups;
}

function showWeaponRewardDetails(groups) {
    let modal = document.getElementById("rewardDetailsModal");
    if (!modal) {
        modal = document.createElement("div");
        modal.id = "rewardDetailsModal";
        modal.className = "reward-details-backdrop hidden";
        modal.innerHTML = `
            <section class="reward-details-dialog" role="dialog" aria-modal="true" aria-labelledby="rewardDetailsTitle">
                <div class="reward-details-header">
                    <h2 id="rewardDetailsTitle">보상 상세 정보</h2>
                    <button type="button" class="reward-details-close" aria-label="닫기">닫기</button>
                </div>
                <div class="reward-details-content"></div>
            </section>
        `;
        document.body.appendChild(modal);
        const close = () => modal.classList.add("hidden");
        modal.querySelector(".reward-details-close").addEventListener("click", close);
        modal.addEventListener("click", event => {
            if (event.target === modal) close();
        });
        document.addEventListener("keydown", event => {
            if (event.key === "Escape" && !modal.classList.contains("hidden")) close();
        });
    }

    const content = modal.querySelector(".reward-details-content");
    content.innerHTML = "";
    groups.forEach(group => {
        const section = document.createElement("section");
        section.className = "reward-details-group";
        const heading = document.createElement("h3");
        heading.textContent = group.label;
        section.appendChild(heading);

        group.weapons.forEach(({ weapon }) => {
            const article = document.createElement("article");
            article.className = "reward-weapon-detail";
            const name = document.createElement("h4");
            name.textContent = weapon.name;
            article.appendChild(name);

            const stats = document.createElement("p");
            stats.className = "muted";
            stats.textContent = `${weaponTypes[weapon.type] || weapon.type} · 공격력 +${weapon.attack}`;
            article.appendChild(stats);

            const description = document.createElement("p");
            description.textContent = weapon.description || "상세 설명이 등록되지 않은 무기입니다.";
            article.appendChild(description);

            const effects = weapon.effects || {};
            const effectTexts = formatEffectText(effects);
            const effect = document.createElement("p");
            effect.className = "reward-weapon-effects";
            effect.textContent = effectTexts
                ? `특수 효과: ${effectTexts}`
                : "특수 효과 없음";
            article.appendChild(effect);
            section.appendChild(article);
        });

        (group.accessories || []).forEach(({ accessory }) => {
            const article = document.createElement("article");
            article.className = "reward-weapon-detail";
            const name = document.createElement("h4");
            name.textContent = accessory.name;
            article.appendChild(name);
            const description = document.createElement("p");
            description.textContent = accessory.description || "상세 설명이 등록되지 않은 장신구입니다.";
            article.appendChild(description);
            const effect = document.createElement("p");
            effect.className = "reward-weapon-effects";
            effect.textContent = accessory.effectDescription ||
                formatEffectText(accessory.effects || {}) ||
                "등록된 효과 설명이 없습니다.";
            article.appendChild(effect);
            section.appendChild(article);
        });

        (group.skills || []).forEach(({ skill }) => {
            const article = document.createElement("article");
            article.className = "reward-weapon-detail";
            const name = document.createElement("h4");
            name.textContent = skill.name;
            article.appendChild(name);
            const description = document.createElement("p");
            description.textContent = skill.description || "설명 없음";
            article.appendChild(description);
            const effect = document.createElement("p");
            effect.className = "reward-weapon-effects";
            effect.textContent = skill.effectDescription ||
                formatEffectText(skill.effects || {}) ||
                "등록된 효과 설명이 없습니다.";
            article.appendChild(effect);
            section.appendChild(article);
        });
        content.appendChild(section);
    });
    modal.classList.remove("hidden");
    modal.querySelector(".reward-details-close").focus();
}

function startGame(name, seed) {
    expandedWeaponDetails.clear();
    expandedAccessoryDetails.clear();
    expandedSkillDetails.clear();
    // 이전 보스전 상태 초기화
    stopRaidSync();
    stopBossBgm();

    rng = makeRng(seed);
    const weaponIds = Object.entries(weaponCatalog)
        .filter(([, weapon]) => weapon.tier === "basic")
        .map(([id]) => id);

    const startingWeaponId =
        selectedStartWeapon !== "random" && weaponCatalog[selectedStartWeapon]
            ? selectedStartWeapon
            : weaponIds[randInt(weaponIds.length)];
    state = {
        name: name || "이름 없는 용병",
        runId: crypto.randomUUID(),
        seed,
        hp: 100,
        maxhp: 100,
        stats: { combat: 1, asset: 1, fame: 1 },
        traits: [],
        factions: {},
        weapons: [startingWeaponId],
        equippedWeapon: startingWeaponId,
        accessories: [],
        skills: [],
        weaponMastery: { sword: 0, blunt: 0, polearm: 0, ranged: 0, magic: 0 },
        turn: 0, progress: 1, completedEvents: 0, stageEventCount: 0,
        cycleEventCount: 0,
        normalBossTarget: null,
        gateBossTarget: rollBossTarget("gate"),

        normalBossTriggered: false,
        gateBossTriggered: false,

        normalBossPreview: null,
        gateBossPreview: null,
        hiddenBossSeen: [],
        eventFlags: [],
        // 인연 시스템
        bonds: {},
        bondEventQueue: [],
        bondEventsSeen: [],
        currentBondEventId: null,

        quests: {},
        // 숨겨진 누적 스택
        stacks: {
            karma: 0
        },

        // 다음 보스전 준비 효과
        bossPreparation: {
            bossAttackBonus: 0,
            bossDefenseBonus: 0,
            bossDamageBonus: 0,
            bossDamageReduction: 0
        },

        boss: null,
        seen: [],
        eventQueue: [],
        dead: false,
        runCleared: false,
        log: []
    };
    prepareBossPreviews();
    document.getElementById("start").classList.add("hidden");
    document.getElementById("game").classList.remove("hidden");
    document.getElementById("dead").classList.add("hidden");
    document.getElementById("cleared").classList.add("hidden");
    document.getElementById("choices").classList.remove("hidden");
    document.getElementById("nameDisplay").textContent = state.name;
    document.getElementById("seedDisplay").textContent = seed;
    render();
    startBackground();
}
function allEvents() { return [...defaultEvents, ...userEvents]; }
function startBackground() {
    const candidates = startEvents
        .filter(e => Number(e.spawnWeight ?? 1) > 0)
        .map(e => ({ ...e, weight: Number(e.spawnWeight ?? 1) }));
    const chosen = chooseWeighted(candidates);
    if (!chosen) {
        nextEvent();
        return;
    }
    showEvent(chosen, false);
}
function eventProgressMatches(e) {
    const progress = e.progress ?? 1;

    return typeof progress === "number"
        ? progress === state.progress
        : (
            (progress.min === undefined || state.progress >= progress.min) &&
            (progress.max === undefined || state.progress <= progress.max)
        );
}

function eligibleEvents() {
    return allEvents().filter(e => {
        return eventProgressMatches(e) &&
        checkTraitRequirement(e.traitRequirement) &&
        checkTraitExclusion(e.traitExclusion) &&
        checkEventSeenRequirement(e.eventSeenRequirement) &&
        checkEventSeenExclusion(e.eventSeenExclusion) &&
        checkEventFlagRequirement(e.eventFlagRequirement) &&
        checkEventFlagExclusion(e.eventFlagExclusion) &&
        checkStatRequirement(e.statRequirement) &&
        checkQuestRequirement(e.questRequirement) &&
        checkStackRequirement(e.stackRequirement) &&
        checkStatExclusion(e.statExclusion) &&
        checkFactionRequirement(e.checkFactionRequirement) &&
        checkFactionExclusion(e.factionExclusion) &&
        checkFactionGroupExclusion(e.factionGroupExclusion) &&
        !(e.choices || []).some(choice =>
            choice.hiddenBoss &&
            state.hiddenBossSeen.includes(choice.hiddenBoss)
        );
      });
}
function prepareCycle() {
    // 현재 진행도에 해당하는 모든 이벤트를 추첨 대상으로 삼습니다.
    // 특성, 퀘스트, 플래그 등의 조건은 여기서 검사하지 않습니다.
    const candidates = allEvents().filter(eventProgressMatches);

    // 이벤트별 출현 확률 판정
    const selected = candidates.filter(e => {
        const chance = getEventSpawnChance(e);

        return chance >= 100 || (chance > 0 && randInt(100) < chance);
    });

    // 선정된 이벤트를 무작위 순서로 배치
    state.eventQueue = shuffle(selected);

    // 새로운 사이클의 출현 횟수 초기화
    state.cycleEventCount = 0;
    state.seen = [];
}
// 사건별 소속 출현 확률 배율 적용
function getEventSpawnChance(event) {
    let chance = Number(event.spawnChance ?? 100);

    for (const factionId of Object.keys(state.factions || {})) {
        const multiplier = event.factionSpawnMultiplier?.[factionId];

        if (multiplier !== undefined) {
            chance *= Number(multiplier);
        }
    }

    return Math.max(0, Math.min(100, chance));
}
function nextEvent() {
    if (state.dead || state.runCleared || state.boss)
        return;

    if (checkBossTrigger())
        return;

    // 사이클이 없거나 최대 출현 횟수에 도달하면 새 사이클 시작
    if (
        !state.eventQueue ||
        state.eventQueue.length === 0 ||
        state.cycleEventCount >= MAX_CYCLE_EVENTS
    ) {
        prepareCycle();
    }

    state.turn++;

    // 현재 조건을 충족하는 이벤트 중 가장 먼저 배치된 이벤트 탐색
    const eligible = eligibleEvents();

    const eligibleIndex = state.eventQueue.findIndex(chosen =>
        eligible.some(event => event.id === chosen.id)
    );

    // 현재 출현 가능한 이벤트가 하나도 없는 경우
    if (eligibleIndex === -1) {
        state.log.unshift(
            `[${state.turn}] 사건 없음\n이번 순환에는 출현 가능한 사건이 없습니다.`
        );

        document.getElementById("log").textContent =
            state.log.join("\n\n");

        document.getElementById("eventCategory").textContent = "사건 없음";
        document.getElementById("eventTitle").textContent = "조용한 순간";
        document.getElementById("eventText").textContent =
            "이번에는 아무 일도 일어나지 않았습니다.";

        document.getElementById("choices").innerHTML = "";

        render();

        setTimeout(() => {
            if (!state.dead && !state.runCleared) {
                state.eventQueue = [];
                nextEvent();
            }
        }, 1000);

        return;
    }

    // 출현 가능한 이벤트를 큐에서 제거
    const [chosen] = state.eventQueue.splice(eligibleIndex, 1);

    // 실제 출현 횟수 증가
    state.cycleEventCount++;

    state.seen.push(chosen.id);

    showEvent(chosen, true);
}
function completeGeneralEvent() {
    state.completedEvents++;
    state.stageEventCount++;
    render();
}
function matchesBossCondition(value, required) {
    if (required === undefined || required === null)
        return true;
    const values = Array.isArray(required) ? required : [required];
    return values.every(item => value(item));
}

function isDefaultBossPoolBlocked(requirement) {
    if (!requirement) return false;

    const traitBlocked = (requirement.traits || []).some(
        trait => hasTrait(trait)
    );

    const factionBlocked = (requirement.factions || []).some(
        factionId => hasFaction(factionId)
    );

    const questBlocked = (requirement.quests || []).some(
        quest => checkQuestRequirement(quest)
    );

    return traitBlocked || factionBlocked || questBlocked;
}

function getBossPoolCandidates(basePool = [], conditionalPool = []) {
    const candidates = [];

    // 기본 보스 후보
    for (const entry of basePool) {
        const isDuo = Array.isArray(entry?.ids);
        const ids = isDuo ? entry.ids : [
            typeof entry === "string" ? entry : entry?.id
        ];

        const weight = typeof entry === "string"
            ? 100
            : Number(entry?.weight ?? 100);

        if (
            ids.length !== (isDuo ? 2 : 1) ||
            new Set(ids).size !== ids.length ||
            !ids.every(id => id && bosses[id]) ||
            !Number.isFinite(weight) ||
            weight <= 0
        ) {
            continue;
        }

        candidates.push(
            isDuo
                ? {
                    ids,
                    weight,
                    isDuo: true,
                    intro: entry.intro || "",
                    bgm: entry.bgm || ""
                }
                : {
                    id: ids[0],
                    weight,
                    isDuo: false
                }
        );
    }

    // 조건부 보스 후보
    for (const entry of conditionalPool) {
        if (!entry) continue;

        const isDuo = Array.isArray(entry.ids);
        const ids = isDuo ? entry.ids : [entry.id];

        if (
            ids.length !== (isDuo ? 2 : 1) ||
            new Set(ids).size !== ids.length ||
            !ids.every(id => id && bosses[id])
        ) {
            continue;
        }

        const factionOk = matchesBossCondition(
            factionId => !!state.factions?.[factionId],
            entry.factionRequirement
        );

        const traitOk = matchesBossCondition(
            trait => hasTrait(trait),
            entry.traitRequirement
        );

        const questOk = checkQuestRequirement(
            entry.questRequirement
        );

        const factionExcluded = matchesBossCondition(
            factionId => !state.factions?.[factionId],
            entry.factionExclusion
        );

        const traitExcluded = matchesBossCondition(
            trait => !hasTrait(trait),
            entry.traitExclusion
        );

        const questExcluded = entry.questExclusion
        ? !checkQuestRequirement(entry.questExclusion)
        : true;

        const weight = Number(entry.weight ?? 100);

        if (
            factionOk &&
            traitOk &&
            questOk &&
            factionExcluded &&
            traitExcluded &&
            questExcluded &&
            Number.isFinite(weight) &&
            weight > 0
        ) {
            candidates.push(
                isDuo
                    ? {
                        ids,
                        weight,
                        isDuo: true,
                        intro: entry.intro || "",
                        bgm: entry.bgm || ""
                    }
                    : {
                        id: ids[0],
                        weight,
                        isDuo: false
                    }
            );
        }
    }

    return candidates;
}


// 가중치에 따라 보스 후보 하나를 선택합니다.
function chooseBossCandidate(basePool, conditionalPool = []) {
    const candidates = getBossPoolCandidates(
        basePool,
        conditionalPool
    );

    const totalWeight = candidates.reduce(
        (sum, candidate) => sum + candidate.weight,
        0
    );

    if (!candidates.length || totalWeight <= 0)
        return null;

    let roll = rng() * totalWeight;

    for (const candidate of candidates) {
        roll -= candidate.weight;

        if (roll < 0)
            return candidate;
    }

    return candidates[candidates.length - 1];
}

// 기존 코드와의 호환을 위한 ID 반환 함수
function chooseBossFromPool(basePool, conditionalPool) {
    return chooseBossCandidate(
        basePool,
        conditionalPool
    )?.id || null;
}
function prepareBossPreviews() {
    const stage = bossStages[state.progress];

    if (!stage) {
        state.normalBossPreview = null;
        state.gateBossPreview = null;
        return;
    }

    // 일반 보스 기본 후보 추첨
    state.normalBossPreview = state.progress >= 2
        ? chooseBossCandidate(stage.normalPool || [])
        : null;

    // 관문 보스 기본 후보 추첨
    state.gateBossPreview = chooseBossCandidate(
        stage.gatePool || []
    );
}
function chooseFinalBoss(
    previewBoss,
    conditionalPool,
    defaultPoolBlocked = false
) {
    const basePool = (
        previewBoss && !defaultPoolBlocked
    ) ? [previewBoss] : [];

    const candidates = getBossPoolCandidates(
        basePool,
        conditionalPool || []
    );

    const totalWeight = candidates.reduce(
        (sum, candidate) => sum + candidate.weight,
        0
    );

    if (!candidates.length || totalWeight <= 0)
        return null;

    let roll = rng() * totalWeight;

    for (const candidate of candidates) {
        roll -= candidate.weight;

        if (roll < 0)
            return candidate;
    }

    return candidates[candidates.length - 1];
}

function getBossPreviewText() {
    if (state.boss) {
        if (state.boss.duo) {
            const names = state.boss.members
                .map(member => bosses[member.id]?.name)
                .filter(Boolean);

            return `현재 보스: ${names.join(" & ")}`;
        }

        return `현재 보스: ${
            bosses[state.boss.id]?.name || "알 수 없음"
        }`;
    }

    let bossType;
    let previewBoss;
    let conditionalPool;

    if (
        state.progress >= 2 &&
        !state.normalBossTriggered
    ) {
        bossType = "일반";
        previewBoss = state.normalBossPreview;
        conditionalPool =
            bossStages[state.progress]?.normalConditionalPool || [];

    } else if (!state.gateBossTriggered) {
        bossType = "관문";
        previewBoss = state.gateBossPreview;
        conditionalPool =
            bossStages[state.progress]?.gateConditionalPool || [];

    } else {
        return "이번 단계 보스 완료";
    }

    const names = [];

    const defaultPoolBlocked = isDefaultBossPoolBlocked(
        bossType === "일반"
            ? bossStages[state.progress]?.normalPoolExclusion
            : bossStages[state.progress]?.gatePoolExclusion
    );

    // 미리 추첨한 기본 보스
    if (previewBoss && !defaultPoolBlocked) {
        const ids = previewBoss.isDuo
            ? previewBoss.ids
            : [previewBoss.id];

        const bossNames = ids
            .map(id => bosses[id]?.name)
            .filter(Boolean);

        if (bossNames.length === ids.length) {
            names.push(bossNames.join(" & "));
        }
    }

    // 현재 조건을 만족하는 조건부 보스
    const conditionalCandidates = getBossPoolCandidates(
        [],
        conditionalPool
    );

    conditionalCandidates.forEach(candidate => {
        const ids = candidate.isDuo
            ? candidate.ids
            : [candidate.id];

        const bossNames = ids
            .map(id => bosses[id]?.name)
            .filter(Boolean);

        if (bossNames.length !== ids.length) return;

        const name = bossNames.join(" & ");

        if (!names.includes(name)) {
            names.push(name);
        }
    });

    if (names.length === 0) {
        return "예정된 보스가 없습니다.";
    }

    return `다음 ${bossType} 보스 출현 예정: ${names.join(" 또는 ")}`;
}

function checkBossTrigger() {
    const stage = bossStages[state.progress];

    if (!stage)
        return false;

    // 2~4단계의 일반 보스
    if (
        state.progress >= 2 &&
        !state.normalBossTriggered &&
        state.stageEventCount >= state.normalBossTarget
    ) {
        state.normalBossTriggered = true;

        const bossCandidate = chooseFinalBoss(
            state.normalBossPreview,
            stage.normalConditionalPool || [],
            isDefaultBossPoolBlocked(stage.normalPoolExclusion)
        );

        if (bossCandidate) {
            if (bossCandidate.isDuo) {
                bossEncounter(
                    bossCandidate.ids,
                    "normal",
                    bossCandidate.intro,
                    bossCandidate.bgm
                );
            } else {
                bossEncounter(bossCandidate.id, "normal");
            }

            return true;
        }

        state.log.unshift("일반 보스 후보가 없어 해당 조우를 건너뜁니다.");
    }

    // 관문 보스
    if (
        !state.gateBossTriggered &&
        state.stageEventCount >= state.gateBossTarget
    ) {
        state.gateBossTriggered = true;

        const bossCandidate = chooseFinalBoss(
            state.gateBossPreview,
            stage.gateConditionalPool || [],
            isDefaultBossPoolBlocked(stage.gatePoolExclusion)
        );

        if (bossCandidate) {
            if (bossCandidate.isDuo) {
                bossEncounter(
                    bossCandidate.ids,
                    "gate",
                    bossCandidate.intro,
                    bossCandidate.bgm
                );
            } else {
                bossEncounter(bossCandidate.id, "gate");
            }

            return true;
        }

        state.log.unshift(
            "관문 보스 후보가 없어 진행할 수 없습니다. 보스 데이터를 확인해 주세요."
        );

        render();
        return true;
    }

    render();
    return false;
}
// 의뢰 보상 추가 획득
function applyFactionBonuses(event, effects = {}) {
    const adjusted = { ...effects };
    let bonusLog = "";

    const chance = getFactionEffect("questAssetBonusChance");

    if (
        event?.category === "의뢰" &&
        Number(adjusted.asset) > 0 &&
        chance > 0 &&
        rng() * 100 < chance
    ) {
        adjusted.asset = Number(adjusted.asset) + 1;
        bonusLog = "[모험가 등급] 효과로 추가 보수를 획득했습니다. (자산 +1)";
    }

    return { effects: adjusted, bonusLog };
}
function applyEffects(effects = {}) {
    const factionChanges = [];
        // 인연 만남 횟수 증가
        // 인연 상태 생성
    function ensureBondState(characterId) {
        if (!bondCharacters[characterId]) return null;

        if (!state.bonds[characterId]) {
            state.bonds[characterId] = {
                meetCount: 0,
                points: 0,
                unlocked: false,
                broken: false,
                ended: false
            };
        }

        // 기존 상태에 unlocked가 없을 경우 대비
        if (state.bonds[characterId].unlocked === undefined) {
            state.bonds[characterId].unlocked = false;
        }

        return state.bonds[characterId];
    }

    // 인연 만남 횟수 증가
    if (effects.bondMeet) {
        const ids = Array.isArray(effects.bondMeet)
            ? effects.bondMeet
            : [effects.bondMeet];

        ids.forEach(characterId => {
            const bond = ensureBondState(characterId);
            if (!bond) return;

            bond.meetCount++;
        });
    }

    // 인연 관계 해금
    if (effects.bondUnlock) {
        const ids = Array.isArray(effects.bondUnlock)
            ? effects.bondUnlock
            : [effects.bondUnlock];

        ids.forEach(characterId => {
            const bond = ensureBondState(characterId);
            if (!bond || bond.broken || bond.ended) return;

            bond.unlocked = true;
        });
    }

    // 인연 스택 증가 및 감소
    if (effects.bondAdd) {
        for (const [characterId, amount] of Object.entries(effects.bondAdd)) {
            const config = bondCharacters[characterId];
            const bond = ensureBondState(characterId);

            if (!config || !bond) continue;

            // 관계가 해금되고 유지 중일 때만 호감도 변경
            if (!bond.unlocked || bond.broken || bond.ended)
                continue;

            const value = Number(amount);

            if (!Number.isFinite(value)) continue;

            bond.points = Math.max(
                0,
                Math.min(config.max, bond.points + value)
            );
        }
    }

    // 인연 단절
    if (effects.bondBreak) {
        const ids = Array.isArray(effects.bondBreak)
            ? effects.bondBreak
            : [effects.bondBreak];

        ids.forEach(characterId => {
            if (!state.bonds[characterId]) return;

            state.bonds[characterId].broken = true;

            // 해당 캐릭터의 대기 이벤트 제거
            state.bondEventQueue = state.bondEventQueue.filter(eventId => {
                const event = bondEvents.find(e => e.id === eventId);
                return event?.characterId !== characterId;
            });
        });
    }

    // 인연 엔딩
    if (effects.bondEnd) {
        const ids = Array.isArray(effects.bondEnd)
            ? effects.bondEnd
            : [effects.bondEnd];

        ids.forEach(characterId => {
            if (!state.bonds[characterId]) return;

            state.bonds[characterId].ended = true;
        });
    }

    // 인연 이벤트 해금 조건 확인
    checkAvailableBondEvents();
    // 숨겨진 스택 증감
    if (effects.stacks) {
        for (const [stackId, amount] of Object.entries(effects.stacks)) {
            const value = Number(amount);

            if (!Number.isFinite(value)) continue;

            state.stacks[stackId] =
                Number(state.stacks[stackId] ?? 0) + value;
        }
    }
    if (effects.weaponsAdd) {
        const additions = Array.isArray(effects.weaponsAdd) ? effects.weaponsAdd : [effects.weaponsAdd];
        additions.forEach(id => {
            const weapon = weaponCatalog[id];
            if (grantWeapon(id)) factionChanges.push(`무기 획득: ${weapon.name}`);
            else factionChanges.push(`무기 획득 실패: ${weapon?.name || id} (보유 한도 ${MAX_WEAPONS}개 또는 이미 보유)`);
        });
    }
    if (effects.accessoriesAdd) {
        const additions = Array.isArray(effects.accessoriesAdd) ? effects.accessoriesAdd : [effects.accessoriesAdd];
        additions.forEach(id => {
            const item = accessoryCatalog[id];
            if (grantAccessory(id)) factionChanges.push(`장신구 획득: ${item.name}`);
            else factionChanges.push(`장신구 획득 실패: ${item?.name || id} (보유 한도 ${MAX_ACCESSORIES}개 또는 이미 보유)`);
        });
    }
    if (effects.skillsAdd) {
        const additions = Array.isArray(effects.skillsAdd)
            ? effects.skillsAdd
            : [effects.skillsAdd];
        additions.forEach(id => {
            const skill = skillCatalog[id];
            if (grantSkill(id)) {
                factionChanges.push(`스킬 습득: ${skill.name}`);
            } else {
                factionChanges.push(`스킬 습득 실패: ${skill?.name || id} (이미 보유했거나 존재하지 않는 스킬)`);
            }
        });
    }
    // 장착 무기 유형의 숙련도 증가
    if (Number(effects.weaponMastery) > 0) {
        const weapon = getEquippedWeapon();
        addWeaponMastery(weapon.type, Number(effects.weaponMastery));
        factionChanges.push(
            `${weaponTypes[weapon.type]} 숙련도 +${Number(effects.weaponMastery)}`
        );
    }
    state.hp += Number(effects.hp || 0);
        // 다음 보스전 준비 효과 누적
    if (effects.bossAttackBonus) {
        state.bossPreparation.bossAttackBonus +=
            Number(effects.bossAttackBonus);
    }

    if (effects.bossDefenseBonus) {
        state.bossPreparation.bossDefenseBonus +=
            Number(effects.bossDefenseBonus);
    }

    if (effects.bossDamageBonus) {
        state.bossPreparation.bossDamageBonus +=
            Number(effects.bossDamageBonus);
    }

    if (effects.bossDamageReduction) {
        state.bossPreparation.bossDamageReduction +=
            Number(effects.bossDamageReduction);
    }
    for (const k of statsKeys) {
        const max = k === "combat"
            ? combatLimitsByProgress[state.progress] ?? statLimits.combat.max
            : statLimits[k].max;

        state.stats[k] += Number(effects[k] || 0);
        state.stats[k] = Math.max(
            statLimits[k].min,
            Math.min(max, state.stats[k])
        );
    }
    state.hp = Math.max(0, Math.min(state.maxhp, state.hp));
    if (effects.traitsAdd) {
        const additions = Array.isArray(effects.traitsAdd) ? effects.traitsAdd : [effects.traitsAdd];
        additions.forEach(trait => { if (!state.traits.includes(trait))
            state.traits.push(trait); });
    }
    if (effects.traitsRemove) {
        const removals = Array.isArray(effects.traitsRemove) ? effects.traitsRemove : [effects.traitsRemove];
        removals.forEach(trait => { state.traits = state.traits.filter(t => t !== trait); });
    }
        // 이벤트 플래그 추가
    if (effects.eventFlagsAdd) {
        const additions = Array.isArray(effects.eventFlagsAdd)
            ? effects.eventFlagsAdd
            : [effects.eventFlagsAdd];

        additions.forEach(flag => {
            if (
                typeof flag === "string" &&
                flag.length > 0 &&
                !state.eventFlags.includes(flag)
            ) {
                state.eventFlags.push(flag);
            }
        });
    }

    // 이벤트 플래그 제거
    if (effects.eventFlagsRemove) {
        const removals = Array.isArray(effects.eventFlagsRemove)
            ? effects.eventFlagsRemove
            : [effects.eventFlagsRemove];

        removals.forEach(flag => {
            const index = state.eventFlags.indexOf(flag);

            if (index !== -1) {
                state.eventFlags.splice(index, 1);
                factionChanges.push(`이벤트 플래그 제거: ${flag}`);
            }
        });
    }
    if (effects.factionsAdd) {
        const additions = Array.isArray(effects.factionsAdd) ? effects.factionsAdd : [effects.factionsAdd];
        additions.forEach(item => {
            const id = typeof item === "string" ? item : item?.id;
            const rankId = typeof item === "string" ? null : item?.rank;
            if (addFaction(id, rankId)) {
                const faction = factions[id], rank = faction.ranks.find(r => r.id === state.factions[id].rank);
                factionChanges.push(`${faction.name} 가입 (${rank.name})`);
            }
            else
                factionChanges.push(`${factions[id]?.name || id} 가입 실패`);
        });
    }
    if (effects.factionsRemove) {
        const removals = Array.isArray(effects.factionsRemove) ? effects.factionsRemove : [effects.factionsRemove];
        removals.forEach(id => { if (removeFaction(id))
            factionChanges.push(`${factions[id]?.name || id} 탈퇴`); });
    }
    if (effects.factionsPromote) {
        const promotions = Array.isArray(effects.factionsPromote) ? effects.factionsPromote : [effects.factionsPromote];
        promotions.forEach(item => {
            const id = typeof item === "string" ? item : item?.id;
            const faction = factions[id];
            if (!faction || !hasFaction(id)) {
                factionChanges.push(`${faction?.name || id} 승급 실패`);
                return;
            }
            let rankId = typeof item === "string" ? null : item?.rank;
            if (!rankId) {
                const i = getFactionRankIndex(id);
                rankId = faction.ranks[i + 1]?.id;
            }
            if (promoteFaction(id, rankId)) {
                const rank = faction.ranks.find(r => r.id === rankId);
                factionChanges.push(`${faction.name} → ${rank.name} 승급`);
            }
            else
                factionChanges.push(`${faction.name} 승급 실패`);
        });
    }
    // 퀘스트 수락
if (effects.questAccept) {
    const quests = Array.isArray(effects.questAccept)
        ? effects.questAccept
        : [effects.questAccept];

    quests.forEach(id => {
        if (typeof id !== "string" || !id) return;

        const existing = state.quests[id];

        // 이미 진행 중이거나 완료한 퀘스트는 다시 수락하지 않음
        if (existing?.active || existing?.completed) return;

        state.quests[id] = {
            active: true,
            progress: 0,
            completed: false
        };

        factionChanges.push(`퀘스트 수락: ${id}`);
    });
}

// 퀘스트 진행도 증가
if (effects.questProgress) {
    for (const [id, amount] of Object.entries(effects.questProgress)) {
        const quest = state.quests[id];

        if (!quest || !quest.active || quest.completed) continue;

        const value = Number(amount);

        if (!Number.isFinite(value)) continue;

        quest.progress = Math.max(0, quest.progress + value);

        factionChanges.push(
            `퀘스트 진행도 증가: ${id} (${quest.progress})`
        );
    }
}

// 퀘스트 완료
if (effects.questComplete) {
    const quests = Array.isArray(effects.questComplete)
        ? effects.questComplete
        : [effects.questComplete];

    quests.forEach(id => {
        const quest = state.quests[id];

        if (!quest || !quest.active || quest.completed) return;

        quest.active = false;
        quest.completed = true;

        factionChanges.push(`퀘스트 완료: ${id}`);
    });
}
    return factionChanges;
}
// 보스 처치 시 세력별 추가 보상 처리
function applyBossFactionRewards(rewards = []) {
    const changes = [];

    rewards.forEach(reward => {
        const factionId = reward.faction;

        // 해당 세력에 가입한 경우에만 보상 적용
        if (reward.condition === "member" && !hasFaction(factionId)) {
            return;
        }

        // 승급 효과
        if (reward.effect === "promote") {
            const result = applyEffects({
                factionsPromote: factionId
            });

            changes.push(...result);
        }
    });

    return changes;
}
function effectSummary(effects = {}, factionChanges = []) {
    const labels = { hp: "HP", combat: "무력", asset: "자산", fame: "명성" };
    const prepLabels = {
        bossAttackBonus: "다음 보스전 공격 판정",
        bossDefenseBonus: "다음 보스전 방어·회피 판정",
        bossDamageBonus: "다음 보스전 피해",
        bossDamageReduction: "다음 보스전 받는 피해 감소"
    };

    const prepChanges = Object.entries(prepLabels)
        .filter(([key]) => Number(effects[key] || 0) !== 0)
        .map(([key, label]) =>
            `${label} +${Number(effects[key])}`
        );
    const changes = Object.entries(labels)
        .filter(([key]) => Number(effects[key] || 0) !== 0)
        .map(([key, label]) => {
            const amount = Number(effects[key]);
            const sign = amount > 0 ? "+" : "";
            return `${label} ${sign}${amount}`;
        })
        .join(" / ");
    const added = effects.traitsAdd
        ? (Array.isArray(effects.traitsAdd) ? effects.traitsAdd : [effects.traitsAdd])
        : [];
    const removed = effects.traitsRemove
        ? (Array.isArray(effects.traitsRemove) ? effects.traitsRemove : [effects.traitsRemove])
        : [];
    const traitChanges = [];
    if (added.length)
        traitChanges.push("특성 획득: " + added.join(", "));
    if (removed.length)
        traitChanges.push("특성 제거: " + removed.join(", "));
    return [
        changes,
        ...prepChanges,
        ...traitChanges,
        ...factionChanges
    ].filter(Boolean).join(" / ");
}
function tryRevive() {
    if (state.hp > 0 || !hasTrait("불사의 부적"))
        return false;
    state.traits = state.traits.filter(trait => trait !== "불사의 부적");
    if (!state.traits.includes("부활자"))
        state.traits.push("부활자");
    state.hp = Math.ceil(state.maxhp * 0.5);
    state.log.unshift(`[${state.turn}] 부활\n불사의 부적이 빛나며 당신을 되살렸다. HP가 최대치의 50%로 회복되었다.`);
    document.getElementById("log").textContent = state.log.join("\n\n");
    return true;
}
function finishEvent(countGeneral = true, delayMs = null) {
    if (state.hp <= 0) {
        tryRevive();

        if (state.hp <= 0) {
            state.hp = 0;
            state.dead = true;
            document.getElementById("choices").classList.add("hidden");
            document.getElementById("dead").classList.remove("hidden");
            render();
            return;
        }
    }

    // 현재 실행한 이벤트가 인연 이벤트인지 확인
    const wasBondEvent = !!state.currentBondEventId;

    if (wasBondEvent) {
        state.currentBondEventId = null;
    }

    // 일반 이벤트만 진행도에 반영
    if (countGeneral) {
        completeGeneralEvent();
    }

    render();

    setTimeout(() => {
        if (state.dead || state.runCleared) return;

        // 인연 이벤트가 대기 중이면 먼저 실행
        if (nextBondEvent()) return;

        // 대기 중인 인연 이벤트가 없으면 일반 이벤트 진행
        nextEvent();

    }, delayMs ?? (wasBondEvent ? 250 : (countGeneral ? 250 : 900)));
}
// 타자기 효과 관련 변수
let eventTypingTimer = null;
let eventTypingSkip = null;

// 텍스트를 한 글자씩 출력
function typeEventText(element, fullText, onComplete) {
    // 이전 출력이 남아 있다면 중단
    if (eventTypingTimer) {
        clearInterval(eventTypingTimer);
        eventTypingTimer = null;
    }

    element.textContent = "";

    let index = 0;

    // 출력 완료 처리
    const complete = () => {
        if (eventTypingTimer) {
            clearInterval(eventTypingTimer);
            eventTypingTimer = null;
        }

        element.textContent = fullText;
        eventTypingSkip = null;

        if (onComplete) onComplete();
    };

    eventTypingSkip = complete;

    // 글자 출력
    eventTypingTimer = setInterval(() => {
        if (index >= fullText.length) {
            complete();
            return;
        }

        element.textContent += fullText[index];
        index++;
    }, 15);

    // 출력 중 텍스트를 클릭하면 즉시 완성
    element.onclick = () => {
        if (eventTypingSkip) {
            eventTypingSkip();
        }
    };
}
// 스페이스바로 타자기 효과 스킵
document.addEventListener("keydown", (event) => {
    if (event.code !== "Space") return;

    // 입력창이나 버튼에 포커스가 있을 때는 무시
    const target = event.target;
    if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        target.isContentEditable
    ) return;

    // 타자기 효과가 진행 중일 때만 스킵
    if (eventTypingSkip) {
        event.preventDefault();
        eventTypingSkip();
    }
});


// 보스 전용 스토리 이벤트 출력

function showBossStory(story, onComplete, isContinuation = false) {
    const f = state.boss;

    if (!f || (f.storyActive && !isContinuation)) return;

    f.storyActive = true;

    const category = document.getElementById("eventCategory");
    const title = document.getElementById("eventTitle");
    const text = document.getElementById("eventText");
    const choices = document.getElementById("choices");

    category.textContent = story.category || "보스 스토리";
    title.textContent = story.title || "이름 없는 장면";
    text.textContent = "";

    choices.innerHTML = "";
    choices.classList.remove("hidden");

    // 선택지가 없는 스토리
    if (!Array.isArray(story.choices) || story.choices.length === 0) {
        typeEventText(text, story.text || "", () => {
            showContinueButton(() => {
                if (story.nextScene) {
                    showBossStory(
                        story.nextScene,
                        onComplete,
                        true
                    );
                    return;
                }

                f.storyActive = false;
                onComplete?.();
            });
        });

        return;
    }

    // 선택지가 있는 스토리
    typeEventText(text, story.text || "", () => {
        story.choices.forEach(choice => {
            addBossButton(
                choice.text,
                choice.description || "",
                () => {
                    if (!state.boss || state.boss !== f) return;

                    choices.innerHTML = "";
                    choices.classList.add("hidden");

                    const effects = choice.effects || {};
                    const changes = applyEffects(effects);
                    const result = effectSummary(effects, changes);

                    text.textContent = "";

                    const resultText = [
                        choice.resultText || "",
                        result
                    ].filter(Boolean).join("\n\n");

                    typeEventText(text, resultText, () => {
                        showContinueButton(() => {
                            if (choice.nextScene) {
                                showBossStory(
                                    choice.nextScene,
                                    onComplete,
                                    true
                                );
                                return;
                            }

                            f.storyActive = false;
                            onComplete?.();
                        });
                    });

                    render();
                }
            );
        });
    });
}



// 텍스트 출력 후 계속 버튼 표시
function showContinueButton(onContinue) {
    const choices = document.getElementById("choices");

    choices.innerHTML = "";
    choices.classList.remove("hidden");

    const button = document.createElement("button");
    button.className = "choice";
    button.textContent = "계속";

    button.onclick = () => {
        button.disabled = true;
        onContinue();
    };

    choices.appendChild(button);
}
function showEvent(
    e,
    countGeneral = true,
    isScene = false,
    finalCountGeneral = countGeneral
) {
    // 최초 이벤트만 이벤트 기록에 저장
    if (!isScene) {
        const eventIdFlag = `event:${e.id}`;
        
        if (!state.eventFlags.includes(eventIdFlag)) {
            state.eventFlags.push(eventIdFlag);
        }
    }

    document.getElementById("bossStatus").classList.add("hidden");
    document.getElementById("eventCategory").textContent = e.category || "사건";
    document.getElementById("eventTitle").textContent = e.title || "이름 없는 사건";
    const eventText = document.getElementById("eventText");

    // 이전 사건의 판정 및 획득 효과 제거
    document.getElementById("eventResultMeta")?.remove();


        const fullText = (e.text || "")
            .replaceAll("{PLAYER_NAME}", state.name);

        eventText.textContent = "";

    const choicesContainer = document.getElementById("choices");
    choicesContainer.innerHTML = "";

    
    if (!Array.isArray(e.choices) || e.choices.length === 0) {
        const effects = { ...(e.effects || {}) };
        const weaponQueue = effects.weaponsAdd
            ? (Array.isArray(effects.weaponsAdd) ? [...effects.weaponsAdd] : [effects.weaponsAdd])
            : [];
        const accessoryQueue = effects.accessoriesAdd
            ? (Array.isArray(effects.accessoriesAdd) ? [...effects.accessoriesAdd] : [effects.accessoriesAdd])
            : [];
        delete effects.weaponsAdd;
        delete effects.accessoriesAdd;

        const weaponLogs = [];
        const finishEventReward = () => {
            const factionChanges = applyEffects(effects);
            factionChanges.push(...weaponLogs);
            const detail = effectSummary(effects, factionChanges);
            const logEntry =
                `[${isScene ? state.turn : (countGeneral ? state.turn : "시작")}] ${e.title || "이름 없는 사건"}\n${e.text || ""}` +
                `${detail ? `\n${detail}` : ""}`;

            state.log.unshift(logEntry);
            document.getElementById("log").textContent = state.log.join("\n\n");

            const meta = document.createElement("div");
            meta.id = "eventResultMeta";
            meta.className = "event-result-meta";

            if (detail) {
                meta.textContent = `획득 효과\n${detail}`;
                eventText.insertAdjacentElement("afterend", meta);
            }

            choicesContainer.innerHTML = "";
            choicesContainer.classList.add("hidden");
            render();

            typeEventText(eventText, fullText, () => {
                showContinueButton(() => {
                    if (e.nextScene) {
                        showEvent(e.nextScene, false, true, finalCountGeneral);
                        return;
                    }
                    finishEvent(finalCountGeneral);
                });
            });
        };

        processWeaponRewards(weaponQueue, weaponLogs, () =>
            processAccessoryRewards(accessoryQueue, weaponLogs, finishEventReward, "사건 보상 장신구"),
            "사건 보상 무기"
        );
        return;
    }


        const visibleChoices = e.choices.filter(choice =>
        checkTraitRequirement(choice.traitRequirement) &&
        checkStatRequirement(choice.statRequirement) &&
        checkStackRequirement(choice.stackRequirement) &&
        checkStatExclusion(choice.statExclusion) &&
        checkFactionRequirement(choice.factionRequirement) &&
        checkBondChoiceRequirement(choice.bondChoiceRequirement)
    );

    // 텍스트 출력이 끝날 때까지 선택지 숨기기
    choicesContainer.classList.add("hidden");

    // 이벤트 안의 모든 선택지가 무작위 장비 후보를 공유하며 중복 배정을 방지합니다.
    const reservedWeaponIds = new Set();
    const reservedAccessoryIds = new Set();

    const choicesWithRewards = visibleChoices.filter(choice => {
        choice._weaponRandomId = null;
        choice._accessoryRandomId = null;

        // 선택지 본문, 판정 결과, 확률 결과에 포함된 무작위 장비 보상을 모두 사전 배정합니다.
        const rewardEffects = [
            choice.effects,
            choice.success?.effects,
            choice.failure?.effects,
            ...(choice.randomOutcomes || []).map(outcome => outcome.effects)
        ].filter(Boolean);

        const assignRandomReward = (effects, effectKey, catalog, ownedIds, reservedIds, resultKey) => {
            const pool = effects[effectKey];
            if (!pool) return null;

            const ids = Array.isArray(pool) ? pool : [pool];
            const candidates = [...new Set(ids)].filter(id =>
                catalog[id] && !ownedIds.includes(id) && !reservedIds.has(id)
            );

            if (!candidates.length) return false;

            effects[resultKey] = candidates[randInt(candidates.length)];
            return true;
        };

        for (const effects of rewardEffects) {
            const weaponResult = assignRandomReward(
                effects, "weaponRandom", weaponCatalog, state.weapons,
                reservedWeaponIds, "_weaponRandomId"
            );
            const accessoryResult = assignRandomReward(
                effects, "accessoryRandom", accessoryCatalog, state.accessories,
                reservedAccessoryIds, "_accessoryRandomId"
            );

            if (weaponResult === false || accessoryResult === false)
                return false;

            if (effects === choice.effects) {
                choice._weaponRandomId = effects._weaponRandomId || null;
                choice._accessoryRandomId = effects._accessoryRandomId || null;
            }
        }

        // 같은 선택지 안의 판정·확률 분기는 서로 배타적이므로 후보를 공유할 수 있습니다.
        // 배정이 끝난 뒤에만 다른 선택지에서 중복 사용하지 않도록 예약합니다.
        rewardEffects.forEach(effects => {
            if (effects._weaponRandomId)
                reservedWeaponIds.add(effects._weaponRandomId);
            if (effects._accessoryRandomId)
                reservedAccessoryIds.add(effects._accessoryRandomId);
        });

        return true;
    });

    choicesWithRewards.forEach(choice => {
        const option = document.createElement("div");
        option.className = "choice-option";
        const button = document.createElement("button");
        button.className = "choice";

        let info = "";

        if (choice.roll) {
            let rollBonus = Number(choice.roll.bonus || 0);
            if (choice.roll.traitBonus) {
                for (const [trait, value] of Object.entries(choice.roll.traitBonus)) {
                    if (hasTrait(trait)) rollBonus += Number(value || 0);
                }
            }

            info = formatRollSuccessChance(
                choice.roll.stat,
                choice.roll.difficulty,
                rollBonus
            );
        } else {
            if (choice.traitRequirement) {
                const requiredTraits = Array.isArray(choice.traitRequirement)
                    ? choice.traitRequirement
                    : [choice.traitRequirement];

                info += `필요 특성: ${requiredTraits.join(", ")}`;
            }

            if (choice.randomOutcomes) {
                if (info) info += "\n";
                info += "결과가 확률적으로 결정됩니다.";
            }

            const preview = choicePreviewText(choice);
            if (preview) {
                if (info) info += "\n";
                info += `예상 효과: ${preview}`;
            }
        }

        button.innerHTML =
            `${escapeHtml(choice.text || "선택")}` +
            `${info ? `<small>${escapeHtml(info)}</small>` : ""}`;

        button.onclick = () => {
          // 2인 보스 조우
            if (choice.duoBoss) {
                const ids = choice.duoBoss;

                if (
                    !Array.isArray(ids) ||
                    ids.length !== 2 ||
                    ids[0] === ids[1] ||
                    !ids.every(id => bosses[id])
                ) {
                    console.error("잘못된 2인 보스 설정:", ids);
                    return;
                }

                completeGeneralEvent();

                state.log.unshift(
                    `[${state.turn}] ${e.title || "사건"} — ${choice.text || "관문 보스 조우"}`
                );

                document.getElementById("log").textContent =
                    state.log.join("\n\n");

                bossEncounter(ids, choice.bossType || "normal");
                return;
            }

            if (choice.hiddenBoss) {
                const hiddenId = choice.hiddenBoss;

                if (!bosses[hiddenId] || state.hiddenBossSeen.includes(hiddenId)) {
                    return;
                }

                state.hiddenBossSeen.push(hiddenId);
                completeGeneralEvent();
                state.log.unshift(
                    `[${state.turn}] ${e.title || "사건"} — ${choice.text || "숨겨진 선택"}`
                );
                document.getElementById("log").textContent = state.log.join("\n\n");
                bossEncounter(hiddenId, "hidden");
                return;
            }

            resolve(
            choice,
            e,
            countGeneral,
            isScene,
            finalCountGeneral
        );
        };

        option.appendChild(button);
        const rewardGroups = getChoiceWeaponRewardGroups(choice);
        if (rewardGroups.length) {
            const detailsButton = document.createElement("button");
            detailsButton.type = "button";
            detailsButton.className = "choice-details-button";
            detailsButton.textContent = rewardGroups.some(group => group.accessories?.length) ? "장신구/무기 상세 정보 확인" : "보상 상세 정보 확인";
            detailsButton.addEventListener("click", event => {
                event.stopPropagation();
                showWeaponRewardDetails(rewardGroups);
            });
            option.appendChild(detailsButton);
        }
        choicesContainer.appendChild(option);
    });

    render();

    // 선택 가능한 선택지가 없으면 사건을 자동으로 종료합니다.
    typeEventText(eventText, fullText, () => {
        if (!choicesWithRewards.length) {
            finishEvent(finalCountGeneral);
            return;
        }
        choicesContainer.classList.remove("hidden");
    });
    }
function chooseWeighted(outcomes) {
    const valid = outcomes.filter(outcome => Number(outcome.weight) > 0);
    const total = valid.reduce(
        (sum, outcome) => sum + Number(outcome.weight),
        0
    );

    if (!valid.length || total <= 0) return null;

    let pick = randInt(total);

    for (const outcome of valid) {
        pick -= Number(outcome.weight);
        if (pick < 0) return outcome;
    }

    return valid[valid.length - 1];
}
function resolve(
    ch,
    e,
    countGeneral = true,
    isScene = false,
    finalCountGeneral = countGeneral
) {
    if (state.dead) return;

    // 선택 직후 기존 선택지 제거
    const choicesContainer = document.getElementById("choices");
    choicesContainer.innerHTML = "";
    choicesContainer.classList.add("hidden");

    let outcome = ch;
    let rollInfo = "";

    if (ch.roll) {
        let bonus = Number(ch.roll.bonus || 0);

        if (ch.roll.traitBonus) {
            for (const [trait, value] of Object.entries(ch.roll.traitBonus)) {
                if (hasTrait(trait)) bonus += Number(value || 0);
            }
        }

        const r = statRoll(ch.roll.stat, ch.roll.difficulty, bonus);
        outcome = r.success ? ch.success : ch.failure;

        rollInfo = `판정: ${statNames[ch.roll.stat] || ch.roll.stat} ${r.statValue}` +
            ` + 주사위 ${r.roll} + 보너스 ${r.bonus} = ${r.total}` +
            ` / 난이도 ${r.difficulty} → ${r.success ? "성공" : "실패"}`;

        if (!outcome) {
            outcome = {
                result: r.success ? "판정 성공" : "판정 실패",
                effects: {}
            };
        }
    } else if (ch.randomOutcomes) {
        outcome = chooseWeighted(ch.randomOutcomes);

        if (!outcome) {
            outcome = {
                result: "확률 결과 데이터가 올바르지 않습니다.",
                effects: {}
            };
        }
    }

    // 이벤트 선택 결과 화면 표시
    function showEventResult(
        data,
        countGeneral = true,
        nextScene = null,
        finalCountGeneral = countGeneral
    ) {
        const category = document.getElementById("eventCategory");
        const title = document.getElementById("eventTitle");
        const text = document.getElementById("eventText");
        const choices = document.getElementById("choices");

        category.textContent = "결과";
        title.textContent = data.title || "사건 결과";

        // 이전 보조 정보 제거
        document.getElementById("eventResultMeta")?.remove();

        // 보조 정보 영역 생성
        const meta = document.createElement("div");
        meta.id = "eventResultMeta";
        meta.className = "event-result-meta";

        text.insertAdjacentElement("afterend", meta);

        // 선택지 숨기기
        choices.innerHTML = "";
        choices.classList.add("hidden");

        // 결과 문장부터 타자기 출력
        typeEventText(
            text,
            data.result || "특별한 변화는 없었다.",
            () => {
                // 타자기 출력이 끝난 뒤 판정 및 획득 효과 표시
                const metaParts = [];

                if (data.rollInfo) {
                    metaParts.push(data.rollInfo);
                }

                if (data.detail) {
                    metaParts.push(`획득 효과\n${data.detail}`);
                }

                if (data.bonusLog) {
                    metaParts.push(data.bonusLog);
                }

                meta.textContent = metaParts.join("\n\n");

                // 모든 출력이 끝난 뒤 다음 장면 또는 이벤트 종료
                showContinueButton(() => {
                    if (nextScene) {
                        showEvent(
                            nextScene,
                            false,
                            true,
                            finalCountGeneral
                        );
                        return;
                    }
                    
                    finishEvent(finalCountGeneral);
                });
            }
        );
    }

    const bonusResult = applyFactionBonuses(e, outcome.effects || {});
    const effects = { ...bonusResult.effects };

    // 이벤트 표시 시 미리 배정한 무작위 장비 보상을 사용합니다.
    const weaponLogs = [];
    let newWeaponId = null;
    let newAccessoryId = null;

    if (effects.weaponRandom) {
        if (
            (effects._weaponRandomId || ch._weaponRandomId) &&
            weaponCatalog[effects._weaponRandomId || ch._weaponRandomId] &&
            !state.weapons.includes(effects._weaponRandomId || ch._weaponRandomId)
        ) {
            newWeaponId = effects._weaponRandomId || ch._weaponRandomId;
        } else {
            weaponLogs.push("무기 획득 실패: 사전 배정된 무기를 획득할 수 없습니다.");
        }
        delete effects.weaponRandom;
    }

    if (effects.accessoryRandom) {
        if (
            (effects._accessoryRandomId || ch._accessoryRandomId) &&
            accessoryCatalog[effects._accessoryRandomId || ch._accessoryRandomId] &&
            !state.accessories.includes(effects._accessoryRandomId || ch._accessoryRandomId)
        ) {
            newAccessoryId = effects._accessoryRandomId || ch._accessoryRandomId;
        } else {
            weaponLogs.push("장신구 획득 실패: 사전 배정된 장신구를 획득할 수 없습니다.");
        }
        delete effects.accessoryRandom;
    }

    // 일반 장비 보상과 무작위 장비 보상을 하나의 목록으로 통합
    const weaponQueue = effects.weaponsAdd
        ? (Array.isArray(effects.weaponsAdd)
            ? [...effects.weaponsAdd]
            : [effects.weaponsAdd])
        : [];
    const accessoryQueue = effects.accessoriesAdd
        ? (Array.isArray(effects.accessoriesAdd)
            ? [...effects.accessoriesAdd]
            : [effects.accessoriesAdd])
        : [];

    if (newWeaponId) weaponQueue.push(newWeaponId);
    if (newAccessoryId) accessoryQueue.push(newAccessoryId);

    // 장비 보상은 별도 처리기에서 교체 여부를 확인
    delete effects.weaponsAdd;
    delete effects.accessoriesAdd;

    // 나머지 효과와 결과 기록
    const finishResolution = () => {
        const factionChanges = applyEffects(effects);

        factionChanges.push(...weaponLogs);


        const detail = effectSummary(effects, factionChanges);

        state.log.unshift(
            `[${state.turn}] ${e.title || "사건"} — ${ch.text || "선택"}\n` +
            `${rollInfo ? rollInfo + "\n" : ""}` +
            `${outcome.result || ""}` +
            `${detail ? `\n${detail}` : ""}` +
            `${bonusResult.bonusLog ? `\n${bonusResult.bonusLog}` : ""}`
        );

        document.getElementById("log").textContent = state.log.join("\n\n");

        render();

        showEventResult({
        title: e.title,
        result: outcome.result,
        rollInfo,
        detail,
        bonusLog: bonusResult.bonusLog
    }, countGeneral, outcome.nextScene || ch.nextScene, finalCountGeneral);
    };

    // 무기 보상은 공통 처리기로 순서대로 지급
    processWeaponRewards(weaponQueue, weaponLogs, () =>
        processAccessoryRewards(accessoryQueue, weaponLogs, finishResolution, "새 장신구"),
        "새 무기"
    );
}
function bossEncounter(
    id,
    type = "normal",
    duoIntro = "",
    duoBgm = ""
) {
    const ids = Array.isArray(id) ? id : [id];
    const isDuo = Array.isArray(id);

    if (
        (isDuo && ids.length !== 2) ||
        !ids.every(bossId => bosses[bossId])
    ) {
        console.error("잘못된 보스 조우 설정:", id);
        nextEvent();
        return;
    }

    const bossList = ids.map(bossId => bosses[bossId]);
    const bossName = bossList.map(b => b.name).join(" & ");

    document.getElementById("bossStatus").classList.add("hidden");

    const category = document.getElementById("eventCategory");
    const title = document.getElementById("eventTitle");
    const text = document.getElementById("eventText");
    document.getElementById("eventResultMeta")?.remove();

    const choices = document.getElementById("choices");

    category.textContent =
        type === "gate" ? "관문 보스 조우" :
        type === "hidden" ? "히든 보스 조우" :
        isDuo ? "2인 보스 조우" :
        "일반 보스 조우";

    title.textContent = bossName;
    text.textContent = "";

    choices.innerHTML = "";
    choices.classList.add("hidden");

    const intro = isDuo
        ? duoIntro || "두 보스가 앞을 가로막았다."
        : bossList[0].intro || "보스가 앞을 가로막았다.";

    const hpInfo = bossList
        .map(b => `${b.name} HP ${b.maxHp}`)
        .join(" / ");

    typeEventText(text, intro, () => {
        addBossButton(
            "싸운다",
            `보스전 시작 · ${hpInfo}`,
            () => {
                if (isDuo) {
                    startDuoBoss(ids, type, duoBgm);
                } else {
                    startBoss(ids[0], type);
                }
            }
        );

        // 일반 보스만 이탈 가능
        if (type === "normal") {
            addBossButton(
                "이탈한다",
                "전투를 피합니다. 이번 단계의 일반 보스 조우 기회는 소모됩니다.",
                () => {
                    state.log.unshift(
                        `[${state.turn}] ${bossName} 조우 — 이탈`
                    );

                    document.getElementById("log").textContent =
                        state.log.join("\n\n");

                    nextEvent();
                }
            );
        }

        choices.classList.remove("hidden");
    });
}
function addBossButton(text, info, fn) {
    const button = document.createElement("button");
    button.className = "choice";
    button.innerHTML = `${escapeHtml(text)}<small>${escapeHtml(info || "")}</small>`;
    button.onclick = fn;
    document.getElementById("choices").appendChild(button);
}
async function startBoss(id, type = "normal") {
    const b = bosses[id];

    let raidData = null;

    // 사피지바는 서버의 공용 체력을 불러온다.
    if (id === "safijiiva") {
        try {
            const response = await fetch(
                "/api/raid/state?boss_id=safijiiva"
            );

            if (!response.ok) {
                throw new Error("레이드 정보를 불러오지 못했습니다.");
            }

            raidData = await response.json();



        } catch (error) {
            console.error("레이드 조회 오류:", error);
            alert("레이드 정보를 불러오지 못했습니다. 다시 시도해 주세요.");
            return;
        }
    }

    playBossBgm(b.bgm);

        // 다음 보스전 준비 효과를 이번 전투에 적용
    const preparation = { ...state.bossPreparation };

    // 사용한 준비 효과 초기화
    state.bossPreparation = {
        bossAttackBonus: 0,
        bossDefenseBonus: 0,
        bossDamageBonus: 0,
        bossDamageReduction: 0
    };

    state.boss = {
        id,
        hp: raidData ? raidData.boss.current_hp : b.maxHp,
        maxHp: raidData ? raidData.boss.max_hp : b.maxHp,
        isRaid: !!raidData,
        encounterNumber: raidData?.boss.encounter_number ?? null,

        preparation,
        phase: -1,
        turn: 0,
        pattern: null,
        weak: false,
        type,
        hidden: type === "hidden",
        contractDifficultyBonus: 0,

        // 페이즈 효과
        phaseDifficultyBonus: 0,
        deathDomainDamageRate: Number(b.deathDomain?.damageRate || 0),

        progressDifficultyBonus: id === "woltaxerg"
            ? Math.max(
                0,
                state.progress - Number(b.progressDifficultyStart ?? 2)
            ) * Number(b.progressDifficultyBonus || 0)
            : 0,
        

        // 덫사냥꾼 덫 상태
        trapActive: false,
        trapNextTurn: id === "trapper" ? 3 : null,
        
        // 패턴별 재사용 가능 턴
        patternReadyAt: {},
        

        // 강화 기믹 상태
        rageActive: false,
        rageGauge: 0,
        rageCooldown: 0,
        ragePending: false,
        rageOpeningPending: false,

        // 보스 스토리 이벤트 상태
        storyActive: false,
        storyEventsSeen: []
    };

    
    state.log.unshift(`${b.name} 전투 시작`);

    // 레이드 기여도 기록 출력
    if (raidData?.contributions?.length) {
        const contributionTotals = new Map();

        for (const entry of raidData.contributions) {
            const name = entry.character_name;
            const damage = Number(entry.damage || 0);

            contributionTotals.set(
                name,
                (contributionTotals.get(name) || 0) + damage
            );
        }

        const contributionLogs = [...contributionTotals.entries()]
            .sort((a, b) => b[1] - a[1])
            .map(([name, damage]) =>
                `${name}이(가) ${b.name}에게 ${damage.toLocaleString("ko-KR")}의 피해를 입혔다.`
            );

        state.log.splice(1, 0, ...contributionLogs);
    }

    const prep = preparation;
    const prepLogs = [];


    if (prep.bossAttackBonus)
        prepLogs.push(`공격 판정 +${prep.bossAttackBonus}`);

    if (prep.bossDefenseBonus)
        prepLogs.push(`방어·회피 판정 +${prep.bossDefenseBonus}`);

    if (prep.bossDamageBonus)
        prepLogs.push(`보스 공격 피해 +${prep.bossDamageBonus}`);

    if (prep.bossDamageReduction)
        prepLogs.push(`받는 피해 -${prep.bossDamageReduction}`);

    if (prepLogs.length > 0) {
        state.log.unshift(
            `사전 준비 효과 적용: ${prepLogs.join(" / ")}`
        );
    }
        document.getElementById("log").textContent = state.log.join("\n\n");

    if (state.boss.isRaid) {
        startRaidSync();
    }

    // 보스 조우 스토리 이벤트
    const encounterStory = b.storyEvents?.find(
        story => story.trigger === "start"
    );

    if (encounterStory) {
        state.boss.storyEventsSeen.push(encounterStory.id);

        showBossStory(encounterStory, () => {
            bossTurn();
        });
    } else {
        bossTurn();
    }
}
// 2인 보스전의 현재 보스 데이터를 멤버에 저장
function saveDuoBossMember() {
    const f = state.boss;

    if (!f?.duo)
        return;

    const member = f.members[f.activeIndex];

    if (!member)
        return;

    member.id = f.id;
    member.hp = f.hp;
    member.maxHp = f.maxHp;
    member.preparation = f.preparation;
    member.phase = f.phase;
    member.turn = f.turn;
    member.pattern = f.pattern;
    member.weak = f.weak;
    member.type = f.type;
    member.hidden = f.hidden;
    member.patternReadyAt = f.patternReadyAt;
}

// 2인 보스전에서 다음 행동 보스의 데이터를 불러옴
function loadDuoBossMember(index) {
    const f = state.boss;
    const member = f.members[index];

    f.activeIndex = index;

    f.id = member.id;
    f.hp = member.hp;
    f.maxHp = member.maxHp;
    f.preparation = member.preparation;
    f.phase = member.phase;
    f.turn = member.turn;
    f.pattern = member.pattern;
    f.weak = member.weak;
    f.type = member.type;
    f.hidden = member.hidden;
    f.patternReadyAt = member.patternReadyAt;
}

// 2인 보스전 시작
function startDuoBoss(ids, type = "normal", duoBgm = "") {
    if (
        !Array.isArray(ids) ||
        ids.length !== 2 ||
        ids[0] === ids[1] ||
        !ids.every(id => bosses[id])
    ) {
        console.error("잘못된 2인 보스 설정:", ids);
        return;
    }

    const bossList = ids.map(id => bosses[id]);
    const bossName = bossList.map(b => b.name).join(" & ");

    const preparation = { ...state.bossPreparation };

    // 준비 효과 초기화
    state.bossPreparation = {
        bossAttackBonus: 0,
        bossDefenseBonus: 0,
        bossDamageBonus: 0,
        bossDamageReduction: 0
    };

    // 각 보스의 전투 데이터 개별 생성
    const members = ids.map(id => {
        const b = bosses[id];

        return {
            id,
            hp: b.maxHp,
            maxHp: b.maxHp,
            preparation: { ...preparation },
            phase: -1,
            turn: 0,
            pattern: null,
            weak: false,
            type,
            hidden: type === "hidden",
            patternReadyAt: {}
        };
    });

    // 전체 전투 상태
    state.boss = {
        duo: true,
        members,
        activeIndex: -1,
        nextIndex: 0,
        ...members[0]
    };

    // 듀오 전용 BGM 우선 재생
    const bgm = duoBgm || bossList.find(b => b.bgm)?.bgm;
    playBossBgm(bgm);

    state.log.unshift(`${bossName} 2인 보스전 시작`);

    const prepLogs = [];

    if (preparation.bossAttackBonus)
        prepLogs.push(`공격 판정 +${preparation.bossAttackBonus}`);

    if (preparation.bossDefenseBonus)
        prepLogs.push(`방어·회피 판정 +${preparation.bossDefenseBonus}`);

    if (preparation.bossDamageBonus)
        prepLogs.push(`보스 공격 피해 +${preparation.bossDamageBonus}`);

    if (preparation.bossDamageReduction)
        prepLogs.push(`받는 피해 -${preparation.bossDamageReduction}`);

    if (prepLogs.length > 0) {
        state.log.unshift(
            `사전 준비 효과 적용: ${prepLogs.join(" / ")}`
        );
    }

    document.getElementById("log").textContent =
        state.log.join("\n\n");

    bossTurn();
}
function bossPhase() {
    const boss = bosses[state.boss.id];
    const hpPercent = state.boss.hp / state.boss.maxHp * 100;
    let phaseIndex = 0;

    for (let i = 0; i < boss.phases.length; i++) {
        if (hpPercent <= boss.phases[i].hpThreshold) {
            phaseIndex = i;
        }
    }

    return Math.min(phaseIndex, boss.phases.length - 1);
}
function chooseBossPattern(patternList, readyAt = {}, currentTurn = 0) {
    const candidates = (Array.isArray(patternList) ? patternList : [])
        .map(item => {
            const id = typeof item === "string" ? item : item?.id;
            const weight = typeof item === "string"
                ? 1
                : Number(item?.weight ?? 1);

            return { id, weight };
        })
        .filter(item =>
            bossPatterns[item.id] &&
            Number.isFinite(item.weight) &&
            item.weight > 0 &&
            currentTurn >= (readyAt[item.id] || 0)
        );

    const total = candidates.reduce((sum, item) => sum + item.weight, 0);

    if (!candidates.length || total <= 0)
        return null;

    let pick = rng() * total;

    for (const item of candidates) {
        pick -= item.weight;

        if (pick < 0)
            return item.id;
    }

    return candidates[candidates.length - 1].id;
}

function bossTurn() {
    const f = state.boss;

    if (!f)
        return;

    // 2인 보스전이면 다음 생존 보스를 선택
    if (f.duo) {
        let selectedIndex = -1;

        for (let offset = 0; offset < f.members.length; offset++) {
            const index =
                (f.nextIndex + offset) % f.members.length;

            if (f.members[index].hp > 0) {
                selectedIndex = index;
                break;
            }
        }

        // 살아 있는 보스가 더 이상 없으면 승리
        if (selectedIndex === -1) {
            bossWin();
            return;
        }

        loadDuoBossMember(selectedIndex);
    }

    const b = bosses[f.id];

    f.turn++;

        const phase = bossPhase();
        
        // 덫사냥꾼 덫 설치
    if (
        f.id === "trapper" &&
        !f.trapActive &&
        f.turn >= f.trapNextTurn
    ) {
        f.trapActive = true;
    
        state.log.unshift(
            "덫사냥꾼이 전장에 덫을 설치했다."
        );
    
        document.getElementById("log").textContent =
            state.log.join("\n\n");
    }

    if (phase !== f.phase) {
        f.phase = phase;

        // 현재 페이즈 효과 불러오기
        const phaseEffect = b.phaseEffects?.[phase] || {};

        // 페이즈 효과 적용
        f.phaseDifficultyBonus =
            Number(phaseEffect.difficultyBonus || 0);

        // 죽음의 권역 피해율
        f.deathDomainDamageRate =
            Number(
                phaseEffect.deathDomainDamageRate ??
                b.deathDomain?.damageRate ??
                0
            );

        state.log.unshift(
            `${b.name} 페이즈 ${phase + 1}단계`
        );

        if (f.phaseDifficultyBonus > 0) {
            state.log.unshift(
                `모든 판정 난이도 +${f.phaseDifficultyBonus}`
            );
        }

        if (f.deathDomainDamageRate > 0) {
            state.log.unshift(
                `죽음의 권역 · 현재 HP의 ${f.deathDomainDamageRate * 100}% 피해`
            );
        }

        document.getElementById("log").textContent =
            state.log.join("\n\n");
    }

    const patterns = b.phases?.[f.phase]?.patterns;

    
    const rage = b.rageMechanic;
    let patternId;

    // 강화 해제 후 빈틈이 발생해야 하는 경우
    if (f.rageOpeningPending) {
        patternId = rage.openingPattern;
        f.rageOpeningPending = false;
    }

    const contractPattern = b.contractPattern;
    const contractEvery = Math.max(
        1,
        Math.floor(Number(contractPattern?.every) || 3)
    );

        // 강화 해제 빈틈이 아니라면 일반 패턴 선택
    if (!patternId) {

        let availablePatterns = patterns || [];

        if (rage) {
            // 강화 발동 패턴은 강화 중이거나 쿨타임 중이면 제외
            if (
                f.rageActive ||
                f.turn < f.rageCooldown
            ) {
                availablePatterns = availablePatterns.filter(item =>
                    (typeof item === "string" ? item : item.id)
                    !== rage.triggerPattern
                );
            }

            // 강화 상태가 아니면 강화 전용 패턴 제외
            if (!f.rageActive) {
                availablePatterns = availablePatterns.filter(item =>
                    !rage.heavyPatterns?.some(p =>
                        p.id === (typeof item === "string" ? item : item.id)
                    )
                );
            } else {
                // 강화 상태에서는 강화 전용 패턴 추가
                availablePatterns = [
                    ...availablePatterns,
                    ...(rage.heavyPatterns || [])
                ];
            }
        }

        // 계약 패턴 주기
        if (
            contractPattern?.id &&
            f.turn % contractEvery === 0 &&
            bossPatterns[contractPattern.id]
        ) {
            patternId = contractPattern.id;
        } else {
            patternId = chooseBossPattern(
                availablePatterns,
                f.patternReadyAt,
                f.turn
            );
        }
    }


    if (!patternId) {
        patternId = "claw";

        state.log.unshift(
            `${b.name}: 사용 가능한 패턴이 없어 기본 패턴을 사용합니다.`
        );
    }

    f.pattern = {
        ...(bossPatterns[patternId] || bossPatterns.claw),
        ...(b.patternOverrides?.[patternId] || {})
    };
    
        // 강화 상태의 패턴 강화
    if (f.rageActive && rage) {
        f.pattern.damage =
            Number(f.pattern.damage || 0) +
            Number(rage.damageBonus || 0);

        f.pattern.defendDifficultyBonus =
            Number(f.pattern.defendDifficultyBonus || 0) +
            Number(rage.difficultyBonus || 0);

        f.pattern.dodgeDifficultyBonus =
            Number(f.pattern.dodgeDifficultyBonus || 0) +
            Number(rage.difficultyBonus || 0);

        f.pattern.specialDifficultyBonus =
            Number(f.pattern.specialDifficultyBonus || 0) +
            Number(rage.difficultyBonus || 0);
    }

    // 강화 발동 패턴은 현재 행동이 끝난 뒤 강화 상태에 진입
    if (
        rage &&
        patternId === rage.triggerPattern &&
        !f.rageActive
    ) {
        f.ragePending = true;
    }

    f.pattern.name = f.pattern.name || patternId;

    f.pattern.description =
        f.pattern.description || "보스가 공격을 준비하고 있다.";

    f.pattern.damage = Number.isFinite(Number(f.pattern.damage))
        ? Number(f.pattern.damage)
        : 0;

    // 패턴 쿨다운 등록
    const cooldown = Math.max(
        0,
        Math.floor(Number(f.pattern.cooldown) || 0)
    );

    if (cooldown > 0) {
        f.patternReadyAt[patternId] =
            f.turn + cooldown + 1;
    }

    f.weak = !!f.pattern.expose;

    // 현재 행동 보스 데이터 저장
    saveDuoBossMember();

    renderBoss();
}
function renderBoss() {
    const f = state.boss;

    if (!f)
        return;

    const b = bosses[f.id];
    const status = document.getElementById("bossStatus");
    const choices = document.getElementById("choices");

    status.classList.remove("hidden");

    // 단일 보스전 표시
    if (!f.duo) {
        const hpPercent = Math.max(
            0,
            Math.min(100, f.hp / f.maxHp * 100)
        );

        status.innerHTML = `
            <div class="bossbox">
                <h3>${escapeHtml(b.name)}</h3>

                <p>
                    HP: ${f.hp} / ${f.maxHp}
                </p>
                
                ${b.rageMechanic && f.rageActive ? `
                    <p class="danger">
                        충전도 ${f.rageGauge} / ${b.rageMechanic.gauge}
                    </p>
                    <div class="bar rage-bar">
                        <div style="width:${Math.max(0, f.rageGauge / b.rageMechanic.gauge * 100)}%"></div>
                    </div>
                ` : ""}                
                
                ${f.id === "trapper" && f.trapActive ? `
                <p class="danger">
                    덫 설치됨 · 행동할 때마다 피해 2
                </p>
            ` : ""}

                ${f.deathDomainDamageRate > 0 ? `
                <p class="danger">
                    죽음의 권역 · 턴 종료 시 현재 HP의 ${Number(f.deathDomainDamageRate || 0) * 100}% 피해
                </p>
            ` : ""}

                <div class="bar">
                    <div style="width:${hpPercent}%"></div>
                </div>

                <p>
                    ${escapeHtml(f.pattern.name)}
                </p>

                <p>
                    ${escapeHtml(f.pattern.description)}
                </p>

                ${!f.pattern.opening && (Number(f.pattern.damage || 0) + Number(f.pattern.damageBonus || 0)) > 0 ? `
                    <p class="danger">공격 피해: ${Number(f.pattern.damage || 0) + Number(f.pattern.damageBonus || 0)}</p>
                ` : ""}

                ${f.weak
                    ? '<p class="gold">보스의 약점이 노출되었다.</p>'
                    : ""}
            </div>
        `;
    }

    // 2인 보스전 표시
    else {
        const bossCards = f.members.map((member, index) => {
            const memberBoss = bosses[member.id];

            const hpPercent = Math.max(
                0,
                Math.min(100, member.hp / member.maxHp * 100)
            );

            const isActive = index === f.activeIndex;
            const isDefeated = member.hp <= 0;

            const statusText = isDefeated
                ? "격파"
                : isActive
                    ? "행동 예고 중"
                    : "대기 중";

            return `
                <div class="bossbox">
                    <h3>
                        ${escapeHtml(memberBoss.name)}
                        <span class="muted" style="font-size:0.8em;">
                            · ${statusText}
                        </span>
                    </h3>

                    <p>
                        HP: ${member.hp} / ${member.maxHp}
                    </p>

                    <div class="bar">
                        <div style="width:${hpPercent}%"></div>
                    </div>
                </div>
            `;
        }).join("");

        const activeHpPercent = Math.max(
            0,
            Math.min(100, f.hp / f.maxHp * 100)
        );

        status.innerHTML = `
            <div class="boss-duo-list">
                ${bossCards}
            </div>

            <div class="bossbox">
                <h3>${escapeHtml(b.name)}의 행동 예고</h3>

                <p>
                    ${escapeHtml(f.pattern.name)}
                </p>

                <p>
                    ${escapeHtml(f.pattern.description)}
                </p>

                ${!f.pattern.opening && (Number(f.pattern.damage || 0) + Number(f.pattern.damageBonus || 0)) > 0 ? `
                    <p class="danger">공격 피해: ${Number(f.pattern.damage || 0) + Number(f.pattern.damageBonus || 0)}</p>
                ` : ""}

                ${f.weak
                    ? '<p class="gold">보스의 약점이 노출되었다.</p>'
                    : ""}
            </div>
        `;
    }

    // 스토리 이벤트 진행 중에는 전투 행동 버튼을 표시하지 않음
    if (f.storyActive) {
        return;
    }

    // 선택지 초기화
    choices.innerHTML = "";
    choices.classList.remove("hidden");
    
    // 계약 전용 패턴
    if (f.pattern.specialOnly) {
        (f.pattern.contractChoices || []).forEach((option, index) => {
            addBossButton(
                option.text,
                option.description || "계약을 선택합니다.",
                () => bossAction("contract", index)
            );
        });

        return;
    }

    // 공격 대상 선택
    if (f.duo) {
        f.members.forEach((member, index) => {
            if (member.hp <= 0) return;

            const targetBoss = bosses[member.id];

            addBossButton(
                `${targetBoss.name}을(를) 공격한다`,
                `현재 행동을 예고한 보스의 공격은 그대로 적용된다. · ${formatRollSuccessChance(
                    "combat",
                    (targetBoss.attackDifficulty ?? 10) +
                        Number(f.contractDifficultyBonus || 0) +
                        Number(f.phaseDifficultyBonus || 0),
                    getSharedEffect("combatBonus") +
                        getSharedEffect("attackCheckBonus") +
                        Number(f.preparation?.bossAttackBonus || 0)
                )}`,
                () => bossAction("attack", null, index)
            );
        });
    } else {
        addBossButton(
            "공격한다",
            `무기로 보스를 공격한다. · ${formatRollSuccessChance(
                "combat",
                (b.attackDifficulty ?? 10) +
                    Number(f.contractDifficultyBonus || 0) +
                    Number(f.phaseDifficultyBonus || 0),
                getSharedEffect("combatBonus") +
                    getSharedEffect("attackCheckBonus") +
                    Number(f.preparation?.bossAttackBonus || 0)
            )}`,
            () => bossAction("attack")
        );
    }
    
    // 덫 제거
    if (f.id === "trapper" && f.trapActive) {
        addBossButton(
            "덫을 해체한다",
            `실패 시 피해 6을 입고 덫이 제거됨. · ${formatRollSuccessChance(
                "combat",
                24 + Number(f.phaseDifficultyBonus || 0)
            )}`,
            () => bossAction("removeTrap")
        );
    }

    // 방어와 회피
    addBossButton(
        "방어한다",
        `현재 보스의 공격 피해를 줄인다. · 성공 확률 ${getBossActionRollChance("defend")}%`,
        () => bossAction("defend")
    );

    addBossButton(
        "회피한다",
        `현재 보스의 공격을 피한다. · 성공 확률 ${getBossActionRollChance("dodge")}%`,
        () => bossAction("dodge")
    );

    // 약점 공격
    if (f.weak) {
        addBossButton(
            "약점을 공격한다",
            "현재 보스의 노출된 약점을 공격한다.",
            () => bossAction("weak")
        );
    }

    // 기존 특수 대응
    if (Array.isArray(f.pattern.special)) {
        f.pattern.special.forEach((option, index) => {
            addBossButton(
                option.text,
                `현재 보스의 패턴에 특수 대응한다. · 성공 확률 ${getBossActionRollChance("special", index)}%`,
                () => bossAction("special", index)
            );
        });
    }

}
function playHitEffect(elementId, className) {
    const element = document.getElementById(elementId);
    if (!element) return;

    element.classList.remove(className);

    // 기존 애니메이션을 초기화하고 다시 실행
    void element.offsetWidth;

    element.classList.add(className);

    element.addEventListener("animationend", () => {
        element.classList.remove(className);
    }, { once: true });
}

function render() {
    if (!state)
        return;

    document.getElementById("turnDisplay").textContent =
        state.turn;

    document.getElementById("progressDisplay").textContent =
        state.progress;

    // 기존 보스 출현 카운트
    document.getElementById("bossCountDisplay").textContent =
        state.progress === 1
            ? `${Math.max(0, state.gateBossTarget - state.stageEventCount)}개 (관문)`
            : !state.normalBossTriggered
                ? `${Math.max(0, state.normalBossTarget - state.stageEventCount)}개 (일반)`
                : !state.gateBossTriggered
                    ? `${Math.max(0, state.gateBossTarget - state.stageEventCount)}개 (관문)`
                    : "이번 단계 보스 완료";

    // 보스 예고
    document.getElementById("bossPreviewDisplay").textContent =
        getBossPreviewText();

    const s = document.getElementById("stats");

    s.innerHTML =
        `<div class="stat"><span>HP</span><b>${state.hp}/${state.maxhp}</b></div>` +
        statsKeys.map(k =>
            `<div class="stat"><span>${statNames[k]}</span><b>${state.stats[k]}</b></div>`
        ).join("");

    document.getElementById("traitsDisplay").textContent =
        "특성: " +
        (state.traits.length ? state.traits.join(", ") : "없음");

    const factionList = Object.keys(state.factions || {}).map(id => {
        const faction = factions[id];

        if (!faction)
            return null;

        const rank = faction.ranks.find(
            r => r.id === state.factions[id].rank
        );

        return rank
            ? `${faction.name} (${rank.name})`
            : faction.name;
    }).filter(Boolean);

    document.getElementById("factionsDisplay").textContent =
        "소속: " +
        (factionList.length ? factionList.join(", ") : "없음");

    renderWeaponPanel();
    renderAccessoryPanel();
    renderSkillPanel();
}
async function bossAction(kind, index, targetIndex = null) {
    const f = state.boss;
    const b = bosses[f.id];
    const p = f.pattern || bossPatterns.claw;
        // 계약 패턴에서는 계약 선택만 허용
    if (p.specialOnly && kind !== "contract") {
        return;
    }

    const incomingDamage = Number.isFinite(Number(p.damage))
        ? Math.max(0, Number(p.damage) + Number(p.damageBonus || 0))
        : 0;

    let bossDamage = 0;
    let playerDamage = 0;
    let msg = "";
    let trapDamage = 0;
    let deathDomainDamage = 0;

    // 실제 공격 대상
    let targetMember = null;
    let targetBoss = b;

    if (kind === "attack") {
        if (f.duo) {
            targetMember = f.members[targetIndex];

            if (!targetMember || targetMember.hp <= 0)
                return;

            targetBoss = bosses[targetMember.id];
        } else {
            targetMember = f;
        }
    }
    
    // 덫 제거
    if (kind === "removeTrap") {
        if (!f.trapActive) return;
    
        const r = statRoll(
            "combat",
            24 + Number(f.phaseDifficultyBonus || 0)
        );
    
        f.trapActive = false;
        f.trapNextTurn = f.turn + 6;
    
        trapDamage = r.success ? 0 : 6;
    
        playerDamage = p.opening ? 0 : incomingDamage;
    
        msg =
            `덫 해체 판정 ${r.total}/${r.difficulty} ` +
            `${r.success ? "성공" : "실패"}` +
            `\n덫 해체 성공` +
            (r.success
                ? ""
                : "\n해체 중 부상 · 피해 6") +
            "\n덫사냥꾼은 다시 덫을 준비하기 시작한다.";
    }

    // 공격
    if (kind === "attack") {
        const r = statRoll(
            "combat",
            (targetBoss.attackDifficulty ?? 10) +
            Number(f.contractDifficultyBonus || 0) +
            Number(f.phaseDifficultyBonus || 0),
            getSharedEffect("combatBonus") +
            getSharedEffect("attackCheckBonus") +
            Number(f.preparation?.bossAttackBonus || 0)
        );

        const weapon = getEquippedWeapon();
        const mastery = getMasteryLevel(weapon.type);

        const baseDamage =
            Number(targetBoss.attackDamage ?? 12) +
            Number(weapon.attack || 0) +
            Number(mastery.bonus || 0) +
            getSharedEffect("attackDamageBonus");

        // 공격 대상 보스의 무기 상성
        const affinity = Number(
            targetBoss.weaponAffinity?.[weapon.type] ?? 1
        );

        const critical = r.success && r.roll === 10;

        const modifiedDamage = critical
            ? Math.round(baseDamage * 1.5)
            : baseDamage;

        bossDamage = r.success
            ? Math.round(modifiedDamage * affinity)
            : 0;

        msg =
            `${f.duo ? `${targetBoss.name} 공격 ` : ""}` +
            `판정 ${r.total}/${r.difficulty} ` +
            `${r.success ? "성공" : "실패"}`;

        if (affinity > 1) {
            msg += `\n무기 약점 적중! 피해 배율 x${affinity}`;
        } else if (affinity < 1) {
            msg += `\n무기 내성! 피해 배율 x${affinity}`;
        }

        if (critical)
            msg += "\n치명타!";

        const masteryGain = {
            1: {success: 1, failure: 0},
            2: {success: 2, failure: 1},
            3: {success: 3, failure: 1},
            4: {success: 4, failure: 2}
        }[state.progress] || {success: 4, failure: 2};
        addWeaponMastery(
            weapon.type,
            r.success ? masteryGain.success : masteryGain.failure
        );

        msg +=
            `\n사용 무기: ${weapon.name}` +
            ` · 숙련도 ${getWeaponMastery(weapon.type)}`;

        // 현재 행동을 예고한 보스의 공격
        if (!p.opening)
            playerDamage = incomingDamage;
    }

    // 방어
    else if (kind === "defend") {
        const r = statRoll(
            "combat",
            (p.defendDifficulty ?? b.defendDifficulty ?? 8) +
            Number(p.defendDifficultyBonus || 0) +
            Number(f.contractDifficultyBonus || 0) +
            Number(f.progressDifficultyBonus || 0) +
            Number(f.phaseDifficultyBonus || 0),
            getSharedEffect("combatBonus") +
            getSharedEffect("defendCheckBonus") +
            Number(f.preparation?.bossDefenseBonus || 0)
        );

        const reductionRate = r.success ? 0.7 : 0.4;
        const defendReductionRate = getSharedEffect("defendReductionRate");
        const damageReductionRate = getSharedEffect("damageReductionRate");
        const finalReductionRate = Math.min(
            0.85,
            Math.max(0, reductionRate + defendReductionRate + damageReductionRate)
        );

        playerDamage = p.opening
            ? 0
            : Math.max(
                0,
                Math.max(
                    incomingDamage > 0 ? 1 : 0,
                    Math.round(incomingDamage * (1 - finalReductionRate))
                )
            );

        msg =
            `방어 판정 ${r.total}/${r.difficulty} ` +
            `${r.success ? "성공" : "실패"}`;
    }

    // 회피
    else if (kind === "dodge") {
        const r = statRoll(
            "combat",
            (p.dodgeDifficulty ?? b.dodgeDifficulty ?? 12) +
            Number(p.dodgeDifficultyBonus || 0) +
            Number(f.contractDifficultyBonus || 0) +
            Number(f.progressDifficultyBonus || 0) +
            Number(f.phaseDifficultyBonus || 0),
            getSharedEffect("combatBonus") +
            getSharedEffect("dodgeBonus") +
            Number(f.preparation?.bossDefenseBonus || 0),
            { minChance: 10, maxChance: 90 }
        );

        playerDamage =
            p.opening || r.success
                ? 0
                : incomingDamage;

        msg =
            `회피 판정 주사위 ${r.roll} · 성공 확률 ${r.successChance}% · ` +
            `${r.success ? "성공" : "실패"}`;
    }

    // 약점 공격
    else if (kind === "weak") {
        if (!f.weak)
            return;

        const multiplier = getFactionEffect("bossWeakDamage", 1);

        const baseDamage =
            Number(b.weakAttackDamage ?? 30) +
            getSharedEffect("weakAttackBonus");

        bossDamage = Math.round(baseDamage * multiplier);

        playerDamage = p.opening
            ? 0
            : incomingDamage;

        msg = `약점 공격 성공 (피해 배율 x${multiplier})`;

        f.weak = false;
    }

    // 특수 대응
    else if (kind === "special") {
        const o = p.special && p.special[index];

        if (!o)
            return;

        const r = statRoll(
            "combat",
            Number(o.difficulty ?? 10) +
            Number(p.specialDifficultyBonus || 0) +
            Number(f.contractDifficultyBonus || 0) +
            Number(f.progressDifficultyBonus || 0) +
            Number(f.phaseDifficultyBonus || 0),
            getSharedEffect("combatBonus") +
            Number(f.preparation?.bossDefenseBonus || 0)
        );

        const resultText = r.success
            ? (o.success || "대응 성공")
            : (o.fail || "대응 실패");

        msg =
            `${o.text || "특수 대응"}: ` +
            `${r.total}/${r.difficulty} ` +
            `${r.success ? "성공" : "실패"} · ${resultText}`;

        playerDamage = p.opening
            ? 0
            : Number(
                r.success
                    ? (o.successDamage ?? 0)
                    : (o.failDamage ?? incomingDamage)
            );

        if (r.success) {
            bossDamage = Number(o.bonusDamage ?? 0);

            if (o.cancel)
                playerDamage = 0;
        }
    }
    
    
    // 악마의 계약 선택
    else if (kind === "contract") {
        const option = p.contractChoices?.[index];

        if (!option) return;

        const resultLines = [option.result || option.text];

        // 보스 체력 회복
        if (Number(option.heal) > 0) {
            const beforeHp = f.hp;

            f.hp = Math.min(
                f.maxHp,
                f.hp + Number(option.heal)
            );

            const recovered = f.hp - beforeHp;

            resultLines.push(`보스 체력 회복 +${recovered}`);
        }

        // 판정 없는 플레이어 피해
        if (Number(option.damage) > 0) {
            playerDamage = Number(option.damage);
            resultLines.push(`플레이어 피해 ${playerDamage}`);
        }

        // 모든 판정 난이도 누적 증가
        if (Number(option.difficultyBonus) > 0) {
            f.contractDifficultyBonus =
                Number(f.contractDifficultyBonus || 0) +
                Number(option.difficultyBonus);

            resultLines.push(
                `모든 판정 난이도 +${f.contractDifficultyBonus}`
            );
        }

        msg = resultLines.join("\n");
    }


    // 빈틈이 있는 패턴은 피해를 주지 않음
    if (p.opening)
        playerDamage = 0;
        
    // 덫이 설치된 동안 행동할 때마다 피해
    if (
        f.id === "trapper" &&
        f.trapActive &&
        kind !== "removeTrap"
    ) {
        trapDamage = 2;
    }

    // 보스에게 주는 피해 증가
    if (bossDamage > 0) {
        bossDamage += Number(
            f.preparation?.bossDamageBonus || 0
        );
    }

    // 보스에게 받는 피해 감소
    if (playerDamage > 0) {
        playerDamage = Math.max(
            0,
            playerDamage -
            Number(f.preparation?.bossDamageReduction || 0)
        );

        if (kind !== "defend") {
            const damageReductionRate = Math.min(
                0.85,
                Math.max(0, getSharedEffect("damageReductionRate"))
            );
            playerDamage = Math.max(
                0,
                Math.max(1, Math.round(playerDamage * (1 - damageReductionRate)))
            );
        }
    }
    
    // 덫 피해는 일반 피해 감소 효과와 별도로 적용
    if (trapDamage > 0) {
        playerDamage += trapDamage;
        msg += `\n덫 피해 ${trapDamage}`;
    }

    bossDamage = Number.isFinite(bossDamage)
        ? Math.max(0, bossDamage)
        : 0;

    playerDamage = Number.isFinite(playerDamage)
        ? Math.max(0, playerDamage)
        : 0;

    // 레이드 보스 피해를 서버에 먼저 적용
let raidResult = null;
const raidFloorHp = Math.ceil(f.maxHp * 0.20);

if (f.isRaid && bossDamage > 0 && f.hp > raidFloorHp) {
    f.raidActionPending = true;
    try {
        const response = await fetch("/api/raid/damage", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                boss_id: f.id,
                run_id: state.runId,
                character_name: state.name,
                damage: bossDamage
            })
        });

        if (!response.ok) {
            throw new Error("레이드 피해 기록에 실패했습니다.");
        }

        const data = await response.json();

        raidResult = Array.isArray(data.result)
            ? data.result[0]
            : data.result;

        if (!raidResult) {
            throw new Error("레이드 서버 응답이 올바르지 않습니다.");
        }

    } catch (error) {
        console.error("레이드 피해 전송 오류:", error);
        alert("레이드 피해 기록에 실패했습니다. 이번 행동을 진행하지 않습니다.");
        return;
    }
    finally {
        f.raidActionPending = false;
    }
}

    // 보스 피해 적용
    const bossHpBefore = f.hp;

    if (f.isRaid) {
        if (raidResult) {
            f.hp = Number(raidResult.result_current_hp);

            // 다른 플레이어가 먼저 20%에 도달한 경우
            // 이번 공격은 개인 전투에만 적용
            if (Number(raidResult.result_actual_damage) === 0) {
                f.hp = Math.max(0, f.hp - bossDamage);
            }
        } else {
            // 공용 체력 20% 도달 이후 개인 피해 적용
            f.hp = Math.max(0, f.hp - bossDamage);
        }
    } else if (f.duo && kind === "attack") {
        targetMember.hp = Math.max(
            0,
            Number(targetMember.hp || 0) - bossDamage
        );

        if (targetIndex === f.activeIndex) {
            f.hp = targetMember.hp;
        }
    } else {
        f.hp = Math.max(
            0,
            Number(f.hp || 0) - bossDamage
        );
    }

    // 실제로 감소한 보스 HP
    const actualBossDamage = f.duo
    ? 0
    : bossHpBefore - f.hp;
        
        // 강화 게이지 감소
    const rage = bosses[f.id].rageMechanic;

    if (rage && f.rageActive && actualBossDamage > 0) {
        f.rageGauge = Math.max(
            0,
            f.rageGauge - actualBossDamage
        );

        if (f.rageGauge <= 0) {
            f.rageActive = false;
            f.rageOpeningPending = true;
            f.rageCooldown = f.turn + Number(rage.cooldown || 0);

            state.log.unshift(
                `${b.name}의 초대전 상태가 해제되고 빈틈이 드러났다.`
            );
        }
    }

    // 강화 발동 패턴의 행동이 끝난 뒤 강화 시작
    if (rage && f.ragePending) {
        f.ragePending = false;
        f.rageActive = true;
        f.rageGauge = Number(rage.gauge || 100);

        state.log.unshift(
            `${b.name}가 초대전 상태에 돌입했다.`
        );
    }

    // 플레이어 일반 피해 적용
    state.hp = Math.max(
        0,
        Number(state.hp || 0) - playerDamage
    );

    // 죽음의 권역 피해 적용
    if (f.deathDomainDamageRate > 0 && state.hp > 0) {
    deathDomainDamage = Math.max(
        1,
        Math.floor(
            state.hp * f.deathDomainDamageRate
        )
    );

        state.hp = Math.max(
            0,
            state.hp - deathDomainDamage
        );

        msg += `\n죽음의 권역 · 현재 HP 비례 피해 ${deathDomainDamage}`;
    }

    render();

    // 보스 피격 효과
    if (bossDamage > 0) {
        playHitEffect("bossStatus", "boss-hit-effect");
    }

    // 플레이어 피격 효과
    if (playerDamage > 0 || deathDomainDamage > 0) {
        playHitEffect("stats", "player-hit-effect");
    }

    // 로그에 피해 대상 표시
    const damageTargetName =
        f.duo && kind === "attack"
            ? targetBoss.name
            : b.name;

    state.log.unshift(
        `${b.name} ${f.turn}턴 — ${p.name}\n${msg}` +
        `${bossDamage ? `\n${damageTargetName} 피해 ${bossDamage}` : ""}` +
        `${playerDamage ? `\n받은 피해 ${playerDamage}` : ""}`
    );

    // 죽음의 권역 전용 피해 로그
    if (deathDomainDamage > 0) {
        state.log.unshift(
            `죽음의 모래시계\n죽음에 향하는 모래시계가 흐르고 있다. 피해 : ${deathDomainDamage}`
        );
    }

    document.getElementById("log").textContent =
        state.log.join("\n\n");

    // 2인 보스전의 현재 보스 데이터 저장
    if (f.duo) {
        saveDuoBossMember();

        // 두 보스 모두 쓰러졌는지 확인
        if (f.members.every(member => member.hp <= 0)) {
            bossWin();
            return;
        }
    } else if (f.hp <= 0) {
        bossWin();
        return;
    }

    // 플레이어가 쓰러졌을 때
    if (state.hp <= 0) {
        if (tryRevive()) {
            if (f.duo) {
                f.nextIndex =
                    (f.activeIndex + 1) % f.members.length;
            }

            bossTurn();
            return;
        }

        stopRaidSync();
        stopBossBgm();
        state.boss = null;
        finishEvent(false);
        return;
    }

    // 보스 HP 조건 스토리 이벤트
    if (!f.duo && f.hp > 0 && actualBossDamage > 0) {
        const hpBefore = bossHpBefore / f.maxHp * 100;
        const hpAfter = f.hp / f.maxHp * 100;

        const hpStory = b.storyEvents?.find(story =>
            story.trigger === "hp" &&
            !f.storyEventsSeen.includes(story.id) &&
            hpBefore > Number(story.threshold) &&
            hpAfter <= Number(story.threshold)
        );

        if (hpStory) {
            f.storyEventsSeen.push(hpStory.id);

            showBossStory(hpStory, () => {
                bossTurn();
            });

            return;
        }
    }

    // 다음 보스의 행동으로 진행
    if (f.duo) {
        f.nextIndex =
            (f.activeIndex + 1) % f.members.length;
    }

    bossTurn();
}

function bossWin() {
    const f = state.boss;

    if (!f) return;

    // 일반 보스 격파 후 해당 진행도의 후반 구간 플래그 기록
    if (f.type === "normal") {
        const flag = `normalBossDefeated:${state.progress}`;
        if (!state.eventFlags.includes(flag)) state.eventFlags.push(flag);
    }

    // 보스 처치 스토리 이벤트
    if (!f.duo && !f.defeatStoryPending) {
        const b = bosses[f.id];

        const defeatStory = b.storyEvents?.find(
            story =>
                story.trigger === "defeat" &&
                !f.storyEventsSeen.includes(story.id)
        );

        if (defeatStory) {
            f.defeatStoryPending = true;
            f.storyEventsSeen.push(defeatStory.id);

            showBossStory(defeatStory, () => {
                bossWin();
            });

            return;
        }
    }

    stopRaidSync();
    stopBossBgm();

    const defeatedBosses = f.duo
        ? f.members.map(member => bosses[member.id])
        : [bosses[f.id]];

    const bossName = defeatedBosses
        .map(b => b.name)
        .join(" & ");

    const rewardLines = [];
    const weaponQueue = [];
    const accessoryQueue = [];
    const factionRewardChanges = [];

    // 각 보스의 보상을 개별 적용
    defeatedBosses.forEach(b => {
        const reward = { ...(b.rewards || {}) };

        // 무기 보상은 별도 처리
        if (reward.weaponsAdd) {
            const additions = Array.isArray(reward.weaponsAdd)
                ? [...reward.weaponsAdd]
                : [reward.weaponsAdd];

            weaponQueue.push(...additions);
        }

        delete reward.weaponsAdd;
        if (reward.accessoriesAdd) {
            const additions = Array.isArray(reward.accessoriesAdd)
                ? [...reward.accessoriesAdd]
                : [reward.accessoriesAdd];
            accessoryQueue.push(...additions);
        }
        delete reward.accessoriesAdd;

        // 일반 보상 적용
        const rewardChanges = applyEffects(reward);

        const rewardText = effectSummary(
            reward,
            rewardChanges
        );

        if (rewardText) {
            rewardLines.push(
                f.duo
                    ? `${b.name}: ${rewardText}`
                    : rewardText
            );
        }

        // 세력 보상 적용
        factionRewardChanges.push(
            ...applyBossFactionRewards(b.factionRewards || [])
        );
    });

    // 장착 무기의 보스 격파 후 회복 효과
    const victoryHeal = getSharedEffect("bossVictoryHeal");
    let weaponHealText = "";

    if (victoryHeal > 0) {
        const beforeHp = state.hp;

        state.hp = Math.min(
            state.maxhp,
            state.hp + victoryHeal
        );

        const healed = state.hp - beforeHp;

        if (healed > 0) {
            weaponHealText = `무기 효과: HP ${healed} 회복`;
        }
    }

    // 보스전 승리 숙련도 보상
    let masteryText = "";
    const masteryReward = ({1: 4, 2: 5, 3: 5, 4: 8})[state.progress] ?? 8;

    if (state.equippedWeapon) {
        addWeaponMastery(getEquippedWeapon().type, masteryReward);
        masteryText = `무기 숙련도 +${masteryReward}`;
    }

    // 전투 종료
    state.boss = null;

    document.getElementById("bossStatus").classList.add("hidden");

    const category = document.getElementById("eventCategory");
    const title = document.getElementById("eventTitle");
    const text = document.getElementById("eventText");
    const choices = document.getElementById("choices");

    category.textContent = "보스 격파";
    title.textContent = bossName + " 격파";

    const weaponLogs = [];

    // 보상 처리 완료 후 실행
    const finishBossWin = () => {
        const rewardText = [
            ...rewardLines,
            ...factionRewardChanges,
            ...weaponLogs,
            weaponHealText,
            masteryText
        ].filter(Boolean).join("\n");

        // 보스 처치 기록
        state.log.unshift(
            `${bossName} 격파!\n보상:\n${rewardText || "없음"}`
        );

        // 승리 메시지
        let victoryText = f.duo
            ? `두 보스 ${bossName}을(를) 모두 쓰러뜨렸다.\n\n`
            : `${bossName}을(를) 쓰러뜨렸다.\n\n`;

        victoryText +=
            `보상\n${rewardText || "특별한 보상은 없었다."}`;

        // 관문 보스 처리
        if (f.type === "gate") {
            if (state.progress >= MAX_PROGRESS) {
                state.runCleared = true;

                victoryText +=
                    "\n\n최종 관문 보스를 쓰러뜨렸다. 이번 플레이를 클리어했다.";
            } else {
                state.progress++;
                resetStageBossProgress();

                victoryText +=
                    `\n\n관문 돌파 : 진행도가 ${state.progress}단계로 상승했다.`;

                state.log.unshift(
                    `관문 돌파 : 진행도가 ${state.progress}단계로 상승했다.`
                );
            }
        }

        document.getElementById("log").textContent =
            state.log.join("\n\n");

        choices.innerHTML = "";
        choices.classList.add("hidden");

        render();

        // 처치 메시지 타자기 출력
        typeEventText(text, victoryText, () => {
            showContinueButton(() => {
                // 최종 보스 처치
                if (state.runCleared) {
                    choices.classList.add("hidden");
                    document.getElementById("cleared").classList.remove("hidden");
                    render();
                    return;
                }

                // 보스 처치 후 플레이어도 쓰러진 경우
                if (state.hp <= 0) {
                    finishEvent(false);
                    return;
                }

                // 다음 사건 진행
                nextEvent();
            });
        });
    };

    // 보스 무기 보상 처리
    processWeaponRewards(weaponQueue, weaponLogs, () =>
        processAccessoryRewards(accessoryQueue, weaponLogs, finishBossWin, "보상 장신구"),
        "보상 무기"
    );
}


function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "\"": "&quot;",
        "'": "&#39;"
    }[character]));
}

renderStartWeaponChoices();

document.getElementById("startBtn").onclick = () => {
    const seed = document.getElementById("seedInput").value.trim() ||
        Math.random().toString(36).slice(2, 10);
    startGame(document.getElementById("playerName").value, seed);
};

document.getElementById("randomSeedBtn").onclick = () => {
    document.getElementById("seedInput").value =
        Math.random().toString(36).slice(2, 10);
};

document.getElementById("newRunBtn").onclick = () => {
    state = null;
    document.getElementById("game").classList.add("hidden");
    document.getElementById("start").classList.remove("hidden");
};

document.getElementById("restartBtn").onclick = () => {
    document.getElementById("start").classList.remove("hidden");
    document.getElementById("game").classList.add("hidden");
    document.getElementById("seedInput").value = "";
};

document.getElementById("clearRestartBtn").onclick = () => {
    state = null;
    document.getElementById("game").classList.add("hidden");
    document.getElementById("start").classList.remove("hidden");
    document.getElementById("seedInput").value = "";
};
function applyFactionRewards(rewards = []) {
    const changes = [];

    rewards.forEach(reward => {
        const factionId = reward.faction;

        if (reward.condition === "member" && !hasFaction(factionId)) {
            return;
        }

        if (reward.effect === "promote") {
            if (promoteFaction(factionId)) {
                const faction = factions[factionId];
                const rank = faction.ranks.find(
                    r => r.id === state.factions[factionId].rank
                );

                changes.push(`${faction.name} → ${rank.name} 승급`);
            }
        }
    });

    return changes;
}

// 사건 기록 접기/펼치기
(function setupLogToggle() {
    const logCard = document.getElementById("logCard");
    const toggleBtn = document.getElementById("logToggleBtn");

    if (!logCard || !toggleBtn) return;

    toggleBtn.addEventListener("click", () => {
        const collapsed = logCard.classList.toggle("collapsed");

        toggleBtn.textContent = collapsed
            ? "펼치기 ▼"
            : "접기 ▲";

        toggleBtn.setAttribute("aria-expanded", String(!collapsed));
    });
})();