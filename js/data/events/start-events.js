// 게임 시작 시 가중치 추첨으로 1개를 선택해 자동 처리하는 시작 이벤트 목록입니다.
// 일반 이벤트 풀과 별도로 관리됩니다.

export const startEvents = [
    {
        id: "start_001",
        title: "새로운 시작",
        category: "시작",
        spawnWeight: 75,
        text: "당신은 특별한 혈통이나 배경 없이, 떠돌이 모험가로서 새로운 여정을 시작했다.",
        effects: {
            traitsAdd: "떠돌이",
            combat: 2,
            accessoriesAdd: "sample_guard_charm",
            skillsAdd: "sample_combat_instinct"
        }
    },
    {
        id: "start_002",
        title: "새로운 시작",
        category: "시작",
        spawnWeight: 30,
        text: "당신은 떠돌이지만 평판이 알려진 모험가다.",
        effects: {
            traitsAdd: [
                "떠돌이",
                "평판 좋은 모험가"
            ],
            fame: 10
        }
    },
    {
        id: "start_003",
        title: "새로운 시작",
        category: "시작",
        spawnWeight: 30,
        text: "당신은 떠돌이 모험가지만, 손버릇이 조금 나쁘다.",
        effects: {
            traitsAdd: [
                "떠돌이",
                "도벽"
            ],
            fame: -1,
            asset: 4
        }
    },
    {
        id: "start_dragon_blood",
        title: "새로운 시작",
        category: "시작",
        spawnWeight: 5,
        text: "당신은 용의 혈통으로 태어났다. 평범한 인간과는 다른 힘이 당신의 혈관 속에 흐르고 있다.",
        effects: {
            traitsAdd: "용의 혈통",
            fame: 5
        }
    }
];
