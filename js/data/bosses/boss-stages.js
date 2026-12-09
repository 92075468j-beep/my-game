// 보스 출현 단계와 출현 횟수 설정
// MAX_PROGRESS: 게임 진행 단계의 최대값
// BOSS_COUNT_RANGES: 일반 보스 및 관문 보스 출현까지 필요한 사건 수 범위
// bossStages: 단계별 일반 보스·관문 보스 후보 및 조건부 후보 풀

export const MAX_PROGRESS = 4;

export const BOSS_COUNT_RANGES = {
    gate: {
        min: 16,
        max: 20
    },
    normal: {
        min: 14,
        max: 18
    },
    lateGate: {
        min: 21,
        max: 25
    }
};

export const bossStages = {
    "1": {
        gatePool: [
            "ro_strum",
            "snake"
        ],
        gateConditionalPool: [
            {
                id: "anjanath",
                weight: 150,
                factionRequirement: "hunter_guild"
            }
        ]
    },
    "2": {
        normalPoolExclusion: {
            traits: [ ],
            factions: [ ],
            quests: [ ]
        },

        gatePoolExclusion: {
            traits: [ ],
            factions: [ "hunter_guild" ],
            quests: [ {id: "인도하는 땅", active: true} ]
        },
        
        normalPool: [
            "trapper"
        ],
        normalConditionalPool: [
            {
                id: "seregios",
                weight: 150,
                questRequirement: {
                    id: "색채 추적",
                    active: true,
                    min: 0
                }
            }
        ],
        gatePool: [
            "mephisto"
        ],
        gateConditionalPool: [
            {
                id: "rathalos",
                weight: 800,
                factionRequirement: "hunter_guild",
                questExclusion: [ {id: "인도하는 땅", active: true} ]
            },
            {
                id: "zinogre",
                weight: 3000,
                factionRequirement: "hunter_guild",
                questRequirement: {
                    id: "인도하는 땅",
                    active: true,
                    min: 0,
                    max: 0
                }
            }
        ]
    },
    "3": {
        normalPool: [
            "dummy_normal_boss"
        ],
        normalConditionalPool: [
            {
                ids: ["rathalos_duo", "rathian_duo"],
                weight: 800,
                factionRequirement: "hunter_guild",
                intro:"[가장 강하고 무서운 한 쌍]",
                bgm: "assets/bgm/rathian.mp3"
            }
        ],
        gatePool: [
            "dummy_gate_boss"
        ],
        gateConditionalPool: [
            {}
        ]
    },
    "4": {
        normalPool: [
            "dummy_normal_boss"
        ],
        normalConditionalPool: [
            {
                id: "dummy_madness_normal_boss",
                weight: 30,
                traitRequirement: "광기"
            }
        ],
        gatePool: [
            "dummy_gate_boss"
        ],
        gateConditionalPool: [
            {}
        ]
    }
};
