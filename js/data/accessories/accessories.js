// 정식 장신구 목록
// 장신구별 setBonus 설정 형식:
// setBonus: { id: "공통 세트 ID", twoPieceEffects: { 효과키: 수치 }, threePieceEffects: { 효과키: 수치 }, twoPieceDescription: "2세트 설명", threePieceDescription: "3세트 추가 설명" }
// 같은 세트의 장신구는 동일한 id와 효과 설정을 사용합니다. 세트가 없으면 null로 둡니다.
export const accessoryCatalog = {
    hunter_bracer: {id: "hunter_bracer", name: "[이름 입력]", description: "[설명 입력]", effects: {defendCheckBonus: 1}, setBonus: null, effectDescription: "방어 판정 +1"},
    keen_sight: {id: "keen_sight", name: "[이름 입력]", description: "[설명 입력]", effects: {attackCheckBonus: 1}, setBonus: null, effectDescription: "공격 판정 +1"},
    windstep_buckle: {id: "windstep_buckle", name: "[이름 입력]", description: "[설명 입력]", effects: {dodgeBonus: 1}, setBonus: null, effectDescription: "회피 판정 +1"},
    iron_ward: {id: "iron_ward", name: "[이름 입력]", description: "[설명 입력]", effects: {damageReductionRate: 0.05}, setBonus: null, effectDescription: "받는 피해 감소 5%"},
    guard_insignia: {id: "guard_insignia", name: "[이름 입력]", description: "[설명 입력]", effects: {defendReductionRate: 0.05}, setBonus: null, effectDescription: "방어 피해 감소 5%"},
    weakpoint_medal: {id: "weakpoint_medal", name: "[이름 입력]", description: "[설명 입력]", effects: {weakAttackBonus: 2}, setBonus: null, effectDescription: "약점 공격 피해 +2"},
    veteran_charm: {id: "veteran_charm", name: "[이름 입력]", description: "[설명 입력]", effects: {bossVictoryHeal: 5}, setBonus: null, effectDescription: "보스 격파 후 HP +5"}
};
