// 정식 장신구 목록
// 장신구별 setBonus 설정 형식:
// setBonus: { id: "공통 세트 ID", twoPieceEffects: { 효과키: 수치 }, threePieceEffects: { 효과키: 수치 }, twoPieceDescription: "2세트 설명", threePieceDescription: "3세트 추가 설명" }
// 같은 세트의 장신구는 동일한 id와 효과 설정을 사용합니다. 세트가 없으면 null로 둡니다.
export const accessoryCatalog = {
    accessory_001: {id: "accessory_001", name: "손목 보호구", description: "방어를 수월하게 해주는 기초적인 보호 장비.", effects: {defendCheckBonus: 2}, setBonus: null, effectDescription: "방어 판정 +2"},
    accessory_002: {id: "accessory_002", name: "정밀의 반지", description: "공격에 있어 약간의 집중력 향상 효과가 있는 인첸트된 반지.", effects: {attackCheckBonus: 2}, setBonus: null, effectDescription: "공격 판정 +2"},
    accessory_004: {id: "accessory_004", name: "[이름 입력]", description: "[설명 입력]", effects: {damageReductionRate: 0.05}, setBonus: null, effectDescription: "받는 피해 감소 5%"},
    accessory_005: {id: "accessory_005", name: "[이름 입력]", description: "[설명 입력]", effects: {defendReductionRate: 0.05}, setBonus: null, effectDescription: "방어 피해 감소 5%"},
    accessory_006: {id: "accessory_006", name: "[이름 입력]", description: "[설명 입력]", effects: {weakAttackBonus: 2}, setBonus: null, effectDescription: "약점 공격 피해 +2"},
    accessory_007: {id: "accessory_007", name: "[이름 입력]", description: "[설명 입력]", effects: {bossVictoryHeal: 5}, setBonus: null, effectDescription: "보스 격파 후 HP +5"},
    accessory_008: {id: "accessory_008", name: "공격주", description: "공격력을 올려주는 장식주.", effects: {attackDamageBonus: 4}, setBonus: null, effectDescription: "일반 공격 피해 +4"},
    accessory_005: {id: "accessory_009", name: "방어주", description: "방어 능력을 올려주는 장식주.", effects: {defendReductionRate: 0.06}, setBonus: null, effectDescription: "방어 피해 감소 6%"},
    accessory_003: {id: "accessory_010", name: "도약주", description: "회피 능력을 올려주는 장식주.", effects: {dodgeBonus: 2}, setBonus: null, effectDescription: "회피 판정 +2"},
    
};
