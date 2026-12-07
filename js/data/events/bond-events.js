// 인연 이벤트 데이터
// characterId와 bondRequirement는 인연 시스템의 캐릭터 ID 및 스택 조건을 참조합니다.

export const bondEvents = [
    {
        id: "sample_bond_1",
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
        id: "레나이벤트_1",
        characterId: "레나",
        bondRequirement: { "레나": { equal: 3 } },
        title: "레나 호감도 이벤트",
        category: "인연",
        text: "레나와 만나서 놀기로 했다.",
        choices: [
            {
                text: "레나와 논다.",
                result: "레나랑 놀았당."
            }
        ]
    }
];
