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
        text: "오늘은 레나가 한가한 날이라며 만나지 않겠냐고 했다. 당신도 마침 퀘스트가 없었기에 그녀와 시간을 보내기로 했다.\n\n거점 근처의 약속 장소에서 일찍부터 기다리고 있자 뒤에서 누군가 등을 툭 쳤다. 뒤를 돌아보자 당신을 찾던 반가운 미소가 보인다.\n\n\"기다렸지? 오늘은 뭐하고 싶어?\"",
        choices: [
            {
                text: "레나와 시간을 보낸다",
                result: "\"그럼, 밥부터 먹을까?\"\n\n\n\n\"...농담이거든?!\"\n\n그녀와 평소 지나치던 거리를 구경하며 시간을 보냈다. 물론 밥도 먹었다.",
                effects: {hp: 6}
            }
        ]
    }
];
