// 게임 전반에 적용되는 수치 및 규칙 설정
// 밸런스 조정 시 이 파일의 값을 기준으로 관리합니다.

export const MAX_CYCLE_EVENTS = 40;
export const MAX_WEAPONS = 3;
export const MAX_ACCESSORIES = 2;

export const statsKeys = ["combat", "asset", "fame"];

export const statNames = {
    combat: "무력",
    asset: "자산",
    fame: "명성",
    hp: "HP"
};

export const statLimits = {
    combat: { min: 0, max: 80 },
    asset: { min: 0, max: 80 },
    fame: { min: 0, max: 80 }
};

// 진행도별 무력 최대치
export const combatLimitsByProgress = {
    1: 20,
    2: 40,
    3: 60,
    4: 80
};
