// 무기 종류, 무기 목록, 무기 숙련도 단계 데이터
// 장신구 세트 무기는 해당 무기 객체에 setId: "장신구 세트와 동일한 ID"를 추가합니다.
// 무기 효과는 js/main.js의 전투 처리 로직에서 지원하는 항목만 적용됩니다.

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
        effects: {
            dodgeBonus: 2
        },
        tier: "basic",
        description: "긴 사거리와 안정적인 공격을 갖춘 장병기. 몸집이 큰 적의 약점을 노리기 쉽지만 작거나 재빠른 적을 노리기 어렵다."
    },
    hunter_bow: {
        id: "hunter_bow",
        name: "사냥꾼의 활",
        type: "ranged",
        attack: 2,
        effects: {
            combatBonus: 2
        },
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
        effects: {
            dodgeBonus: 2
        },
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
        id: "vorpal_sword",
        name: "보팔 소드",
        type: "sword",
        attack: 24,
        effects: {
            combatBonus: 8
        },
        tier: "legend",
        description: "목을 노리는 검."
    },
    hunter_long_sword: {
        id: "hunter_long_sword",
        name: "태도",
        type: "sword",
        attack: 8,
        effects: {
            dodgeBonus: 2
        },
        tier: "advanced",
        description: "기동성이 좋아 빠르게 몰아칠 수 있는 장검."
    },
    hunter_hammer: {
        id: "hunter_hammer",
        name: "해머",
        type: "blunt",
        attack: 12,
        effects: {
            dodgeBonus: -4
        },
        tier: "advanced",
        description: "기동성을 희생하지만 강한 일격을 낼 수 있는 둔기."
    },
    hunter_lance: {
        id: "hunter_lance",
        name: "랜스",
        type: "polearm",
        attack: 7,
        effects: {
            defendReductionRate: 0.05
        },
        tier: "advanced",
        description: "가드와 운용하기 좋은 장병기."
    },
    anjanath_dual_blade: {
        id: "anjanath_dual_blade",
        name: "블레이즈해체트",
        type: "sword",
        attack: 11,
        tier: "advanced",
        description: "안쟈나프의 쌍검. 작열의 숨결에 노출해 단단하게 만든 모피를 감아 보강했다."
    },
    anjanath_gunlance: {
        id: "anjanath_gunlance",
        name: "블레이즈건랜스",
        type: "polearm",
        attack: 9,
        effects: {
            defendReductionRate: 0.08
        },
        tier: "advanced",
        description: "안쟈나프의 건랜스. 작열의 숨결에 노출해 단단하게 만든 모피를 감아 보강했다."
    },
    anjanath_light_bowgun: {
        id: "anjanath_light_bowgun",
        name: "블레이즈라이플",
        type: "ranged",
        attack: 11,
        effects: {},
        tier: "advanced",
        description: "안쟈나프의 라이트보우건. 작열의 숨결에 노출해 단단하게 만든 모피를 감아 보강했다."
    },
    anjanath_hammer: {
        id: "anjanath_hammer",
        name: "블레이즈해머",
        type: "blunt",
        attack: 13,
        effects: {
            combatBonus: -3
        },
        tier: "advanced",
        description: "안쟈나프의 해머. 작열의 숨결에 노출해 단단하게 만든 모피를 감아 보강했다."
    },
    rathalos_long_sword: {
        id: "rathalos_long_sword",
        name: "비룡도【홍엽】",
        type: "sword",
        attack: 11,
        effects: {
            dodgeBonus: 2
        },
        tier: "advanced",
        description: "리오레우스의 태도. 붉고 튼튼한 칼날이 뜨거운 폭염의 공격을 선사한다."
    },
    rathalos_bow: {
        id: "rathalos_bow",
        name: "화룡의강궁",
        type: "ranged",
        attack: 14,
        effects: { },
        tier: "advanced",
        description: "리오레우스의 활. 화룡의 분노가 봉인된 화살이 대지를 뚫고 하늘을 꿰뚫는다."
    },
    rathalos_lance: {
        id: "rathalos_lance",
        name: "플레임랜스",
        type: "ranged",
        attack: 12,
        effects: { defendReductionRate: 0.05 },
        tier: "advanced",
        description: "리오레우스의 랜스. 추가된 화룡 소재로 인해 고열을 띤 공격을 할 수 있다."
    },
    broken_paladin_hammer: {
        id: "broken_paladin_hammer",
        name: "부서진 팔라딘의 망치",
        type: "blunt",
        attack: 10,
        effects: {
            defendReductionRate: 0.1
        },
        tier: "rare",
        description: "수호의 힘이 깃든 망치. 하지만 그 힘이 손상됐다."
    },
    tentacle_sword: {
        id: "tentacle_sword",
        name: "기이한 촉수검",
        type: "sword",
        attack: 15,
        effects: {},
        tier: "rare",
        description: "촉수로 감싸인 듯한 장식의 검. 꽤 오래된 것으로 보인다."
    },
    necronomicon_replica: {
        id: "necronomicon_replica",
        name: "네크로노미콘 사본",
        type: "magic",
        attack: 26,
        effects: {
            combatBonus: -12
        },
        tier: "rare",
        description: "기이한 마도서의 일부분만을 복제한 사본. 글자를 읽는 것 만으로도 정신을 붙잡기 어렵다."
    },
    nameless_sword: {
        id: "nameless_sword",
        name: "이름 없는 유물",
        type: "sword",
        attack: 30,
        effects: {
            defendReductionRate: 0.05,
            combatBonus: 4
        },
        tier: "legend",
        description: "알 수 없는 기술로 만들어진 무기. 신비한 힘을 가졌다."
    },
    nameless_gun: {
        id: "nameless_gun",
        name: "이름 없는 유물",
        type: "ranged",
        attack: 28,
        effects: {
            dodgeBonus: 8,
            combatBonus: 1
        },
        tier: "legend",
        description: "알 수 없는 기술로 만들어진 무기. 신비한 힘을 가졌다."
    }
};

export const masteryLevels = [
    {
        name: "초보자",
        value: 0,
        bonus: 0
    },
    {
        name: "숙련자",
        value: 20,
        bonus: 5
    },
    {
        name: "능숙자",
        value: 50,
        bonus: 10
    },
    {
        name: "전문가",
        value: 100,
        bonus: 15
    },
    {
        name: "달인",
        value: 200,
        bonus: 20
    }
];
