// 장신구 목록
// effects는 main.js에서 지원하는 장비 효과 키를 사용합니다.
// 아래 샘플은 데이터 양식 확인용이며, 이벤트나 보상에 연결하지 않았습니다.
export const accessoryCatalog = {
    sample_guard_charm: {
        id: "sample_guard_charm",
        name: "[샘플] 수호의 부적",
        description: "장신구 데이터 구조를 확인하기 위한 임시 샘플입니다.",
        effects: {
            defendCheckBonus: 2,
            damageReductionRate: 0.05
        },
        effectDescription: "방어 판정 +2 · 받는 피해 감소 5%"
    }
};
