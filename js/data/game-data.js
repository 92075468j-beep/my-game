
// 무기 데이터: type은 sword/blunt/polearm/ranged/magic 중 하나입니다.
export const weaponTypes = {
    sword: "검",
    blunt: "둔기",
    polearm: "장병기",
    ranged: "사격",
    magic: "마법"
};
export const weaponCatalog = {
    starter_sword: {
        id: "starter_sword",
        name: "낡은 장검",
        type: "sword",
        attack: 3,
        effects: {},
        tier: "common",
        description: "모험가가 처음 지급받는 기본 무기."
    },
    iron_sword: {
        id: "iron_sword",
        name: "철제 장검",
        type: "sword",
        attack: 5,
        effects: {},
        tier: "basic",
        description: "균형 잡힌 기본적인 검. 인간형 적을 상대하기에 적합하지만 덩치가 큰 적을 상대하거나 중갑을 뚫기는 어렵다."
    },
    war_hammer: {
        id: "war_hammer",
        name: "전투 망치",
        type: "blunt",
        attack: 5,
        effects: {},
        tier: "basic",
        description: "느리지만 강한 타격을 가하는 둔기. 중갑형 적에게 유효한 피해를 입히지만 민첩하게 움직이거나 비행하는 적에게는 유효하지 않다."
    },
    halberd: {
        id: "halberd",
        name: "철제 할버드",
        type: "polearm",
        attack: 2,
        effects: { dodgeBonus: 2 },
        tier: "basic",
        description: "긴 사거리와 안정적인 공격을 갖춘 장병기. 몸집이 큰 적의 약점을 노리기 쉽지만 작거나 재빠른 적을 노리기 어렵다."
    },
    hunter_bow: {
        id: "hunter_bow",
        name: "사냥꾼의 활",
        type: "ranged",
        attack: 2,
        effects: { combatBonus: 2 },
        tier: "basic",
        description: "거리를 유지하며 공격하는 사격 무기. 비행하는 적을 상대하기에 적절하지만 마법으로 방어되기 쉽다."
    },
    arcane_staff: {
        id: "arcane_staff",
        name: "마력 지팡이",
        type: "magic",
        attack: 5,
        effects: {},
        tier: "basic",
        description: "마력을 집중해 공격하는 무기. 격에 따라 마법형 적에게 강하거나 약한다."
    },
    knight_sword: {
        id: "knight_sword",
        name: "기사의 장검",
        type: "sword",
        attack: 9,
        effects: {},
        tier: "advanced",
        description: "숙련된 기사를 위해 제작된 장검."
    },
    heavy_mace: {
        id: "heavy_mace",
        name: "중량 철퇴",
        type: "blunt",
        attack: 9,
        effects: {},
        tier: "advanced",
        description: "무거운 일격에 특화된 철퇴."
    },
    long_spear: {
        id: "long_spear",
        name: "강철 장창",
        type: "polearm",
        attack: 7,
        effects: { dodgeBonus: 2 },
        tier: "advanced",
        description: "긴 리치와 관통력을 갖춘 장창."
    },
    enchanted_rifle: {
        id: "enchanted_rifle",
        name: "마도 소총",
        type: "ranged",
        attack: 9,
        effects: {},
        tier: "advanced",
        description: "마력 장치를 결합한 소총."
    },
    grimoire: {
        id: "grimoire",
        name: "전투 마도서",
        type: "magic",
        attack: 9,
        effects: {},
        tier: "advanced",
        description: "공격 마법을 증폭하는 마도서."
    },
    vorpal_sword: {
        id: "vorpal_sowrd",
        name: "보팔 소드",
        type: "sword",
        attack: 24,
        effects: { combatBonus: 8 },
        tier: "legend",
        description: "목을 노리는 검."
    },
    hunter_long_sword: {
        id: "hunter_long_sword",
        name: "태도",
        type: "sword",
        attack: 8,
        effects: { dodgeBonus: 2 },
        tier: "advanced",
        description: "기동성이 좋아 빠르게 몰아칠 수 있는 장검."
    },
    hunter_hammer: {
        id: "hunter_hammer",
        name: "해머",
        type: "blunt",
        attack: 12,
        effects: { dodgeBonus: -4 },
        tier: "advanced",
        description: "기동성을 희생하지만 강한 일격을 낼 수 있는 둔기."
    },
    hunter_lance: {
        id: "hunter_lance",
        name: "랜스",
        type: "polearm",
        attack: 7,
        effects: { defendReductionRate: 0.05 },
        tier: "advanced",
        description: "가드와 운용하기 좋은 장병기."
    },
    anjanath_dual_blade: {
        id: "anjanath_dual_blade",
        name: "블레이즈해체트",
        type: "sword",
        attack: 13,
        tier: "advanced",
        description: "안쟈나프의 쌍검. 작열의 숨결에 노출해 단단하게 만든 모피를 감아 보강했다."
    },
    anjanath_gunlance: {
        id: "anjanath_gunlance",
        name: "블레이즈건랜스",
        type: "polearm",
        attack: 10,
        effects: { defendReductionRate: 0.08 },
        tier: "advanced",
        description: "안쟈나프의 건랜스. 작열의 숨결에 노출해 단단하게 만든 모피를 감아 보강했다."
    },
    anjanath_light_bowgun: {
        id: "anjanath_light_bowgun",
        name: "블레이즈라이플",
        type: "ranged",
        attack: 13,
        effects: { },
        tier: "advanced",
        description: "안쟈나프의 라이트보우건. 작열의 숨결에 노출해 단단하게 만든 모피를 감아 보강했다."
    },
    anjanath_hammer: {
        id: "anjanath_hammer",
        name: "블레이즈해머",
        type: "blunt",
        attack: 16,
        effects: { combatBonus: -3 },
        tier: "advanced",
        description: "안쟈나프의 해머. 작열의 숨결에 노출해 단단하게 만든 모피를 감아 보강했다."
    },
    broken_paladin_hammer: {
        id: "broken_paladin_hammer",
        name: "부서진 팔라딘의 망치",
        type: "blunt",
        attack: 10,
        effects: { defendReductionRate: 0.1 },
        tier: "rare",
        description: "수호의 힘이 깃든 망치. 하지만 그 힘이 손상됐다."
    },
    tentacle_sword: {
        id: "tentacle_sword",
        name: "기이한 촉수검",
        type: "sword",
        attack: 15,
        effects: { },
        tier: "rare",
        description: "촉수로 감싸인 듯한 장식의 검. 꽤 오래된 것으로 보인다."
    },
    necronomicon_replica: {
        id: "necronomicon_replica",
        name: "네크로노미콘 사본",
        type: "magic",
        attack: 26,
        effects: {combatBonus: -12 },
        tier: "rare",
        description: "기이한 마도서의 일부분만을 복제한 사본. 글자를 읽는 것 만으로도 정신을 붙잡기 어렵다."
    },
    nameless_sword: {
        id: "nameless_sword",
        name: "이름 없는 유물",
        type: "sword",
        attack: 30,
        effects: { defendReductionRate: 0.15, combatBonus: 4 },
        tier: "legend",
        description: "알 수 없는 기술로 만들어진 무기. 신비한 힘을 가졌다."
    },
    nameless_gun: {
        id: "nameless_gun",
        name: "이름 없는 유물",
        type: "ranged",
        attack: 28,
        effects: { dodgeBonus: 8, combatBonus: 1 },
        tier: "legend",
        description: "알 수 없는 기술로 만들어진 무기. 신비한 힘을 가졌다."
    }
};
    
export const defaultEvents = [];
// 단계별 보스 등장 사건 수 범위
export const MAX_PROGRESS = 4;
export const BOSS_COUNT_RANGES = {
    gate: { min: 16, max: 20 },
    normal: { min: 14, max: 18 },
    lateGate: { min: 21, max: 25 }
};
// 단계별 일반 보스와 관문 보스 후보
export const bossStages = {
    1: {
        gatePool: ["ro_strum","snake"],
        gateConditionalPool: [
            { id: "anjanath", weight: 70, factionRequirement: "hunter_guild" }
        ]
    },
    2: {
        normalPool: ["trapper"],
        normalConditionalPool: [
            { id: "seregios", weight: 150, questRequirement: { id: "색채 추적", active: true, min: 0} }
        ],
        gatePool: ["dummy_gate_boss"],
        gateConditionalPool: [
            { }
        ]
    },
    3: {
        normalPool: ["dummy_normal_boss"],
        normalConditionalPool: [
            { id: "dummy_madness_normal_boss", weight: 30, traitRequirement: "광기" }
        ],
        gatePool: ["dummy_gate_boss"],
        gateConditionalPool: [
            { }
        ]
    },
    4: {
        normalPool: ["dummy_normal_boss"],
        normalConditionalPool: [
            { id: "dummy_madness_normal_boss", weight: 30, traitRequirement: "광기" }
        ],
        gatePool: ["dummy_gate_boss"],
        gateConditionalPool: [
            { }
        ]
    }
};
// 보스 데이터: 보스별 HP, 플레이어 공격력, 판정 난이도, 보상 등을 여기서 설정합니다.
// phases의 hpThreshold는 남은 HP 비율(%)의 상한이며, 해당 단계에서 사용할 패턴 목록을 지정합니다.
export const bosses = {
    dummy_boss: {
        id: "dummy_boss",
        name: "임시 보스",
        maxHp: 120,
        intro: "asdf",
        attackDamage: 16,
        weakAttackDamage: 30,
        attackDifficulty: 10,
        defendDifficulty: 8,
        dodgeDifficulty: 12,
        weakAttackDifficulty: 13,
        phases: [
            // 패턴 weight는 상대 가중치입니다. 예: 50/30/20은 50%/30%/20% 확률
            { hpThreshold: 100, patterns: [{ id: "claw", weight: 50 }, { id: "roar", weight: 30 }, { id: "fire_breath", weight: 20 }] },
            { hpThreshold: 50, patterns: [{ id: "charge", weight: 40 }, { id: "fire_breath", weight: 40 }, { id: "opening", weight: 20 }] },
            { hpThreshold: 20, patterns: [{ id: "charge", weight: 60 }, { id: "fire_breath", weight: 40 }] }
        ],
        rewards: { asset: 20, fame: 10 }
    },
    dummy_normal_boss: {
        id: "dummy_normal_boss",
        name: "임시 일반 보스",
        maxHp: 150,
        intro: "테스트용 일반 보스가 앞을 가로막았다. 추후 정식 보스로 교체할 수 있다.",
        attackDamage: 16,
        weakAttackDamage: 30,
        attackDifficulty: 10,
        defendDifficulty: 8,
        dodgeDifficulty: 12,
        weakAttackDifficulty: 13,
        phases: [
            { hpThreshold: 100, patterns: [{ id: "claw", weight: 50 }, { id: "roar", weight: 30 }, { id: "fire_breath", weight: 20 }] },
            { hpThreshold: 50, patterns: [{ id: "charge", weight: 40 }, { id: "fire_breath", weight: 40 }, { id: "opening", weight: 20 }] },
            { hpThreshold: 20, patterns: [{ id: "charge", weight: 60 }, { id: "fire_breath", weight: 40 }] }
        ],
        rewards: { asset: 10, fame: 5 }
    },
    dummy_gate_boss: {
        id: "dummy_gate_boss",
        name: "임시 관문 보스",
        maxHp: 120,
        intro: "다음 단계로 향하는 길을 가로막는 임시 관문 보스다.",
        attackDamage: 16,
        weakAttackDamage: 30,
        attackDifficulty: 10,
        defendDifficulty: 8,
        dodgeDifficulty: 12,
        weakAttackDifficulty: 13,
        phases: [
            { hpThreshold: 100, patterns: [{ id: "claw", weight: 50 }, { id: "roar", weight: 30 }, { id: "fire_breath", weight: 20 }] },
            { hpThreshold: 50, patterns: [{ id: "charge", weight: 40 }, { id: "fire_breath", weight: 40 }, { id: "opening", weight: 20 }] },
            { hpThreshold: 20, patterns: [{ id: "charge", weight: 60 }, { id: "fire_breath", weight: 40 }] }
        ],
        rewards: { asset: 20, fame: 10 }
    },
    dummy_madness_normal_boss: {
        id: "dummy_madness_normal_boss",
        name: "임시 광기 특성 전용 보스",
        maxHp: 125,
        intro: "광기의 기운을 감지한 존재가 모습을 드러냈다. 광기 특성을 보유한 경우에만 일반 보스 후보에 추가된다.",
        attackDamage: 17,
        weakAttackDamage: 31,
        attackDifficulty: 11,
        defendDifficulty: 9,
        dodgeDifficulty: 13,
        weakAttackDifficulty: 14,
        phases: [
            { hpThreshold: 100, patterns: [{ id: "claw", weight: 40 }, { id: "roar", weight: 30 }, { id: "fire_breath", weight: 30 }] },
            { hpThreshold: 50, patterns: [{ id: "charge", weight: 45 }, { id: "fire_breath", weight: 40 }, { id: "opening", weight: 15 }] },
            { hpThreshold: 20, patterns: [{ id: "charge", weight: 60 }, { id: "fire_breath", weight: 40 }] }
        ],
        rewards: { asset: 18, fame: 8 }
    },
    anjanath: {
        id: "anjanath",
        name: "안쟈나프",
        bgm:"assets/bgm/anjanath.mp3",
        maxHp: 144,
        intro: `긴급 퀘스트 : 안쟈나프 토벌

안쟈나프가 나타나 사람들과 생태를 위협하자 길드는 안쟈나프 토벌 퀘스트를 내걸었다.
길드에서 헌터를 필요로 한다. 당신이 이 퀘스트를 완료한다면 당신은 헌터로서 인정받을 것이다.

[포식 대상인 초식종이 서식하는 고대수의 숲을 영역으로 하는 몬스터. 매우 호전적이기에 다른 몬스터들에게도 주저 없이 덤벼든다.]`,
        weaponAffinity: {
            polearm: 1.5,
            sword: 0.7
        },  
        attackDamage: 7,
        weakAttackDamage: 22,
        attackDifficulty: 10,
        defendDifficulty: 16,
        dodgeDifficulty: 18,
        weakAttackDifficulty: 0,
        phases: [
            { hpThreshold: 100, patterns: [{ id: "bite", weight: 30 }, { id: "hit", weight: 20 }, { id: "check", weight: 40 }, { id: "opening", weight: 10}] },
            { hpThreshold: 50, patterns: [{ id: "bite", weight: 25 }, { id: "fire_breath", weight: 35 }, { id: "roar", weight: 40 }] }
        ],
        rewards: { asset: 15, fame: 5, combat: 5, weaponMastery: 7, hp: 30, traitsAdd:"안쟈나프의 소재를 보유" },
            factionRewards: [
                {
                    faction: "hunter_guild",
                    condition: "member",
                    effect: "promote"
                }
            ]
    },
    ro_strum: {
        id: "ro_strum",
        name: "로 스트룸 : 변이",
        bgm:"assets/bgm/rostrum.mp3",
        maxHp: 102,
        intro: `로 스트룸의 강력한 변이 개체가 나타나자 막대한 현상금이 걸렸다. 당신은 무기를 빼들고 로 스트룸의 서식지를 찾아갔다.
        
[조류형 마물 로 스트룸의 변이 개체. 사냥에 있어 더 날렵하고 정확해졌기에 거리를 두려는 시도보다는 정면으로 받아내는 편이 적절할 것이다.]`,
        weaponAffinity: {
            ranged: 1.5,
            blunt: 0.7
        },  
        attackDamage: 10,
        weakAttackDamage: 30,
        attackDifficulty: 10,
        defendDifficulty: 13,
        dodgeDifficulty: 20,
        weakAttackDifficulty: 0,
        phases: [
            // 패턴 weight는 상대 가중치입니다. 예: 50/30/20은 50%/30%/20% 확률
            { hpThreshold: 100, patterns: [{ id: "peck", weight: 15 },  {id: "claw", weight: 15 }, { id: "roar", weight: 20 }, { id: "hit", weight: 10 }, { id: "check", weight: 40 }] },
            { hpThreshold: 50, patterns: [{ id: "peck", weight: 25 }, { id: "claw", weight: 15 }, { id: "hit", weight: 10 }, { id: "check", weight: 50 }] }
        ],
        rewards: { asset: 12, fame: 3, combat: 4, weaponMastery: 6, hp: 30 }
    },
    snake: {
        id: "snake",
        name: "갑각뱀 바실리스크",
        bgm:"assets/bgm/snake.mp3",
        maxHp: 124,
        intro: `당신은 숲을 탐사하던 중 지형이 꿈틀거리는 것을 발견했다. 이윽고 그것은 잠들어있던 거대한 뱀이 깨어난 것이었다는 것을 알아챘다. 두꺼운 비늘로 무장한 거대한 뱀이 당신을 노려오자 당신은 무기를 꺼내들었다.
        
[갑각과도 같은 비늘을 두른 거대한 뱀. 그 덩치로 천천히 찍어누르는 공격은 정면에서 받아내기보다 흘려내는 것이 적절하다.]`,
        weaponAffinity: {
            blunt: 1.7,
            polearm: 1.7,
            sword: 0.5,
            ranged: 0.8
        },  
        attackDamage: 1,
        weakAttackDamage: 30,
        attackDifficulty: 13,
        defendDifficulty: 16,
        dodgeDifficulty: 14,
        weakAttackDifficulty: 0,
        phases: [
            // 패턴 weight는 상대 가중치입니다. 예: 50/30/20은 50%/30%/20% 확률
            { hpThreshold: 100, patterns: [{ id: "bite", weight: 20 }, { id: "slam", weight: 20 }, { id: "check", weight: 60 }] },
            { hpThreshold: 50, patterns: [{ id: "opening", weight: 40 }, { id: "slam", weight: 30 }, { id: "constrict", weight: 30 }] }
        ],
        rewards: { asset: 12, fame: 3, combat: 4, weaponMastery: 6, hp: 30 }
    },
    trapper: {
        id: "trapper",
        name: "덫사냥꾼",
        bgm:"assets/bgm/trapper.mp3",
        maxHp: 176,
        intro: `콧노래를 흥얼거리며 가죽을 벗기는 사내와 마주했다. 자세히 보니, 벗기고 있는 것은 사람 가죽이었다.

그는 미소지으며 자리에서 일어나 당신에게 걸어온다.
        
"너의 가죽도 상등품이 되겠구만."

[사람과 짐승을 가리지 않고 가죽을 벗기는 사냥꾼. 그의 가죽 코트 소재는 관통형 공격을 효과적으로 막아준다.]`,
        weaponAffinity: {
            sword: 1.4,
            ranged: 0.7,
            polearm: 0.7
        },  
        attackDamage: 4,
        weakAttackDamage: 28,
        attackDifficulty: 30,
        defendDifficulty: 30,
        dodgeDifficulty: 34,
        weakAttackDifficulty: 0,
        phases: [
            // 패턴 weight는 상대 가중치입니다. 예: 50/30/20은 50%/30%/20% 확률
            { hpThreshold: 100, patterns: [{ id: "crossbow", weight: 20 }, { id: "slam", weight: 20 }, { id: "check", weight: 60 }] }
        ],
        rewards: { asset: 18, fame: 2, combat: 4, weaponMastery: 8, hp: 15 }
    },
    seregios: {
        id: "seregios",
        name: "변이된 셀레기오스",
        bgm:"assets/bgm/seregios.mp3",
        maxHp: 172,
        intro: `색채 현상을 따라 추적하던 도중 색채에 강력하게 변이된 셀레기오스가 발견됐다고 한다.

셀레기오스는 기존의 신체조직 일부가 괴사하고 반투명한 결정이 자라난 모습으로 매우 공격적인 모습을 보였다고 보고됐다..
        
길드는 즉시 토벌 퀘스트를 내걸었다.

[황금빛으로 빛나는 무수한 비늘을 솔방울처럼 곤두세워서 나이프처럼 던지거나 사냥감을 베어 공격해서 천인룡이라고도 불린다.
강인한 악력과 날카로운 발톱을 지닌 다리로 공중에서 사냥감에 달려드는 등 높은 공격력을 가지고 있다.]`,
        weaponAffinity: {
            ranged: 1.6,
            blunt: 0.6,
            magic: 1.3
        },  
        attackDamage: 4,
        weakAttackDamage: 20,
        attackDifficulty: 34,
        defendDifficulty: 27,
        dodgeDifficulty: 40,
        weakAttackDifficulty: 0,
        phases: [
            // 패턴 weight는 상대 가중치입니다. 예: 50/30/20은 50%/30%/20% 확률
            { hpThreshold: 100, patterns: [{ id: "claw02", weight: 20 }, { id: "scales", weight: 30 }, { id: "check", weight: 40 }, { id: "opening", weight: 10 }] },
            { hpThreshold: 40, patterns: [{ id: "claw02", weight: 10 }, { id: "scales", weight: 50 }, { id: "check", weight: 30 }, { id: "opening", weight: 10 }] }
        ],
        rewards: { asset: 20, fame: 2, combat: 4, weaponMastery: 10, hp: 15, questProgress:{"색채 추적": 1} }
    },
    black_sans: {
        id: "black_sans",
        name: "흑의 기수 볼타제르크",
        maxHp: 444,
        intro: "삶에서는 도망칠 수 있을지언정, 죽음에게서는 도망칠 수 없다.",
        weaponAffinity: {
            sword: 1.5,
            blunt: 0.7
        },  
        attackDamage: 10,
        weakAttackDamage: 24,
        attackDifficulty: 36,
        defendDifficulty: 36,
        dodgeDifficulty: 54,
        weakAttackDifficulty: 13,
        phases: [
            // 패턴 weight는 상대 가중치입니다. 예: 50/30/20은 50%/30%/20% 확률
            { hpThreshold: 100, patterns: [{ id: "sanspattern01", weight: 60 }, { id: "sanspattern02", weight: 40 }] },
            { hpThreshold: 50, patterns: [{ id: "sanspattern01", weight: 30 }, { id: "sanspattern02", weight: 30 }, { id: "sanspattern03", weight: 40 }] }
        ],
        rewards: { asset: 20, weaponMastery: 10 }
    },
    vorpal_rabbit: {
        id: "vorpal_rabbit",
        name: "보팔 래빗",
        maxHp: 263,
        intro: "개빡친 토끼가 당신에게 달려든다.",
        weaponAffinity: {
            sword: 1.5,
            blunt: 0.7,
            polearm: 0.7
        },  
        attackDamage: 10,
        weakAttackDamage: 25,
        attackDifficulty: 20,
        defendDifficulty: 20,
        dodgeDifficulty: 24,
        weakAttackDifficulty: 13,
        phases: [
            // 패턴 weight는 상대 가중치입니다. 예: 50/30/20은 50%/30%/20% 확률
            { hpThreshold: 100, patterns: [{ id: "bite", weight: 20 }, { id: "charge", weight: 40 }, { id: "biting_neck", weight: 40 }] },
            { hpThreshold: 100, patterns: [{ id: "bite", weight: 10 }, { id: "charge", weight: 30 }, { id: "biting_neck", weight: 60 }] }
        ],
        rewards: { weaponMastery: 8, weaponsAdd: "vorpal_sword" }
    }
};
// 보스 패턴: damage는 해당 패턴이 플레이어에게 주는 기본 피해입니다.
// 보스별 피해량을 다르게 설정하려면 보스 데이터에 patternOverrides:{패턴ID:{damage:수치}}를 추가합니다.
// special은 해당 패턴에만 표시되는 전용 대응 선택지입니다.
export const bossPatterns = {
    claw: { name: "할퀴기", description: "보스가 발톱으로 빠르게 할퀴려 한다.", damage: 12 },
    claw02: { name: "할퀴기", description: "보스가 발톱으로 매우 빠르게 할퀴려 한다.", damage: 17 },
    roar: { name: "포효", description: "보스가 크게 포효한다. 잠시 공격할 틈이 생길 것 같다.", damage: 0, opening: true, expose: true, cooldown: 2 },
    charge: { name: "강습", description: "보스가 몸을 낮추고 전속력으로 돌진하려 한다.", damage: 16, expose: true },
    fire_breath: {
        name: "브레스",
        description: "보스가 고개를 치켜들고 입안에 에너지를 모으기 시작한다.",
        damage: 24,
        special: [
            { text: "막는다", difficulty: 15, success: "충격을 버텨냈다.", fail: "방어했지만 충격을 완전히 막지 못했다.", successDamage: 10, failDamage: 20 },
            { text: "엄폐한다", difficulty: 12, success: "엄폐물 뒤에 숨어 공격을 피했다.", fail: "엄폐물이 부서지며 공격에 휩쓸렸다.", successDamage: 0, failDamage: 24 },
            { text: "브레스를 뿜기 전에 저지 공격을 한다", difficulty: 16, success: "공격이 적중해 브레스를 저지했다.", fail: "저지 공격이 빗나가 브레스를 맞았다.", successDamage: 0, failDamage: 24, cancel: true, bonusDamage: 18 }
        ]
    },
    opening: { name: "빈틈", description: "보스가 자세를 무너뜨리고 잠시 움직이지 못한다.", damage: 0, opening: true, expose: true, cooldown: 2 },
    sanspattern01: { name: "사신기-데스사이즈", description: "볼타제르크가 낫을 두 번 휘둘렀다.", damage: 20 },
    sanspattern02: { name: "말발굽", description: "말이 발을 구른다. 공격할 틈이 생길 것 같다.", damage: 0, opening: true},
    sanspattern03: { name: "명부집행", description: `"안식에 들 생각은 말도록."`, damage: 44, expose: true },
    bite: { name: "물기", description: "보스가 이빨로 물어뜯어 공격한다.", damage: 15 },
    hit: { name: "들이받기", description: "보스가 돌진한다. 강한 공격을 가하지만 들이받은 후에는 틈이 생긴다.", damage: 20, expose: true, cooldown: 2 },
    peck: { name: "쪼기", description: "보스가 강하하며 부리로 타격한다.", damage: 14 },   
    slam: { name: "내려찍기", description: "보스가 강하게 내려쳐 공격한다.", damage: 16 },   
    biting_neck: { name: "목 물어뜯기", description: "보스가 당신의 목을 물어뜯는다.", damage: 48 },   
    crossbow: { name: "쇠뇌 사격", description: "보스가 쇠뇌로 사격한다.", damage: 20 },   
    scales: { name: "비늘 날리기", description: "보스가 날카로운 비늘을 날려 공격한다.", damage: 22 },   
    check: { name: "견제", description: "보스는 상황을 지켜보고 있다.", damage: 0, opening: true, cooldown: 3 },
    constrict: {
        name: "옥죄기",
        description: "보스가 커다란 몸집으로 당신을 천천히 감싸며 조여온다.",
        damage: 0,
        cooldown: 2,
        special: [
            { text: "빠져나간다", difficulty: 10, success: "보스가 완전히 조여오기 전에 탈출해냈다.", fail: "탈출에 실패했다.", successDamage: 5, failDamage: 28 },
            { text: "틈을 봐서 보스의 머리를 노린다", difficulty: 15, success: "보스가 조여오는 틈을 노려 보스의 머리를 노려 잠시 기절시켰다.", fail: "공격이 먹히지 않았다.", successDamage: 0, failDamage: 30, cancel: true, bonusDamage: 12 }
        ]
    },
};
// ============================================================
// 시작 사건 추가 구역
// 게임 시작 시 이 목록에서 가중치에 따라 사건 하나만 선택해 자동 처리합니다.
// 시작 사건은 일반 사건 풀에 들어가지 않으며, 플레이 중 다시 발생하지 않습니다.
// spawnWeight는 상대 가중치입니다. 아래 예시는 떠돌이 95, 희귀 시작 특성 5입니다.
// 시작 사건에도 effects / traitsAdd 등을 일반 자동 사건처럼 사용할 수 있습니다.
// ============================================================
export const startEvents = [
    {
        id: "start_001",
        title: "새로운 시작",
        category: "시작",
        spawnWeight: 75,
        text: "당신은 특별한 혈통이나 배경 없이, 떠돌이 모험가로서 새로운 여정을 시작했다.",
        effects: { traitsAdd: "떠돌이", combat: 2 }
    },
    {
        id: "start_002",
        title: "새로운 시작",
        category: "시작",
        spawnWeight: 30,
        text: "당신은 떠돌이지만 평판이 알려진 모험가다.",
        effects: { traitsAdd: ["떠돌이", "평판 좋은 모험가"], fame: 10 }
    },
    {
        id: "start_003",
        title: "새로운 시작",
        category: "시작",
        spawnWeight: 30,
        text: "당신은 떠돌이 모험가지만, 손버릇이 조금 나쁘다.",
        effects: { traitsAdd: ["떠돌이", "도벽"], fame: -1, asset: 4 }
    },
    {
        id: "start_dragon_blood",
        title: "새로운 시작",
        category: "시작",
        spawnWeight: 5,
        text: "당신은 용의 혈통으로 태어났다. 평범한 인간과는 다른 힘이 당신의 혈관 속에 흐르고 있다.",
        effects: { traitsAdd: "용의 혈통", fame: 5 }
    }
];
// ============================================================
// 사용자 사건 추가 구역
// 아래 userEvents 배열 안에 사건 객체를 복사해 추가하세요.
// 사건 객체 사이에는 반드시 쉼표(,)를 넣으세요.
//
// [사건 공통 변수]
// id: 고유 ID (필수, 다른 사건과 중복 금지)
// title: 사건 제목
// category: 분류/표시용 문구
// text: 사건 설명. 여러 줄은 백틱(`...`) 또는 문자열 안의 \n 사용
// spawnChance: 이번 사건 순환에서 출현할 확률, 0~100% (기본 100)
//             성공한 사건들만 이번 순환에 포함되고, 포함된 사건은 무작위 셔플 후 순서대로 발생합니다.
// traitRequirement: 사건 발생 조건 특성. 문자열 또는 배열(배열은 모두 보유해야 함)
//
// [선택지 사건]
// choices: 선택지 배열. 선택지 객체에는 text, result, effects 사용
// text: 선택지 문구
// result: 선택 결과 설명
// effects: 효과 객체
//
// [효과 변수 effects]
// hp: HP 증감 (0~100으로 제한)
// combat: 무력 증감 (0~20으로 제한)
// asset: 자산 증감 (0~20으로 제한)
// fame: 명성 증감 (0~20으로 제한)
// traitsAdd: 특성 획득 (문자열 또는 배열)
// traitsRemove: 특성 제거 (문자열 또는 배열)
// 효과가 없는 변수는 생략 가능
//
// [특성 조건 선택지]
// choice 안에 traitRequirement: "특성명" 또는 ["특성A","특성B"]
// 조건을 충족하는 경우에만 선택지가 표시됩니다.
//
// [능력치 판정 선택지]
// roll: {stat:"combat"|"asset"|"fame"|"hp", difficulty:난이도, bonus:고정 보너스,
//        traitBonus:{"특성명":추가 보너스}}
// 판정: 해당 능력치 + 1~10 랜덤 + bonus + 보유 특성 보너스 >= difficulty
// 성공 결과는 success:{result:"...",effects:{...}}
// 실패 결과는 failure:{result:"...",effects:{...}}
// bonus와 traitBonus는 생략 가능
//
// [완전 랜덤 결과 선택지]
// randomOutcomes:[{weight:가중치,result:"...",effects:{...}}, ...]
// weight는 상대 가중치. 예: 70/20/10은 70%/20%/10%
//
// [자동 사건]
// choices를 생략하거나 []로 작성하고, 사건 객체에 effects를 직접 작성
//
// [히든 보스 선택지]
// 선택지 객체에 hiddenBoss:"보스ID"를 지정하면 해당 선택지로 히든 보스 조우를 시작합니다.
// 선택지의 traitRequirement를 함께 지정하면 특정 특성을 가진 경우에만 표시됩니다.
//
// [시작 사건]
// startEvents에 작성. 게임 시작 시 가중치 추첨으로 1개만 자동 처리하며 게임 중 재등장하지 않음.
// 시작 사건은 spawnWeight를 이용해 시작 배경의 상대 확률을 조정합니다. (일반 사건에는 spawnWeight 사용 안 함)
// ============================================================
export const userEvents = [
    // ============================================================
    // 사건 작성 가이드 (주석이므로 게임 화면에는 표시되지 않습니다.)
    // 사건 ID는 고유해야 하며, 객체 사이에 쉼표를 넣으세요.
    //
    // 일반 선택지:
    // {text:"선택 문구", result:"결과 설명", effects:{hp:0,combat:0,asset:0,fame:0}}
    // 특성 조건: traitRequirement:"특성명" 또는 ["특성A","특성B"] (배열은 모두 필요)
    // 특성 추가/제거: effects에 traitsAdd / traitsRemove (문자열 또는 배열)
    // 능력 판정: roll:{stat:"combat"|"asset"|"fame"|"hp",difficulty:난이도,bonus:보너스,
    //              traitBonus:{"특성명":추가보너스}}
    // 성공/실패는 success / failure에 result와 effects로 작성.
    // 판정식: 능력치 + 1~10 랜덤 + 보너스 >= 난이도
    // 완전 랜덤: randomOutcomes:[{weight:가중치,result:"...",effects:{...}}, ...]
    // 가중치는 상대값이며 70/20/10이면 각각 70%,20%,10%입니다.
    // 자동 사건: choices를 생략하거나 []로 두고 사건 자체의 effects 작성.
    // 출현 빈도: spawnChance (0~100, 기본값 100). 이번 순환에 사건이 포함될 확률입니다.
    // 100이면 항상 포함, 10이면 10% 확률로 포함, 0이면 출현하지 않습니다.
    // 포함된 사건들은 무작위 셔플 후 순서대로 진행되며, 이번 순환에서 최대 한 번씩 발생합니다.
    // ------------------------------------------------------------
    {
        id: "event_001",
        progress: 1,
        title: "부서진 용병단",
        category: "조우",
        spawnChance: 50,
        statRequirement: { asset: 3 },
        text: `지쳐 보이는 용병 무리를 만났다.
  검은 날이 다했고, 방패는 부러졌다.
   
  그들 중 하나가 말했다.
  "보급이 다 떨어졌습니다. 이대로면 귀환하지 못할 겁니다."
   
  다른 하나가 말했다.
  "제발, 저희를 도와주세요. 복귀하면 모험가 협회에 당신의 이름을 알리겠습니다!"`,
        choices: [
            {
                text: "물자를 건네준다.",
                randomOutcomes: [
                    {
                        weight: 80,
                        result: "그들은 대단히 감사하며 물자를 받아갔다. 이후 간혹 당신의 이름을 알아보는 사람이 생겼다.",
                        effects: { asset: -2, fame: 2 }
                    },
                    {
                        weight: 10,
                        result: "그들은 대단히 감사하며 물자를 받아갔다. 이후 별다른 일은 없었다.",
                        effects: { asset: -2 }
                    }
                ]
            },
            {
                text: "무시한다",
                result: "그들은 그냥 지나갔다.",
                effects: { fame: -1 }
            }
        ]
    },
    {
        id: "event_002",
        progress: 1,
        title: "수상한 도망자",
        category: "조우",
        spawnChance: 50,
        text: `숨을 몰아쉬는 행인과 마주쳤다. 두건과 로브로 얼굴과 몸을 가렸으며 남성인지 여성인지도 알 수가 없다.
   
  "곤란한 상황에 처해서 말입니다만, 잠시 도와주시겠습니까?"
   
  "쫓아오는 이들로부터 잠깐만 숨겨주세요. 바로 사례해드리겠습니다."
   
  멀리서 무기를 들고 뒤따라오는 사람들이 보인다.`,
        choices: [
            {
                text: "행인을 숨겨준다.",
                randomOutcomes: [
                    {
                        weight: 60,
                        result: "추적자들은 눈치채지 못하고 당신을 지나쳤다. 행인은 곧바로 두둑한 주머니를 건넸다.",
                        effects: { asset: 3 }
                    },
                    {
                        weight: 40,
                        result: "추적자들에게 들켰다. 당신도 의심받았다.",
                        effects: { fame: -2 }
                    }
                ]
            },
            {
                text: "거절한다",
                result: `"아쉽게 됐습니다."
       
       행인은 추적자들에게 잡혀가며 나에게서 시선을 떼지 않았다. 별다른 일은 없었다.`,
            }
        ]
    },
    {
        id: "event_002_lunatic",
        progress: 1,
        title: "수상한 도망자",
        category: "조우",
        spawnChance: 90,
        traitRequirement: "광기",
        text: `숨을 몰아 쉬는 행인 과 마 주쳤다. 두건과 로브로 얼  굴과 몸을 가렸으며 남성인지 여성인지도 알 수가 없다.
   
  "곤란  한 상  황에 처해    서 말입니다만, 잠시 도와주시   겠습니 까?"
   
  "쫓아  오는 이들로 부터 잠 깐만 숨겨주 세요. 바로 사례해  드리겠습 니다."
   
  멀 리서 무기를 들고 뒤따라오 는 사람 들이 보인 다.`,
        choices: [
            {
                text: "살해한다.",
                result: "거리를 피로 적셨다.",
                effects: { fame: -20, hp: -20 }
            },
            {
                text: "자살한다.",
                result: "내 가왜살 더 라?.",
                effects: { hp: -100 }
            }
        ]
    },
    {
        id: "event_003",
        progress: 1,
        title: "정기적 생태 조사",
        category: "의뢰",
        spawnChance: 70,
        factionSpawnMultiplier: {hunter_guild: 1.2, adventurer: 1.5},
        statRequirement: { combat: 6 },
        text: "헌터 길드에서 생태 조사 의뢰를 내걸었다. 정기적으로 생태 환경을 조사할 시기가 와서 어떤 숲의 환경을 조사해달라는 의뢰다. 최근 그 숲에 강한 몬스터가 출몰했다는 뜬소문이 있다.",
        choices: [
            {
                text: "의뢰를 받고 조심히 탐사한다.",
                result: "당신은 위험을 피하며 숲의 생태 환경을 조사했다. 무사히 조사를 마친 당신은 길드로부터 적당한 보상을 받았다.",
                effects: { asset: 1, fame: 1 }
            },
            {
                text: "의뢰를 받고 깊이 탐사한다.",
                roll: {
                    stat: "combat",
                    difficulty: 10
                },
                success: {
                    result: "깊은 숲에서 위협적인 몬스터와 마주쳤지만, 무사히 토벌하는 데 성공했다. 생태 조사에 더해 위험한 몬스터를 토벌한 추가 보수까지 받았다.",
                    effects: { asset: 2, fame: 2 }
                },
                failure: {
                    result: "깊은 숲에서 위협적인 몬스터와 마주쳤다. 제대로 대처하지 못한 당신은 부상을 입고 후퇴했다. 조사도 마무리하지 못했다.",
                    effects: { hp: -6, fame: -1 }
                }
            },
            {
                text: "의뢰를 거절한다.",
                result: "당신은 이번 의뢰에 별다른 관심을 보이지 않고 지나쳤다."
            }
        ]
    },
    {
        id: "event_004",
        progress: 1,
        title: "마물 소탕",
        category: "의뢰",
        spawnChance: 50,
        text: "마차가 다니는 길에 마물이 둥지를 틀어 통행하는 이들을 습격한다. 이에 모험가 협회에서 소탕 의뢰를 내걸었다.",
        choices: [
            {
                text: "의뢰를 받고 소탕을 나선다.",
                roll: {
                    stat: "combat",
                    difficulty: 9
                },
                success: {
                    result: "마물들을 소탕하고 무역로를 다시 뚫었다. 인근 마을에서 당신을 환영했다.",
                    effects: { asset: 2, fame: 2 }
                },
                failure: {
                    result: "둥지를 틀고 점거한 마물들을 몰아내기는 무리였다. 의뢰는 다른 모험가에게 넘어갔다.",
                    effects: { hp: -6, fame: -1 }
                }
            },
            {
                text: "의뢰를 거절한다.",
                result: "당신은 이번 의뢰에 별다른 관심을 보이지 않고 지나쳤다."
            }
        ]
    },
    {
        id: "event_005",
        progress: 1,
        title: "로 스트룸 토벌",
        category: "의뢰",
        spawnChance: 60,
        text: "조류형 마물 '로 스트룸'이 둥지를 틀고 인근 마을을 습격한다. 모험가 협회에서 토벌 의뢰를 내걸었다.",
        choices: [
            {
                text: "의뢰를 받고 토벌에 나선다.",
                roll: {
                    stat: "combat",
                    difficulty: 14
                },
                success: {
                    result: "둥지를 찾아가 로 스트룸을 떨구었다. 조금 다쳤지만 결과는 성공적이었다.",
                    effects: { asset: 3, fame: 1, hp: -3, weaponMastery: 3 }
                },
                failure: {
                    result: "마물이 너무 강했다. 후퇴하고 의뢰를 포기했지만 전투 경험은 앞으로 도움이 될 것이다.",
                    effects: { hp: -10, fame: -1, combat: 1 }
                }
            },
            {
                text: "의뢰를 거절한다.",
                result: "당신은 이번 의뢰에 별다른 관심을 보이지 않고 지나쳤다."
            }
        ]
    },
    {
        id: "event_006",
        progress: 1,
        title: "취객",
        category: "조우",
        eventSeenExclusion: "event_006",
        spawnChance: 20,
        traitExclusion: "원탁의 기사와 만남",
        text: `모험 중 방문한 여관에서, 잔뜩 취한 취객을 만났다. 헝클어진 금발의 그녀가 자신의 활을 당신에게 보여준다.
   
  "내가, 응? 취한 상태에서도 활솜씨론 져본적이 없거든. 술 한 병 사주면 보여줄 수도 있는데... 헤헤."`,
        choices: [
            {
                text: "술을 한 병 사준다.",
                result: `"에헤헤, 역시 궁금했지?"
       
      그녀는 정말로 취한 상태에서 연달아 세 발을 과녁 중앙에 꽂았다. 화살 위에 화살이 꽂혔다.
       
      하지만 당신은 밤을 새도록 그녀의 술주정을 받아줘야 했다.`,
                effects: { asset: -1, fame: 1, traitsAdd: "원탁의 기사와 만남" }
            },
            {
                text: "적당히 호응해주고 흘려보낸다.",
                result: `"아니이, 내가 그래서 그 때...!" 
      그녀는 당신이 대충 맞장구를 쳐주자 쉬지 않고 이야기를 하다가 테이블에서 그대로 잠들었다.`,
                effects: { traitsAdd: "원탁의 기사와 만남" }
            },
            {
                text: "관심이 없다고 한다.",
                result: `"에, 정말?"
       
      그녀는 실망한듯 보인다. 하지만 저런 취객은 피하는 게 상책이다.`,
            }
        ]
    },
    {
        id: "event_007",
        progress: 1,
        eventSeenExclusion : "event_007",
        title: "노병",
        category: "조우",
        spawnChance: 30,
        text: `늙은 모험가와 마주쳤다. 행색은 초라하고 검은 무뎌졌지만 눈빛은 여전히 날카롭다.
   
  그가 말을 걸었다.
  "자네, 내 검에 관심이 있나? 술 한 병 사주면 검 맞대는 법 정도는 전수해줄 수도 있다만. 끌끌."`,
        choices: [
            {
                text: "대련을 요청한다.",
                result: `"딱 살아있는 눈빛이군."
       
       그와 몇 수를 겨뤘다. 결국 당신의 무기가 손에서 떨어졌지만 감각은 익은 것 같다.`,
                effects: { asset: -1, combat: 2, weaponMastery: 3 }
            },
            {
                text: "관심이 없다.",
                result: `"그거 아쉽구만."
       
       노인은 터벅터벅 제 길을 걸어갔다.`,
            }
        ]
    },
    {
        id: "event_008",
        statRequirement: { hp: { max: 75 } },
        title: "회복",
        category: "일상",
        spawnChance: 90,
        text: "모험을 반복하다 보면 피로와 상처가 누적되어 회복이 필요할 때가 온다.",
        choices: [
            {
                text: "전문 치료원에서 치료를 받는다.",
                statRequirement: { asset: 20 },
                result: "지갑은 얇아졌어도, 몸에 활기가 돌았다.",
                effects: { asset: -20, hp: 40, combat: 1 }
            },
            {
                text: "효과 좋은 약을 산다.",
                statRequirement: { asset: 12 },
                result: "비싼 약은 제 값을 했다.",
                effects: { asset: -12, hp: 25 }
            },
            {
                text: "집에서 휴식을 취한다.",
                result: "좀 자면 나을 것이다.",
                effects: { hp: 15 }
            }
        ]
    },
    {
        id: "event_009",
        progress: { min: 1, max: 2 },
        title: "신성교의 수녀",
        category: "조우",
        spawnChance: 40,
        traitExclusion: "신성교 신도",
        text: `모험 중 머물던 마을에서 수녀를 만났다. 그녀는 자신을 신성교의 신도라 소개했다.`,
        choices: [
            {
                text: "봉사에 감사하다고 한다.",
                result: "그녀는 기뻐하며 신성교에 관한 여러 이야기를 해주었다.",
                effects: { fame: 1 }
            },
            {
                text: "축복을 받고 싶다고 한다.",
                result: "그녀는 당신을 축복해주었다. 축복하는데 단검을... 꺼낸 이유는 묻지 말자.",
                effects: { hp: 15 }
            },
            {
                text: "신성교를 따르고 싶다고 한다.",
                statRequirement: { fame: 5 },
                result: "그녀는 기뻐하며 당신을 교회로 데려갔고, 세례를 받았다.",
                effects: { traitsAdd: "신성교 신도", fame: 2 }
            }
        ]
    },
    {
        id: "event_010",
        progress: 1,
        title: "마물 사냥",
        category: "의뢰",
        spawnChance: 70,
        factionSpawnMultiplier: {hunter_guild: 0.5},
        text: "모험가 협회에서 내건 마물을 사냥해서 소재를 구해오는 의뢰다.",
        choices: [
            {
                text: "의뢰를 받고 사냥에 나선다.",
                roll: {
                    stat: "combat",
                    difficulty: 12
                },
                success: {
                    result: "어렵지 않게 마물을 사냥하고 의뢰 목표물을 모아왔다.",
                    effects: { asset: 2, fame: 2, combat: 1, weaponMastery: 2 }
                },
                failure: {
                    result: "마물이 생각보다 강했다. 소재는 모았지만 부상을 입었다.",
                    effects: { hp: -8, fame: 1, asset: 2, combat: 1, weaponMastery: 2 }
                }
            },
            {
                text: "의뢰를 거절한다.",
                result: "당신은 이번 의뢰에 별다른 관심을 보이지 않고 지나쳤다."
            }
        ]
    },
    {
        id: "event_011",
        progress: 1,
        title: "재료 운송",
        category: "의뢰",
        spawnChance: 70,
        factionSpawnMultiplier: {hunter_guild: 0.5, adventurer: 1.5, tetra: 0.5},
        text: "모험가 협회에서 내건 특정 물품을 무사히 운송하는 의뢰다. 운송하는 경로에 산적이 출몰한다는 소문이 있다.",
        choices: [
            {
                text: "의뢰를 수주한다.",
                randomOutcomes: [
                    {
                        weight: 60,
                        result: "무사히 물품을 운송하고 보수를 받았다.",
                        effects: { asset: 1, fame: 1 }
                    },
                    {
                        weight: 30,
                        result: "운송 도중 산적과 마주쳐 싸워야 했다. 시간이 조금 지연됐지만 운송은 마쳤다.",
                        effects: { asset: 1, hp: -3 }
                    },
                    {
                        weight: 10,
                        result: "운송 도중 산적과 마주쳐 물품을 빼앗겼다.",
                        effects: { fame: -3, hp: -4 }
                    }
                ]
            },
            {
                text: "의뢰를 거절한다.",
                result: "당신은 이번 의뢰에 별다른 관심을 보이지 않고 지나쳤다."
            }
        ]
    },
    {
        id: "event_012",
        progress: 1,
        title: "약초 채집",
        category: "의뢰",
        spawnChance: 70,
        factionSpawnMultiplier: {hunter_guild: 0.5, adventurer: 1.5, tetra: 0.5},
        text: "모험가 협회에서 내건 특정 지역에서만 나는 약초를 채집하는 의뢰다. 깊은 곳까지 들어가면 약초를 많이 찾을 수 있지만 마물과 마주칠 수 있다고 한다.",
        choices: [
            {
                text: "의뢰를 받고 안전한 지역에서 약초를 채집한다.",
                result: "안전한 지역에서 약초를 채집했다. 많이 구하진 못했지만 적당한 보상을 받았다.",
                effects: { asset: 2, fame: 1 }
            },
            {
                text: "깊은 곳까지 들어가 많은 약초를 구해온다.",
                randomOutcomes: [
                    {
                        weight: 60,
                        result: "깊은 곳까지 들어가자 정말 약초를 가득 구할 수 있었다. 빠르게 약초를 쓸어담고 복귀했다.",
                        effects: { asset: 4, fame: 1 }
                    },
                    {
                        weight: 30,
                        result: "약초를 채집하다가 마물 무리와 만나 전투해야 했다. 그래도 약초는 꽤나 구했다.",
                        effects: { asset: 3, fame: 1, combat: 1, hp: -5 }
                    },
                    {
                        weight: 10,
                        result: "강한 마물을 만나 약초를 모으던 자루를 버리고 도망가야 했다.",
                        effects: { fame: -1, hp: -10 }
                    }
                ]
            },
            {
                text: "의뢰를 거절한다.",
                result: "당신은 이번 의뢰에 별다른 관심을 보이지 않고 지나쳤다."
            }
        ]
    },
    {
        id: "event_013",
        progress: { min: 1, max: 2 },
        statRequirement: { hp: { max: 80 } },
        title: "수상한 약사",
        category: "조우",
        spawnChance: 50,
        text: "골목에서 수상한 차림의 남성을 만났다. 그는 자신이 약사라고 소개하며 물품들을 보여준다.",
        choices: [
            {
                text: "치료제를 하나 산다.",
                statRequirement: { asset: 5 },
                result: "그의 약은 어딘가 수상했지만 효과는 확실했다.",
                effects: { hp: 12, asset: -5 }
            },
            {
                text: "강화제를 하나 산다.",
                statRequirement: { asset: 5 },
                result: "그의 약은 어딘가 수상했지만 효과는 확실했다.",
                effects: { combat: 4, asset: -5 }
            },
            {
                text: "거절한다.",
                result: "그는 아쉽다는 말을 남기고 돌아갔다.",
            }
        ]
    },
    {
        id: "event_013_lunatic",
        progress: { min: 1, max: 2 },
        title: "수상한 약사",
        category: "조우",
        spawnChance: 90,
        traitRequirement: "광기",
        text: "골목 에 서 수상한 차    림의 남성을 만났났났났났났났났다. 그는  자 신이  약사 라고 소 개하며 물품  들을 보여준 다.",
        choices: [
            {
                text: "치료제를 하나 산다.",
                statRequirement: { asset: 5 },
                result: "그의 약은 어딘가 수상했지만 효과는 확실했다.",
                effects: { hp: 4, asset: -5 }
            },
            {
                text: "강화제를 하나 산다.",
                statRequirement: { asset: 5 },
                result: "그의 약은 어딘가 수상했지만 효과는 확실했다.",
                effects: { combat: 1, asset: -5 }
            },
            {
                text: "그의 머리통을 먹는다.",
                statRequirement: { asset: 5 },
                result: "그 는 어딘가 수상했 만  확실했다.",
                effects: { hp: -10, fame: -15 }
            }
        ]
    },
    {
        id: "event_014",
        progress: { min: 1, max: 2 },
        title: "장비 상점",
        category: "일상",
        spawnChance: 75,
        statRequirement: { asset: 18 },
        text: "거리에서 발견한 모험가 상점에 진열된 장비들이 눈에 들어온다. 당신은 지금 쥔 장비와 비교해본다.",
        choices: [
            {
                text: "고급 무기를 구매한다.",
                statRequirement: { asset: 18 },
                result: "비싼 무기를 구매했다.",
                effects: { asset: -18, weaponRandom: [
                    "heavy_mace",
                    "long_spear",
                    "enchanted_rifle",
                    "grimoire"
                ] }
            },
            {
                text: "일반 무기를 구매한다.",
                statRequirement: { asset: 10 },
                result: "새로운 무기를 구매했다..",
                effects: { asset: -10, weaponRandom: [
                    "iron_sword",
                    "war_hammer",
                    "halberd",
                    "hunter_bow",
                    "arcane_staff"
                ] }
            },
            {
                text: "지금 장비를 손본다.",
                statRequirement: { asset: 7 },
                result: "아직은 새로운 장비를 구할 필요까진 없다. 기존의 장비를 수선하고 손봤다.",
                effects: { combat: 2, asset: -7 }
            },
            {
                text: "그냥 지나친다.",
                result: "지금으로도 충분하다.",
            }
        ]
    },
    {
        id: "event_015",
        statRequirement: { hp: { max: 80 } },
        title: "기도 시간",
        category: "일상",
        spawnChance: 77,
        traitRequirement: "신성교 신도",
        text: "정기적으로 교회에서 기도하는 시간이다.",
        choices: [
            {
                text: "신성께 기도를 드린다.",
                result: "마음이 편안해졌다.",
                effects: { hp: 10, fame: 1 }
            }
        ]
    },
    {
        id: "event_016",
        progress: 1,
        title: "던전과 보상",
        category: "모험",
        spawnChance: 65,
        factionSpawnMultiplier: {adventurer: 1.5, tetra: 0.5},
        text: `당신은 대륙의 던전을 탐사했다. 그럭저럭 쓸만한 몬스터 소재를 챙겼지만, 아직 배낭에는 공간이 남는다.
   
당신은 더 깊은 곳으로 들어갈까 고민한다.`,
        choices: [
            {
                text: "더 깊은 곳을 탐사한다.",
                randomOutcomes: [
                    {
                        weight: 50,
                        result: "던전 깊은 곳에서 값비싼 아티펙트를 구했다.",
                        effects: { asset: 6, hp: -3 }
                    },
                    {
                        weight: 50,
                        result: "부상만 늘게 됐다.",
                        effects: { asset: 3, hp: -7 }
                    }
                ]
            },
            {
                text: "만족하고 돌아간다.",
                result: "위험을 감수할 필요는 없다.",
                effects: { asset: 2 }
            }
        ]
    },
    {
        id: "event_017",
        title: "수상한 부적 상인",
        category: "조우",
        traitExclusion: ["달의 부적", "불사의 부적"],
        statRequirement: { asset: 12 },
        spawnChance: 20,
        progress: { min: 1, max: 3 },
        text: "당신은 수상한 모습의 상인을 만났다. 상인은 진귀한 부적을 판다고 한다. 그는 제발 물품을 사 달라고 간청한다.",
        choices: [
            {
                text: "달 모양 부적을 산다.",
                statRequirement: { asset: 12 },
                result: "그는 웃는지 흐느끼는지 모를 표정으로 부적을 건넸다. 보름달 모양 부적을 받았다.",
                effects: { asset: -12, traitsAdd: "달의 부적" }
            },
            {
                text: "해골 모양 부적을 산다.",
                statRequirement: { asset: 12 },
                result: "그는 웃는지 흐느끼는지 모를 표정으로 부적을 건넸다. 해골 모양 부적을 받았다.",
                effects: { asset: -12, traitsAdd: "불사의 부적" }
            },
            {
                text: "재단에 보고한다.",
                factionRequirement:"tetra",
                result: "당신은 일단 거절한 후 그를 추적하여 재단에 보고했다. 얼마 후 재단에서 그의 물품들을 수거해갔다는 답변이 돌아왔다.",
                effects: { asset:10, fame:3 }
            },
            {
                text: "거절한다.",
                result: "당신은 그의 수상한 상품에 관심이 없었다.",
            }
        ]
    },
    {
        id: "event_018",
        title: "달의 목소리",
        category: "특수",
        traitRequirement: "달의 부적",
        spawnChance: 100,
        text: "당신이 전에 구매했던 달 모양 부적에서 자꾸만 목소리가 들려온다. 당신은 그 목소리의 주인을 모르지만 어딘가 그리운 목소리다.",
        choices: [
            {
                text: "목소리를 듣는다.",
                randomOutcomes: [
                    { weight: 70, result: "목소리는 밤새도록 속삭였다. 이제 다른 목소리는 잘 들리지 않는다.", effects: { hp: -10, fame: -5, combat: 5 } },
                    { weight: 30, result: "목소리를 거부할 수 없었다.", effects: { hp: 100, combat: 8, traitsRemove: "달의 부적", traitsAdd: "광기" } }
                ]
            },
            { text: "애써 무시한다.", result: "당신은 귀를 막았다. 의미는 없었지만.", effects: { hp: -5 } },
            { text: "달을 받아들인다.", result: "당신은 마침내 달을 받아들였다.", effects: { hp: 100, combat: 8, traitsRemove: "달의 부적", traitsAdd: "광기" } },
            {
                text: "재단에 현상을 보고한다.",
                factionRequirement:"tetra",
                result: "재단은 부적을 당신으로부터 격리한 후 한동안 안정을 취하라는 지시를 내렸다.",
                effects: { traitsRemove: "달의 부적" }
            },
        ]
    },
    {
        id: "event_019",
        title: "정식 자격",
        category: "전직",
        spawnChance: 80,
        traitRequirement: "떠돌이",
        factionGroupExclusion: "profession",
        progress: { min: 1, max: 3 },
        text: "떠돌이로 모험을 계속하던 중, 길드와 모험가의 모집 공고가 눈에 들어왔다. 어느 쪽이든 기관에서 정식 자격을 얻는다면 보다 전문적인 의뢰를 받게될 것이다.",
        choices: [
            { text: "길드의 헌터에 지원한다.", result: "당신은 이제 헌터가 되었다. 생태와 인간을 지키기 위해 다짐했다.", effects: { fame: 1, factionsAdd: "hunter_guild", traitsRemove: "떠돌이" } },
            { text: "협희의 모험가에 지원한다.", result: "당신은 모험가에 가입했다. 수많은 모험이 당신을 기다릴 것이다.", effects: { fame: 1, factionsAdd: "adventurer", traitsRemove: "떠돌이"  } },
            { text: "무시한다.", result: "당장은 어딘가에 속할 생각은 없다." }
        ]
    },
    {
        id: "event_020",
        progress: 1,
        title: "길드의 자원 채집 퀘스트",
        category: "의뢰",
        spawnChance: 40,
        factionSpawnMultiplier: {hunter_guild: 1.5, adventurer: 0.5, tetra: 0.5},
        text: "길드에서 특정 지역의 자원을 모아오는 퀘스트를 내걸었다.",
        choices: [
            {
                text: "의뢰를 받고 채집에 나선다.",
                randomOutcomes: [
                    { weight: 70, result: "무사히 의뢰한 채집품을 구해왔다.", effects: {asset: 2, fame: 2 } },
                    {  weight: 30, result: "자원이 무더기로 가득한 곳을 발견했다. 짐을 가득 채워 돌아왔다.", effects: {asset: 4, fame: 2 } }
                ]
            },
            {
                text: "의뢰를 무시한다.",
                result: "당신은 이번 의뢰에 별다른 관심을 보이지 않고 지나쳤다."
            }
        ]
    },
    {
        id: "event_021",
        progress: { min:1, max:3 },
        title: "테트라 채용 공고",
        category: "전직",
        spawnChance: 50,
        factionGroupExclusion: "profession",
        progress: { min: 1, max: 4 },
        statRequirement: { fame: 5, combat: 5 },
        text: "이변관리재단 테트라에서 공개채용중이라는 전단지가 눈에 들어온다.",
        choices: [
            { text: "테트라재단 입사 지원서를 넣는다.", result: "며칠 뒤 합격 통지가 돌아왔다. 당신은 이제 테트라재단 관리직이라 적힌 사원증을 챙겨다니게 됐다.", effects: { fame: 1, factionsAdd: "tetra" } },
            { text: "무시한다.", result: "당장은 이런 곳에는 관심이 없었다." }
        ]
    },
    {
        id: "event_022",
        progress: 1,
        title: "토벌 퀘스트 : 도스쟈그라스",
        category: "의뢰",
        spawnChance: 70,
        checkFactionRequirement : "hunter_guild",
        text: `길드에서 중형 몬스터 도스쟈그라스를 토벌하는 퀘스트를 내걸었다.
        
[쟈그라스 무리를 통솔하는 리더. 식욕이 왕성해, 배가 고프면 강한 상대라도 가차없이 덮친다.]`,
        choices: [
            {
                text: "의뢰를 받고 토벌에 나선다.",
                roll: {
                    stat: "combat",
                    difficulty: 13
                },
                success: {
                    result: "토벌은 성공적이었다. 몬스터를 물리치고 보수를 받았다.",
                    effects: { asset: 2, fame: 1, combat: 1, hp: -4, weaponMastery: 5 }
                },
                failure: {
                    result: "몬스터를 토벌했지만, 부상이 적지 않았다.",
                    effects: { asset: 2, combat: 1, hp: -10, weaponMastery: 5 }
                }
            },
            {
                text: "의뢰를 무시한다.",
                result: "당신은 이번 의뢰에 별다른 관심을 보이지 않고 지나쳤다."
            }
        ]
    },
     {
        id: "event_023",
        progress: 1,
        title: "몬스터 서식지 정찰",
        category: "의뢰",
        spawnChance: 80,
        checkFactionRequirement : "hunter_guild",
        text: "헌터 길드에서 몬스터가 서식하는 지역을 정찰하는 의뢰를 내걸었다.",
        choices: [
            {
                text: "의뢰를 받고 가볍게 정찰에 나선다.",
                result: "당신은 정찰한 내용을 보고했고 길드는 적당한 보수를 줬다.",
                effects: { asset: 2 }
            },
            {
                text: "의뢰를 받고 깊게 정찰에 나선다.",
                roll: {
                    stat: "combat",
                    difficulty: 11
                },
                success: {
                    result: "정찰 중 위험한 몬스터를 만났다. 몬스터를 토벌하고 추가 수익이 있었다.",
                    effects: { asset: 3, combat: 1, hp: -4, weaponMastery: 3 }
                },
                failure: {
                    result: "정찰 중 몬스터에게 기습당해 빠져나왔다. 그래도 정찰한 내용을 보고하여 보수를 받았다.",
                    effects: { asset: 2, hp: -8 }
                }
            },
            {
                text: "의뢰를 무시한다.",
                result: "당신은 이번 의뢰에 별다른 관심을 보이지 않고 지나쳤다."
            }
        ]
    },
     {
        id: "event_024",
        progress: { max: 2 },
        title: "토벌 퀘스트 : 푸케푸케",
        category: "의뢰",
        spawnChance: 80,
        checkFactionRequirement : "hunter_guild",
        text: `헌터 길드에서 푸케푸케 토벌 퀘스트를 내걸었다.
        
[체내에 독액을 가진 조룡종. 펑펑호두 등의 식물을 먹어 입안이나 꼬리에 축적하는 성질이 있으며 독액이 섞인 강력한 독 브레스를 뿜는다.]`,
        choices: [
            {
                text: "의뢰를 받고 토벌에 나선다.",
                roll: {
                    stat: "combat",
                    difficulty: 16
                },
                success: {
                    result: "토벌은 성공적이었다. 몬스터를 물리치고 보수를 받았다.",
                    effects: { asset: 4, fame: 1, combat: 1, hp: -5, weaponMastery: 4 }
                },
                failure: {
                    result: "몬스터를 토벌했지만, 부상이 적지 않았다.",
                    effects: { asset: 4, combat: 1, hp: -13, weaponMastery: 4 }
                }
            },
            {
                text: "의뢰를 무시한다.",
                result: "당신은 이번 의뢰에 별다른 관심을 보이지 않고 지나쳤다."
            }
        ]
    },
     {
        id: "event_025",
        progress: 1,
        title: "갑작스러운 폭우",
        category: "돌발",
        spawnChance: 25,
        statRequirement: { asset: 6, hp: 15 },
        text: "먼 곳에서 돌아가던 길, 갑작스럽게 폭우가 내리기 시작한다. 당신은 마차를 빌릴까 하지만, 이런 날씨에 마차는 더 많은 금액을 요구했다.",
        choices: [
            {
                text: "비싼 돈을 들여 마차를 타고 돌아간다.",
                statRequirement: { asset : 6 },
                result: "예상 외의 지출을 감수해야 했지만 안전하게 돌아갔다.",
                effects: { asset: -5 }
            },
            {
                text: "직접 폭우 속을 헤쳐 걸어간다.",
                result: "지출을 면했지만 돌아가는 길은 험했다. 이후 당신은 며칠간 감기를 앓았다.",
                effects: { hp: -5 }
            }
        ]
    },
     {
        id: "event_026",
        progress: 1,
        title: "도적 무리",
        category: "돌발",
        spawnChance: 30,
        statRequirement: { asset: 8, hp: 20 },
        text: "마을로 돌아가려던 중 도적 무리가 나타났다. 그들은 단순히 아무나 습격한 것이 아니라 당신을 노리고 있던듯하다.",
        choices: [
            {
                text: "돈을 주고 지나간다.",
                statRequirement: { asset : 8 },
                result: "도적들은 셈이 빨라서 좋다며 당신의 어깨를 툭 치곤, 킬킬 웃으며 돌아갔다.",
                effects: { asset: -8 }
            },
            {
                text: "도적을 해치운다.",
                roll: {
                    stat: "combat",
                    difficulty: 12
                },
                success: {
                    result: "그들의 우두머리로 보이는 자를 단숨에 쓰러뜨리자 도적들은 혼비백산하며 흩어졌다. 당신은 도적이 떨구고 간 자루를 주웠다.",
                    effects: { asset: 3, fame: 1 }
                },
                failure: {
                    result: "쪽수가 너무 많았다. 당신은 결국 지갑을 내주고 빠져나왔다.",
                    effects: { asset: -8, hp: -11 }
                }
            }
        ]
    },
     {
        id: "event_027",
        progress: 2,
        title: "희귀한 약초",
        category: "발견",
        spawnChance: 24,
        factionSpawnMultiplier: {tetra: 0.5},
        text: "모험 중 희귀한 약초를 발견했다. 건강과 기력에 뛰어난 효과가 있다고 알려진 약초다.",
        choices: [
            {
                text: "약초로 약을 지어 먹는다.",
                result: "약효에 대한 소문의 내용이 정말이었다. 당신은 몸에 활기가 도는 것을 느꼈다.",
                effects: { hp: 12, combat: 2 }
            },
            {
                text: "약초를 판다.",
                result: "희귀한 약초는 그 이름값을 하며 비싸게 팔렸다.",
                effects: { asset: 8 }
            }
        ]
    },
     {
        id: "event_028",
        progress: 2,
        title: "언쟁",
        category: "조우",
        spawnChance: 50,
        checkFactionRequirement : "hunter_guild",
        text: `퀘스트를 마치고 주점에 들어와 자리를 잡은 참에, 건너편에서 고성으로 서로 삿대질을 하는 모습이 보인다.
"아니, 아니! 자고로 몬스터의 부위를 썰어내는 법이라 하면 태도로 몰아치는 것이 제일이지."
"모르는 소리! 대검의 모아베기로 몬스터의 머리를 한 번에 노린다면 일격 필살 아닌가!"
"난 에이즈야."

무언가 심오한 논의를 하는 것 같아, 잠시 멈추어 서서 듣고 있는데...
그들이 그런 당신을 보고 말을 걸었다.

"그대! 척 보아도 힘 좀 쓰는 헌터군!"
"답해보게, 가장 우수한 무기가 무엇인가!"`,
        choices: [
            {
                text: "태도가 제일이다.",
                result: `"현명하군!"
제일 앞에서 술잔을 들고 목청을 높이던 자가 껄껄 웃는다. 그는 기분이라며 당신에게 술 한 잔을 사주었다.`,
                effects: { fame: 1, hp: 5 }
            },
            {
                text: "대검이 제일이다.",
                result: `"뭘 좀 아는군 그래!"
등에 큼직한 대검을 맨 자가 마음에 든다는 듯 당신을 보고 웃으며 기분이라고 자신이 구해온 희귀한 소재를 건네주었다.`,
                effects: { fame: 1, asset: 3 }
            },
            {
                text: "랜스가 제일이다.",
                result: `"인과 관계라고 하죠.. 결과가 있으면 원인이 있는법."
"길드가 존재하는것도.. 결과가 있었기 때문에 길드라는 원인이 생긴거일수도 있을거에요..."
"무기도 그렇죠,,, 무기가 왜 나왔느냐는 다들 아실거에요..."

제일 뒤에 있던 자는 당신을 보고 흡족해했다.`,
                effects: { fame: 3 }
            },
            {
                text: "태도도, 대검도, 모두 쓰임새가 있다.",
                result: `"흐음."
세 사람은 불편한 듯 불퉁한 표정을 짓는다.
"정론이네."
"정론이지."
"우리도 그걸 모르는게 아니야..."


아무 일도 일어나지 않았다.`
            }

        ]
    },
    {
        id: "event_029",
        progress: 2,
        title: "슬라임 던전 소탕",
        category: "의뢰",
        spawnChance: 75,
        checkFactionRequirement : "adventurer",
        text: "슬라임들이 소굴을 틀어 던전이 형성됐다. 지역의 안전을 위해 던전을 소탕해야 한다.",
        choices: [
            {
                text: "의뢰를 받고 소탕에 나선다.",
                roll: {
                    stat: "combat",
                    difficulty: 33
                },
                success: {
                    result: "성공적으로 슬라임들을 소탕하고 지역을 정화했다.",
                    effects: { asset: 5, fame: 1, combat: 1, hp: -6, weaponMastery: 3 }
                },
                failure: {
                    result: "슬라임들은 예상보다 끈질겼다. 던전을 완전히 소탕하지 못했다.",
                    effects: { asset: 2, combat: 1, hp: -9, weaponMastery: 1 }
                }
            },
            {
                text: "파티를 꾸려 소탕에 나선다.",
                statRequirement: { fame : 11 },
                roll: {
                    stat: "combat",
                    difficulty: 28
                },
                success: {
                    result: "파티를 모집하자 당신의 명성을 들은 모험가들이 모였다. 성공적으로 슬라임들을 소탕하고 지역을 정화했다.",
                    effects: { asset: 3, fame: 3, combat: 1, hp: -3, weaponMastery: 2 }
                },
                failure: {
                    result: "슬라임들은 예상보다 끈질겼다. 파티를 꾸렸음에도 던전을 완전히 소탕하지 못했다.",
                    effects: { asset: 1, combat: 1, hp: -7, fame: -2, weaponMastery: 1 }
                }
            },
            {
                text: "의뢰를 무시한다.",
                result: "당신은 이번 의뢰에 별다른 관심을 보이지 않고 지나쳤다."
            }
        ]
    },
    {
        id: "event_030",
        progress: 2,
        title: "벌레 떼",
        category: "의뢰",
        spawnChance: 75,
        checkFactionRequirement : "adventurer",
        text: "벌레형 마물 무리가 나타났다. 어마어마한 수로 곡식을 먹어치우고 사람들을 공격하고 다니자 모험가 협회에 의해 토벌 의뢰가 내걸렸다.",
        choices: [
            {
                text: "의뢰를 받고 퇴치하러 나선다.",
                roll: {
                    stat: "combat",
                    difficulty: 30
                },
                success: {
                    result: "벌레 떼를 모조리 물리쳤다. 다시 상대하고 싶지는 않았다.",
                    effects: { asset: 5, fame: 2, combat: 1, hp: -2, weaponMastery: 2 }
                },
                failure: {
                    result: "벌레들은 수가 너무 많고 질겼다. 당신은 벌레형 마물을 다시 상대할 생각은 접었다.",
                    effects: { combat: 1, hp: -8 }
                }
            },
            {
                text: "의뢰를 무시한다.",
                result: "당신은 이번 의뢰에 별다른 관심을 보이지 않고 지나쳤다."
            }
        ]
    },
        {
        id: "event_031",
        progress: 2,
        title: "덫에 걸린 토끼",
        category: "조우",
        spawnChance: 30,
        eventSeenExclusion: "event_031",
        text: "숲에서 덫에 다리가 걸린 토끼를 발견했다.",
        choices: [
            {
                text: "덫에서 풀어준다.",
                result: "토끼를 덫에서 풀어주자 토끼는 잠시간 당신을 올려다보더니 이내 절뚝거리는 다리로 뛰어 숲 속으로 사라졌다.",
                effects: { eventFlagsAdd: "rabbit01"}
            },
            {
                text: "숨을 끊어 잡아간다.",
                result: "토끼는 질 좋은 가죽과 고기로 팔렸다.",
                effects: { asset: 2, eventFlagsAdd: "rabbit02"}
            },
            {
                text: "무시한다.",
                result: "당신은 별다른 관심을 가지지 않았다.",
            }
        ]
    },
        {
        id: "event_032",
        progress: 2,
        title: "떠밀려온 상자",
        category: "발견",
        spawnChance: 40,
        text: "해변을 걷던 중, 해변가에서 따개비 붙은 상자를 발견했다. 어디선다 파도에 떠밀려온듯하다.",
        choices: [
            {
                text: "상자를 열어본다.",
                randomOutcomes: [
                    {
                        weight: 45,
                        result: "상자를 까보자 값진 패물들이 제법 있었다.",
                        effects: { asset: 8 }
                    },
                    {
                        weight: 45,
                        result: "상자에는 사용할 수 있는 무기가 들어있었다.",
                        effects: {weaponRandom: [
                                    "iron_sword",
                                    "war_hammer",
                                    "halberd",
                                    "hunter_bow",
                                    "arcane_staff",
                                    "enchanted_rifle",
                                    "long_spear"
                                ] }
                    },
                    {
                        weight: 45,
                        result: "썩은 생선뿐이었다.",
                    }
                ]
            },
            {
                text: "무시한다.",
                result: "당신은 모르는 물건은 건드리지 않기로 했다.",
            }
        ]
    },
    {
        id: "event_033",
        progress: 2,
        title: "토벌 퀘스트 : 도스기르오스",
        category: "의뢰",
        spawnChance: 75,
        checkFactionRequirement : "hunter_guild",
        text: `독기의 골짜기에서 도스기르오스를 토벌하는 퀘스트다.

[육산호의 대지에서 떨어지는 사냥감을 찾아 기르오스를 거느리며 배회하는 몬스터. 커다란 이빨의 마비 독으로 사냥감을 덮친다.]`,
        choices: [
            {
                text: "의뢰를 받고 토벌하러 나선다.",
                roll: {
                    stat: "combat",
                    difficulty: 33
                },
                success: {
                    result: "몇 차례의 교전 끝에 성공적으로 도스기르오스를 토벌했다.",
                    effects: { asset: 6, fame: 2, combat: 2, hp: -6, weaponMastery: 4 }
                },
                failure: {
                    result: "도스기르오스를 토벌했지만 중독으로 적지 않은 피해를 입었다.",
                    effects: { asset: 6, combat: 1, hp: -12, weaponMastery: 2 }
                }
            },
            {
                text: "의뢰를 무시한다.",
                result: "당신은 이번 의뢰에 별다른 관심을 보이지 않고 지나쳤다."
            }
        ]
    },
    {
        id: "event_034",
        progress: { min: 1, max: 2 },
        title: "헌터의 장비",
        category: "일상",
        spawnChance: 40,
        statRequirement: { asset: 26 },
        checkFactionRequirement : "hunter_guild",
        text: "헌터로 생활하다보면 하나의 무기만이 아니라 다양한 무기를 쓸 상황이 온다. 당신은 새로운 무기의 구매를 고민한다.",
        choices: [
            {
                text: "헌터식 태도를 구매한다.",
                statRequirement: { asset: 26 },
                result: "헌터들이 사용하는 태도를 구매했다.",
                effects: { asset: -26, weaponsAdd: "hunter_long_sword" }
            },
            {
                text: "헌터식 해머를 구매한다.",
                statRequirement: { asset: 26 },
                result: "헌터들이 사용하는 해머를 구매했다.",
                effects: { asset: -26, weaponsAdd: "hunter_hammer" }
            },
            {
                text: "헌터식 랜스를 구매한다.",
                statRequirement: { asset: 26 },
                result: "헌터들이 사용하는 랜스를 구매했다.",
                effects: { asset: -26, weaponsAdd: "hunter_lance" }
            },
            {
                text: "그냥 지나친다.",
                result: "지금으로도 충분하다.",
            }
        ]
    },
    {
        id: "event_035",
        progress: 2,
        title: "수련하는 헌터들",
        category: "조우",
        spawnChance: 30,
        statRequirement: { fame: 18 },
        checkFactionRequirement : "hunter_guild",
        text: "헌터에게 무기술은 자존심이다. 무기술을 단련하는 헌터들의 모임에서 당신을 초대했다.",
        choices: [
            {
                text: "함께 수련한다.",
                result: "서로의 무기를 맞대고 노하우를 공유하며 오래도록 무기술을 단련했다.",
                effects: { weaponMastery : 5, combat: 2, fame: 1 }
            },
            {
                text: "헌터들과 친목을 다진다.",
                result: "헌터들과 서로의 무기에 대한 이야기를 늘여놓으며 친목을 다졌다.",
                effects: { fame : 4 }
            },
            {
                text: "거절한다.",
                result: "당신은 바쁘다며 정중히 사양했다.",
            }
        ]
    },
    {
        id: "event_036",
        progress: { min: 2, max: 3 },
        title: "이름 없는 유적",
        category: "발견",
        spawnChance: 1,
        factionSpawnMultiplier: {hunter_guild: 1.5},
        text: "야생 구역을 탐사하던 도중 정체불명의 버려진 건물을 발견했다.",
        choices: [
            {
                text: "건물을 탐사해본다.",
                result: "건물에서 버려진 무기를 발견했다. 알 수 없는 기술로 만들어진 신비한 무기였다.", effects: { weaponRandom:["nameless_sword","nameless_gun"], traitsAdd:"이름 없는 일족의 유물을 발견함" } 
            },
            {
                text: "지나친다.",
                result: "당신은 버려진 건물에 그다지 관심을 가지지 않았다.",
            }
        ]
    },
    {
        id: "event_037",
        progress: 2,
        title: "토벌 퀘스트 : 디아블로스",
        category: "의뢰",
        spawnChance: 75,
        checkFactionRequirement : "hunter_guild",
        text: `디아블로스를 토벌하는 퀘스트가 내걸렸다.

[사막의 폭군으로 두려움 받는 비룡. 영역에 대한 집착이 매우 강해 영역을 침범하는 자에게는 이상할 정도의 공격성을 보인다. 또, 자주 모래 속으로 파고 들기 때문인지 청각이 매우 발달하여 소리에 매우 민감하게 반응한다. 주식은 선인장. 별명은 각룡.]`,
        choices: [
            {
                text: "의뢰를 받고 토벌하러 나선다.",
                roll: {
                    stat: "combat",
                    difficulty: 33
                },
                success: {
                    result: "모래를 잔뜩 뒤집어써가며 성공적으로 디아블로스를 토벌했다.",
                    effects: { asset: 7, fame: 1, combat: 2, hp: -7, weaponMastery: 2 }
                },
                failure: {
                    result: "디아블로스를 토벌했지만 부상이 적지 않았다.",
                    effects: { asset: 7, combat: 1, hp: -14, weaponMastery: 3 }
                }
            },
            {
                text: "의뢰를 무시한다.",
                result: "당신은 이번 의뢰에 별다른 관심을 보이지 않고 지나쳤다."
            }
        ]
    },
        {
        id: "event_038",
        progress: 1,
        title: "기이한 마을 조사",
        category: "의뢰",
        spawnChance: 50,
        checkFactionRequirement : "tetra",
        text: "집단적으로 같은 환각을 보는 마을이 있다는 보고에 재단에서 당신을 조사원으로 파견했다.",
        choices: [
            {
                text: "마을을 조사한다.",
                randomOutcomes: [
                {weight: 50, result: "마을에선 별다른 이상을 발견하지 못했다. 상부는 일단 사건을 보류했다.",
                effects: { asset: 2 }},
                {weight: 50,result: "마을의 우물에서 기이한 우상을 발견했다. 상부는 물품을 수거했고 이후 이 건은 당신의 실적으로 들어갔다.",
                effects: { asset: 4, fame: 2 }}
                ]
            },
            {
                text: "사람들을 조사한다.",
                randomOutcomes: [
                {weight: 70,result: "사람들에게선 별다른 이상을 발견하지 못했다. 상부는 일단 사건을 보류했다.",
                effects: { asset: 2 }},
                {weight: 30,result: "사람들은 공통적으로 마을의 우물에 대해 이야기했다. 우물을 조사하자 우물 속에서 기이한 우상을 발견했다. 상부는 물품을 수거했고 이후 이 건은 당신의 실적으로 들어갔다.",
                effects: { asset: 8, fame: 3 }}
                ]
            }
        ]
    },
    {
        id: "event_039",
        progress: { min: 2, max: 3 },
        title: "떠돌이 상인",
        category: "조우",
        spawnChance: 25,
        eventSeenExclusion: "event_039",
        statRequirement: { asset: 20 },
        factionSpawnMultiplier: {adventurer: 1.5},
        text: `길에서 두꺼운 코트를 쓴 자를 마주쳤다. 특이한 모자를 쓴 그자는 자신을 행상인이라 소개했다.
        
"어디서도 못 구하는 것들이지. 그렇고말고. 하나 사겠어? 진귀한 걸로."

그자는 허리춤의 열쇠들을 짤랑이며 특이하게 생긴 물건들을 들여놓았다.`,
        choices: [
            {
                text: "허리춤의 열쇠를 달라고 한다.",
                statRequirement: { asset: 70 },
                result: `"...이걸 사겠다고? 정말로 이것을."
                
상인은 잠시간 고민하더니 이내 거래를 결정했다.

"잘 써보라고. 보는 눈이 좋아."`,
                effects: { asset: -70, traitsAdd:"관문열쇠를 얻음" }
            },
            {
                text: "진귀한 무기를 구매한다.",
                statRequirement: { asset: 40 },
                result: `특이하게 생긴 무기를 구매했다. 상인은 표정이 변하지 않았지만 거래에 만족스러운듯 보인다.
"잘 쓰도록 해. 아깝지 않게."`,
                effects: { asset: -40, weaponRandom: [
                    "necronomicon_replica",
                    "tentacle_sword",
                    "broken_paladin_hammer"
                ] }
            },
            {
                text: "진귀한 기력 포션을 구매한다.",
                statRequirement: { asset: 20 },
                result: `특이한 색상의 포션을 구매했다. 상인은 흥얼거리며 돈을 받아갔다.
"잘 선택했어. 그렇고말고."`,
                effects: { asset: -20, hp: 40 }
            },
            {
                text: "보물지도를 구매한다.",
                statRequirement: { asset: 20 },
                result: `상인에게서 알 수 없는 보물지도를 구매했다.
                
"모험은 즐거운 법이지. 그렇고말고."`,
                effects: { asset: -20, traitsAdd:"보물지도를 얻음" }
            },
            {
                text: "사양하고 지나친다.",
                result: `당신은 정중히 사양하고 그자를 지나쳤다. 그자는 입맛을 다시듯 아쉬워한다.`,
            }
        ]
    },
    {
        id: "event_040",
        progress: { min: 2, max: 3 },
        title: "고기 굽기",
        category: "모험",
        spawnChance: 45,
        checkFactionRequirement : "hunter_guild",
        text: "헌터들과 협동으로 퀘스트를 완료한 후 캠프에서 고기를 굽기로 했다. 그런데 고기를 구우려는 헌터의 실력이 영 못미덥다.",
        choices: [
            {
                text: "대신 굽겠다고 나선다.",
                randomOutcomes: [
                    {
                        weight: 60,
                        result: "당신이 고기를 완벽하게 굽자 모두가 만족하며 당신의 실력을 칭찬했다.",
                        effects: { hp: 12, fame: 3 }
                    },
                    {
                        weight: 40,
                        result: "고기를 태워버렸다. 다른 헌터들이 당신을 못미덥게 바라봤다.",
                        effects: { fame: -2 }
                    }
                ]
            },
            {
                text: "그냥 구워준 고기를 먹는다.",
                result: "조금... 탔지만 못 먹을 건 아니었다.",
                effects: {
                    hp: 5,
                }
            }
        ]
    },
    {
        id: "event_041",
        progress: 2,
        title: "캠프에서의 야습",
        category: "돌발",
        spawnChance: 35,
        checkFactionRequirement : "hunter_guild",
        text: "퀘스트에 나갔다가 날이 저물어 캠프에서 휴식하던 중, 밖에서 위험한 몬스터가 접근한듯한 소리가 들려온다.",
        choices: [
            {
                text: "몬스터와 정면으로 맞선다.",
                roll: {
                    stat: "combat",
                    difficulty: 36
                },
                success: {
                    result: "몬스터와 정면으로 싸워서 캠프를 지켰다. 이후 길드에는 정당방위로 보고됐다.",
                    effects: { weaponMastery: 2 }
                },
                failure: {
                    result: "몬스터와 정면으로 싸워서 캠프를 지켰지만, 부상을 입어 퀘스트는 지연됐다. 이후 길드에서 몬스터에 대응한 것은 정당방위로 보고됐다.",
                    effects: { hp: -12 }
                }
            },
            {
                text: "몬스터의 주의를 돌리고 빠져나간다.",
                randomOutcomes: [
                    {
                        weight: 60,
                        result: "몬스터가 다른 곳에 주의를 돌린 사이 빠져나갔다."
                    },
                    {
                        weight: 40,
                        result: "빠져나가다가 몬스터에게 발각되어 공격받았다.",
                        effects: { hp: -8 }
                    }
                ]
            }
        ]
    },
    {
        id: "event_042",
        progress: 2,
        title: "진귀한 소재의 몬스터",
        category: "모험",
        spawnChance: 40,
        checkFactionRequirement : "hunter_guild",
        text: "자원 채집 퀘스트를 수행하던 중, 고급 소재를 가진 희귀 몬스터를 발견했다. 소재를 얻는다면 꽤나 비싼 값에 팔거나 장비를 강화하는데 쓸 수 있겠지만, 길드의 허가 없이 사적으로 몬스터를 수렵하는 것은 규정에 위반된다.",
        choices: [
            {
                text: "몬스터를 수렵해 소재를 팔고, 길드에는 정당방위로 보고한다.",
                roll: {
                    stat: "fame",
                    difficulty: 34
                },
                success: {
                    result: "몬스터를 수렵하고 소재를 챙겼다. 소재는 비싸게 팔렸다. 길드에는 몬스터에게 공격받아 정당방위로 대응했다고 보고됐지만 접수원은 어딘가 의심스러운 눈치였다.",
                    effects: { asset: 18, fame: -2 }
                },
                failure: {
                    result: "길드는 당신의 변명을 믿지 않았다.",
                    effects: { fame: -12, traitsAdd: "길드의 경고를 받음" }
                }
            },
            {
                text: "몬스터를 수렵해 소재로 장비를 강화하고, 길드에는 정당방위로 보고한다.",
                roll: {
                    stat: "fame",
                    difficulty: 34
                },
                success: {
                    result: "몬스터를 수렵하고 소재를 챙겼다. 소재는 장비의 성능을 크게 올려줬다. 길드에는 몬스터에게 공격받아 정당방위로 대응했다고 보고됐지만 접수원은 어딘가 의심스러운 눈치였다.",
                    effects: { combat: 10, fame: -2 }
                },
                failure: {
                    result: "길드는 당신의 변명을 믿지 않았다.",
                    effects: { fame: -12, traitsAdd: "길드의 경고를 받음" }
                }
            },
            {
                text: "길드의 규정과 헌터의 신념이 더욱 중요하다.",
                result:"몬스터가 떠나갈 때까지 기다렸다가 자원을 채집했다."
            }
        ]
    },
        {
        id: "event_043",
        progress: 2,
        title: "골렘 토벌 의뢰",
        category: "의뢰",
        spawnChance: 70,
        checkFactionRequirement : "adventurer",
        text: "골렘형 마물이 나타나 사람들을 위협하자 모험가 협회에서 토벌 의뢰를 내걸었다.",
        choices: [
            {
                text: "의뢰를 받고 토벌하러 나선다.",
                roll: {
                    stat: "combat",
                    difficulty: 30
                },
                success: {
                    result: "골렘의 단단한 몸체를 상대하기는 쉽지 않았지만, 당신은 무사히 해냈다.",
                    effects: { asset: 6, fame: 1, combat: 2, hp: -4, weaponMastery: 4 }
                },
                failure: {
                    result: "골렘을 토벌했지만 골렘의 육중한 공격에 꽤나 부상을 입었다.",
                    effects: { asset: 6, combat: 1, hp: -10, weaponMastery: 2 }
                }
            },
            {
                text: "의뢰를 무시한다.",
                result: "당신은 이번 의뢰에 별다른 관심을 보이지 않고 지나쳤다."
            }
        ]
    },
        {
        id: "event_044",
        progress: { min: 1, max: 2 },
        title: "훈련장",
        category: "일상",
        spawnChance: 50,
        text: "전투 훈련장에 방문했다. 어떤 훈련을 할까?",
        choices: [
            {
                text: "무기술을 단련한다.",
                result: "당신은 무기를 다루는 법을 전문적으로 단련했다.",
                effects: { weaponMastery: 4  }
            },
            {
                text: "전투 감각을 익힌다.",
                result: "당신은 훈련장의 사람들과 함께 전투 감각을 익히는 훈련을 했다.",
                effects: { combat: 2 }
            }
        ]
    },
        {
        id: "event_045",
        progress: 1,
        title: "숙련된 헌터의 조언",
        category: "일상",
        spawnChance: 35,
        eventSeenExclusion: "event_045",
        checkFactionRequirement : "hunter_guild",
        text: "퀘스트에 나섰다가 한 헌터를 만났다. 숙련자로 보이는 그는 당신의 싸움을 보고 솜씨를 눈여겨봤다며 자신에게 더 많은 것을 배워볼 것을 제안한다.",
        choices: [
            {
                text: "무기술을 알려달라고 한다.",
                result: "그는 숙련된 시범을 여럿 보이며 당신에게 무기 다루는 기초적인 노하우를 전수해주었다.",
                effects: { weaponMastery: 10, traitsAdd: "숙련된 헌터에게 배움" }
            },
            {
                text: "전투 감각을 전수해달라고 한다.",
                result: "그는 몇가지 이론을 이야기해주더니 당신을 퀘스트에 데려가 실전에서 대응하는 법을 전수해주었다.",
                effects: { combat: 5, traitsAdd: "숙련된 헌터에게 배움" }
            },
            {
                text: "몬스터의 대응법을 알려달라고 한다.",
                result: "그는 몬스터에 대한 이론과 자신만이 아는 유용한 정보들을 전수해주었다.",
                effects: { bossAttackBonus: 4, bossDefenseBonus: 4, traitsAdd: "숙련된 헌터에게 배움" }
            },
            {
                text: "사양한다.",
                result: "당신은 바쁜 일이 있어 정중히 사양했다."
            }
        ]
    },
        {
        id: "event_046",
        progress: 2,
        title: "색채 추적",
        category: "의뢰",
        spawnChance: 25,
        eventSeenExclusion: "event_046",
        checkFactionRequirement : "hunter_guild",
        text: `알 수 없는 색채에 휩싸인 동식물이 기이하게 변이된다는 소문이 있다. 몬스터들도 예외는 아니다.
        
조사가 필요한 현상이지만 알려진 정보가 너무 적다. 조사에 참여한다면 불확실한 위험이 따를 것이다.`,
        choices: [
            {
                text: "색채 현상 조사에 참여하기로 한다.",
                randomOutcomes: [
                    {
                        weight: 70,
                        result: "색채 현상의 흔적을 찾아 조사했지만 별다른 단서는 발견하지 못했다. 당신은 지속해서 조사해보기로 한다.",
                        effects: { questAccept: "색채 추적" }
                    },
                    {
                        weight: 30,
                        result: `색채 현상의 흔적을 찾아 조사하다가 신체 조직의 일부가 기이하게 변이된 몬스터와 조우했다. 몬스터는 비정상적으로 높은 공격성을 보였고 길드의 판단 하에 즉시 토벌 퀘스트가 발령됐다.
                        
몬스터는 무사히 토벌했지만 아직 색채 현상에 대한 단서는 부족하다.`,
                        effects: { asset: 3, fame: 1, weaponMastery: 3, questAccept: "색채 추적"}
                    }
                ]
            },
            {
                text: "조사에 참여하지 않는다.",
                result: "당신은 불확실한 미스터리에 참여하지 않기로 했다."
            }
        ]
    },
        {
        id: "event_047",
        progress: 2,
        title: "색채에 변이된 라도발킨",
        category: "의뢰",
        spawnChance: 60,
        eventSeenExclusion: "event_047",
        checkFactionRequirement : "hunter_guild",
        questRequirement: {
            id: "색채 추적",
            active: true,
            min: 0
        },
        text: "색채 현상을 계속해서 추적하던 도중 변이가 강하게 일어난 라도발킨과 조우했다. 본래의 라도발킨과 다르게 매우 공격적인 행동 양상을 보였다.",
        choices: [
            {
                text: "길드에 보고 후 토벌한다.",
                roll: {
                    stat: "combat",
                    difficulty: 36
                },
                success: {
                    result: "변이가 발생한 라도발킨은 보다 공격적이고 행동 양상도 달랐다. 라도발킨을 무사히 토벌했지만 더 조사가 필요할듯하다.",
                    effects: { fame: 1, combat: 2, hp: -4, weaponMastery: 6, questProgress: {"색채 추적": 1} }
                },
                failure: {
                    result: "변이가 발생한 라도발킨은 보다 공격적이고 행동 양상이 달라 전투가 까다로웠다. 라도발킨을 겨우 토벌했지만 더 조사가 필요할듯하다.",
                    effects: {  fame: 1, combat: 2, hp: -10, weaponMastery: 5, questProgress: {"색채 추적": 1} }
                }
            },
            {
                text: "멀리서 살펴보기만 하고 돌아간다.",
                result: "당장은 직접 뛰어들기보단 안전하게 조사만 하고 복귀했다."
            }
        ]
    },
        {
        id: "event_048",
        progress: { min: 2, max: 3 },
        title: "색채에 변이된 숲",
        category: "모험",
        spawnChance: 60,
        eventSeenExclusion: "event_048",
        checkFactionRequirement : "hunter_guild",
        questRequirement: {
            id: "색채 추적",
            active: true,
            max: 2
        },
        text: "색채 현상을 계속해서 추적하던 도중 광범위하게 식물들이 색채에 변이된 숲을 발견했다.",
        choices: [
            {
                text: "숲에 들어가 조사해본다.",
                 randomOutcomes: [
                    {
                        weight: 50,
                        result: "색채에 변이된 식물들을 조사했다. 조사 결과 식물들은 이미 모두 죽어있었다.",
                        effects: { questProgress: {"색채 추적": 1} }
                    },
                    {
                        weight: 50,
                        result: "이상 행동을 보이는 동물들을 조사했다. 살펴본 결과 본래의 습성을 거의 잃어버린듯했다.",
                        effects: { questProgress: {"색채 추적": 1} }
                    }
                ]
            },
            {
                text: "무엇이 있을지 모르니 들어가지 않는다.",
                result: "당장은 직접 뛰어들기보단 안전하게 보고만 하고 복귀했다."
            }
        ]
    },
    {
        id: "event_049",
        progress: { min: 1, max: 4 },
        title: "안쟈나프의 소재",
        category: "일상",
        spawnChance: 100,
        traitRequirement: "안쟈나프의 소재를 보유",
        checkFactionRequirement : "hunter_guild",
        text: "당신은 안쟈나프를 처치하고 얻은 소재를 어떻게 사용할지 고민한다.",
        choices: [
            {
                text: "소재로 쌍검을 제작한다.",
                result: "안쟈나프의 소재로 쌍검을 제작했다.",
                effects: { asset: -10, traitsRemove: "안쟈나프의 소재를 보유", weaponsAdd: "anjanath_dual_blade" }
            },
            {
                text: "소재로 건랜스를 제작한다.",
                result: "안쟈나프의 소재로 건랜스를 제작했다.",
                effects: { asset: -10, traitsRemove: "안쟈나프의 소재를 보유", weaponsAdd: "anjanath_gunlance" }
            },
            {
                text: "소재로 해머를 제작한다.",
                result: "안쟈나프의 소재로 해머를 제작했다.",
                effects: { asset: -10, traitsRemove: "안쟈나프의 소재를 보유", weaponsAdd: "anjanath_hammer" }
            },
            {
                text: "소재로 라이트보우건을 제작한다.",
                result: "안쟈나프의 소재로 라이트보우건을 제작했다.",
                effects: { asset: -10, traitsRemove: "안쟈나프의 소재를 보유", weaponsAdd: "anjanath_light_bowgun" }
            },
            {
                text: "판매한다.",
                result: "소재를 판매했다.",
                effects: { asset: 16 }
            },
        ]
    },
    {
        id: "event_050",
        progress: 3,
        title: "색채에 변이된 얀가루루가",
        category: "의뢰",
        spawnChance: 60,
        eventSeenExclusion: "event_050",
        checkFactionRequirement : "hunter_guild",
        questRequirement: {
            id: "색채 추적",
            active: true,
            min: 2
        },
        text: "색채 현상을 계속해서 추적하던 도중 변이가 강하게 일어난 얀가루루가를 조우했다. 본래의 얀가루루가보다 더욱 위험한 개체로 확인된다.",
        choices: [
            {
                text: "길드에 보고 후 토벌한다.",
                roll: {
                    stat: "combat",
                    difficulty: 58
                },
                success: {
                    result: "변이가 발생한 얀가루루가를 토벌했다. 아직 색채의 정체에 대해선 밝혀진 것이 없지만 조사는 계속되는 중이다.",
                    effects: { fame: 1, combat: 4, hp: -6, weaponMastery: 7, questProgress: {"색채 추적": 1} }
                },
                failure: {
                    result: "변이가 발생한 얀가루루가는 본래와는 다른 행동패턴에 더 날렵하고 공격적인 모습을 보여 힘들게 토벌했다.  아직 색채의 정체에 대해선 밝혀진 것이 없지만 조사는 계속되는 중이다.",
                    effects: {  fame: 1, combat: 4, hp: -16, weaponMastery: 7, questProgress: {"색채 추적": 1} }
                }
            },
            {
                text: "멀리서 살펴보기만 하고 돌아간다.",
                result: "당장은 직접 뛰어들기보단 안전하게 조사만 하고 복귀했다."
            }
        ]
    },
    {
        id: "hidden_boss_event_01",
        progress: { min: 1, max: 4 },
        title: "사자 호명",
        category: "히든 보스",
        traitRequirement : "부활자",
        spawnChance : 44,
        text: `길을 걷던 중 갑작스러운 한기가 엄습해온다. 당신은 본능적으로 알아챈다. 유예된 죽음이 제 운명을 찾아 돌아왔다는 것을.

흐릿한 안개 속에서 검은 기수가 모습을 드러낸다.

"{PLAYER_NAME}, 명부를 집행하러 왔다."`,
        choices: [
            {
                text: "도망칠 곳은 없다",
                hiddenBoss: "black_sans"
            }
        ]
    },
    {
        id: "hidden_boss_event_02",
        progress: { min: 1, max: 4 },
        spawnChance: 40,
        eventSeenExclusion: "hidden_boss_event_02",
        eventFlagRequirement: "rabbit02",
        title: "토끼굴",
        category: "히든 보스",
        text: "당신은 숲을 모험하던 중 잠시 쉬어간다. 그런데 옆에 있는 굴 속에서 무언가 다가오는 것이 보인다.",
        choices: [
            {
                text: "목을 내놓아라!",
                hiddenBoss: "vorpal_rabbit"
            }
        ]
    },
    {
        id: "auto_event_001",
        progress: 1,
        title: "갑작스러운 사고",
        category: "돌발",
        spawnChance: 20,
        text: "이동 중 갑작스러운 사고를 당했다.",
        effects: {
            hp: -5
        }
    },
    {
        id: "auto_event_002",
        progress: 1,
        title: "단련",
        category: "일상",
        spawnChance: 25,
        text: "별다른 일이 없어 신체를 단련하며 하루를 보냈다.",
        effects: { combat: 1 }
    },
    {
        id: "auto_event_003",
        title: "휴식",
        category: "일상",
        spawnChance: 40,
        text: "휴식으로 하루를 보냈다.",
        effects: { hp: 5 }
    },
    {
        id: "auto_event_004",
        progress: 1,
        title: "물가 상승",
        category: "일상",
        spawnChance: 40,
        text: "최근 들어 보급품의 가격이 올랐다.",
        effects: { asset: -2 }
    },
    {
        id: "auto_event_005",
        progress: 1,
        title: "친분",
        category: "일상",
        spawnChance: 20,
        text: "술집에서 만난 모험가와 친해졌다.",
        effects: { fame: 2 }
    },
    {
        id: "auto_event_006",
        progress: 1,
        title: "무기 수련",
        category: "일상",
        spawnChance: 25,
        text: "시간이 남아 혼자 무기를 다루는 것을 수련했다.",
        effects: { fame: 1, weaponMastery: 3 }
    },
    {
        id: "auto_event_007",
        progress: 2,
        checkFactionRequirement: {
            id: "guild",
            rank: "hunter_rank_1"
        },
        title: "헌터 랭크 승급",
        category: "전직",
        spawnChance: 100,
        text: "길드에서 당신의 활약을 눈여겨봤다. 당신의 랭크가 올랐다.",
        effects: {factionsPromote: "guild"}
    },
    {
        id: "auto_event_009",
        checkFactionRequirement : "tetra",
        progress: {min:1, max:3},
        title: "서류 처리",
        category: "일상",
        spawnChance: 40,
        text: "이변 개체에 관한 산더미같은 서류를 처리하느라 하루를 보냈다.",
    },
    {
        id: "temp_progress_3",
        progress: 3,
        title: "미정 사건 3",
        category: "임시",
        spawnChance: 100,
        text: "진행도 3에 배치된 임시 사건입니다. 추후 정식 사건으로 교체할 수 있습니다."
    },
    {
        id: "temp_progress_4",
        progress: 4,
        title: "미정 사건 4",
        category: "임시",
        spawnChance: 100,
        text: "진행도 4에 배치된 임시 사건입니다. 추후 정식 사건으로 교체할 수 있습니다."
    }
];

// 인연 이벤트 샘플
export const bondEvents = [
    {
        id: "alice_bond_3",
        characterId: "alice",
        bondRequirement: {
            alice: { equal: 3 }
        },
        title: "앨리스와의 약속",
        category: "인연",
        text: "앨리스와 함께 시간을 보냈다.",
        choices: [
            {
                text: "약속을 지킨다.",
                result: "앨리스와의 약속을 지켰다."
            }
        ]
    },

    {
        id: "alice_bond_5",
        characterId: "alice",
        bondRequirement: {
            alice: { equal: 5 }
        },
        title: "앨리스의 비밀",
        category: "인연",
        text: "앨리스가 당신에게 자신의 비밀을 털어놓았다.",
        choices: [
            {
                text: "그 비밀을 받아들인다.",
                result: "앨리스와의 인연이 깊어졌다.",
                effects: {
                    bondEnd: "alice"
                }
            }
        ]
    },

    {
        id: "bob_bond_2",
        characterId: "bob",
        bondRequirement: {
            bob: { equal: 2 }
        },
        title: "밥과의 재회",
        category: "인연",
        text: "밥과 다시 만나 이야기를 나누었다.",
        choices: [
            {
                text: "함께 시간을 보낸다.",
                result: "밥과 즐거운 시간을 보냈다."
            }
        ]
    }
];