// 무기, 장신구, 스킬이 공통으로 사용하는 기본 효과 정의
// type: flat = 고정 수치 합산, rate = 비율 합산
export const effectDefinitions = {
    combatBonus: {
        label: "무력 판정",
        type: "flat"
    },
    attackCheckBonus: {
        label: "공격 판정",
        type: "flat"
    },
    defendCheckBonus: {
        label: "방어 판정",
        type: "flat"
    },
    dodgeBonus: {
        label: "회피 판정",
        type: "flat"
    },
    attackDamageBonus: {
        label: "일반 공격 피해",
        type: "flat"
    },
    weakAttackBonus: {
        label: "약점 공격 피해",
        type: "flat"
    },
    defendReductionRate: {
        label: "방어 피해 감소",
        type: "rate"
    },
    damageReductionRate: {
        label: "받는 피해 감소",
        type: "rate"
    },
    bossVictoryHeal: {
        label: "보스 격파 후 HP 회복",
        type: "flat"
    }
};
