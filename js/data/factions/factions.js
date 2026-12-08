// 세력 및 세력 등급 데이터
// type과 group은 가입 가능 여부와 세력 그룹 판정에 사용됩니다.
// 각 등급의 effects는 소속에 따른 패시브 효과를 정의합니다.

export const factions = {
    hunter_guild: {
        id: "hunter_guild",
        name: "길드의 헌터",
        type: "unique",
        group: "profession",
        description: "길드의 퀘스트를 수주하여 몬스터 토벌이나 위험 지역의 채집 의뢰를 수행한다.",
        ranks: [
            {
                id: "hunter_rank_1",
                name: "하위 랭크 헌터",
                effects: {}
            },
            {
                id: "hunter_rank_2",
                name: "상위 랭크 헌터",
                effects: {
                    bossWeakDamage: 1.2
                }
            },
            {
                id: "hunter_rank_3",
                name: "마스터 랭크 헌터",
                effects: {
                    bossWeakDamage: 1.4
                }
            }
        ]
    },
    adventurer: {
        id: "adventurer",
        name: "대륙의 모험가",
        type: "unique",
        group: "profession",
        description: "대륙을 돌아다니며 각지를 탐사하고 모험하는 자들이다.",
        ranks: [
            {
                id: "adventurer_rank_1",
                name: "5등급 모험가",
                effects: {
                    questAssetBonusChance: 10
                }
            },
            {
                id: "adventurer_rank_2",
                name: "4등급 모험가",
                effects: {
                    questAssetBonusChance: 30
                }
            },
            {
                id: "adventurer_rank_3",
                name: "3등급 모험가",
                effects: {
                    questAssetBonusChance: 50
                }
            }
        ]
    },
    tetra: {
        id: "tetra",
        name: "테트라재단 관리직",
        type: "unique",
        group: "profession",
        description: "이변관리재단 테트라의 실무를 처리한다.",
        ranks: [
            {
                id: "adventurer_rank_1",
                name: "신입 사원"
            },
            {
                id: "adventurer_rank_2",
                name: "전문 직원"
            }
        ]
    },
    holy_church: {
        id: "holy_church",
        name: "신성교 교단",
        type: "unique",
        group: "religion",
        description: "신성력을 숭상하는 종교 조직",
        ranks: [
            {
                id: "believer",
                name: "신도",
                effects: {}
            },
            {
                id: "priest",
                name: "사제",
                effects: {}
            }
        ]
    }
};
