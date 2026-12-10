// 스킬 목록
// effects는 effect-definitions.js에 정의된 공통 효과 키를 사용합니다.
// 스킬은 습득 즉시 상시 적용되며, 중복 습득할 수 없습니다.
// 아래 샘플은 데이터 양식 확인용이며, 이벤트나 보상에 연결하지 않았습니다.
export const skillCatalog = {
    sample_combat_instinct: {
        id: "sample_combat_instinct",
        name: "[샘플] 전투 본능",
        description: "스킬 데이터 구조를 확인하기 위한 임시 샘플입니다. 습득하면 공격 판정과 일반 공격 피해가 증가합니다.",
        effects: {
            attackCheckBonus: 2,
            attackDamageBonus: 1
        },
        effectDescription: "공격 판정 +2 · 일반 공격 피해 +1"
    }
};
