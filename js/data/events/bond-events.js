// 인연 이벤트 데이터
// characterId와 bondRequirement는 인연 시스템의 캐릭터 ID 및 스택 조건을 참조합니다.

export const bondEvents = [
    {
        id: "alice_bond_3",
        characterId: "alice",
        bondRequirement: {
            alice: {
                equal: 3
            }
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
            alice: {
                equal: 5
            }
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
            bob: {
                equal: 2
            }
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
