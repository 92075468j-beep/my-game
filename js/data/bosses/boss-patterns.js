// 보스 공격 패턴 데이터
// damage는 플레이어가 받는 기본 피해입니다.
// 보스별 피해량을 바꾸려면 해당 보스의 patternOverrides를 사용합니다.
// special은 해당 패턴 전용 대응 선택지입니다.

export const bossPatterns = {
    claw: {
        name: "할퀴기",
        description: "보스가 발톱으로 빠르게 할퀴려 한다.",
        damage: 6,
        defendDifficulty: 9,
        dodgeDifficulty: 18
    },
    claw02: {
        name: "할퀴기",
        description: "보스가 발톱으로 매우 빠르게 할퀴려 한다.",
        damage: 9,
        defendDifficulty: 24,
        dodgeDifficulty: 36
    },
    roar: {
        name: "포효",
        description: "보스가 크게 포효한다. 잠시 공격할 틈이 생길 것 같다.",
        damage: 0,
        opening: true,
        expose: true,
        cooldown: 2
    },
    charge: {
        name: "강습",
        description: "보스가 몸을 낮추고 전속력으로 돌진하려 한다.",
        damage: 13,
        expose: true
    },
    fire_breath: {
        name: "브레스",
        description: "보스가 고개를 치켜들고 입안에 에너지를 모으기 시작한다.",
        damage: 10,
        special: [
            {
                text: "막는다",
                difficulty: 15,
                success: "충격을 버텨냈다.",
                fail: "방어했지만 충격을 완전히 막지 못했다.",
                successDamage: 8,
                failDamage: 10
            },
            {
                text: "엄폐한다",
                difficulty: 12,
                success: "엄폐물 뒤에 숨어 공격을 피했다.",
                fail: "엄폐물이 부서지며 공격에 휩쓸렸다.",
                successDamage: 0,
                failDamage: 10
            },
            {
                text: "브레스를 뿜기 전에 저지 공격을 한다",
                difficulty: 16,
                success: "공격이 적중해 브레스를 저지했다.",
                fail: "저지 공격이 빗나가 브레스를 맞았다.",
                successDamage: 0,
                failDamage: 10,
                cancel: true,
                bonusDamage: 14
            }
        ]
    },
    opening: {
        name: "빈틈",
        description: "보스가 자세를 무너뜨리고 잠시 움직이지 못한다.",
        damage: 0,
        opening: true,
        expose: true,
        cooldown: 2
    },
    woltaxerg_01: {
        name: "사신기-데스사이즈",
        description: "볼타제르크가 낫을 두 번 휘둘렀다.",
        damage: 14,
        defendDifficulty: 18,
        dodgeDifficulty: 24
    },
    woltaxerg_02: {
        name: "내려찍기",
        description: "볼타제르크는 낫을 가볍게 내려쳤다.",
        damage: 8,
        defendDifficulty: 14,
        dodgeDifficulty: 20
    },
    woltaxerg_03: {
        name: "죽음의 격류",
        description: "볼타제르크는 낫으로 휩쓸었다.",
        damage: 16,
        defendDifficulty: 26,
        dodgeDifficulty: 30
    },
    woltaxerg_04: {
        name: "명부집행",
        description: "\"안식에 들 생각은 말도록.\"",
        damage: 24,
        defendDifficulty: 22,
        dodgeDifficulty: 28  
    },
    woltaxerg_05: {
        name: "만용",
        description: "볼타제르크는 당신의 행동을 지켜보고 있다.",
        damage: 0
    },
    death_01: {
        name: "수확",
        description: "사신은 죽음을 거두러 낫을 휘둘렀다.",
        damage: 12,
        defendDifficulty: 70,
        dodgeDifficulty: 73,
        cooldown: 1
    },
    death_02: {
        name: "진혼무도",
        description: "사신은 낫을 연달아 둥글게 휘둘렀다.",
        damage: 13,
        defendDifficulty: 72,
        dodgeDifficulty: 75,
        cooldown: 1
    },
    death_03: {
        name: "머멘토 모리",
        description: "죽음의 속삭임이 당신을 압박한다.",
        damage: 14,
        defendDifficulty: 74,
        dodgeDifficulty: 99,
        cooldown: 2
    },
    death_04: {
        name: "Walzer an der Schwelle zum Tod",
        description: "죽음이 당신과 춤을 추고 있다.",
        damage: 16,
        defendDifficulty: 83,
        dodgeDifficulty: 86,
        cooldown: 3
    },
    death_05: {
        name: "기다림",
        description: "사신은 당신의 다음 행동을 기다리고 있다.",
        damage: 0,
        opening: true,
        expose: true,
        cooldown: 2
    },
    death_06: {
        name: "기다림",
        description: "사신은 당신에게 올 필연을 기다리고 있다.",
        damage: 0,
        opening: true,
        cooldown: 2
    },
    bite: {
        name: "물기",
        description: "보스가 이빨로 물어뜯어 공격한다.",
        damage: 10
    },
    hit: {
        name: "들이받기",
        description: "보스가 돌진한다. 강한 공격을 가하지만 들이받은 후에는 틈이 생긴다.",
        damage: 16,
        defendDifficulty: 12,
        dodgeDifficulty: 18,
        expose: true,
        cooldown: 2
    },
    peck: {
        name: "쪼기",
        description: "보스가 강하하며 부리로 타격한다.",
        damage: 7,
        defendDifficulty: 14,
        dodgeDifficulty: 18
    },
    slam: {
        name: "내려찍기",
        description: "보스가 강하게 내려쳐 공격한다.",
        damage: 8,
        defendDifficulty: 17,
        dodgeDifficulty: 16
    },
    trapper_slam: {
        name: "손도끼 내려찍기",
        description: "덫사냥꾼이 손도끼로 내려쳐 공격한다.",
        damage: 7,
        defendDifficulty: 28,
        dodgeDifficulty: 35
    },
    biting_neck: {
        name: "목 물어뜯기",
        description: "보스가 당신의 목을 물어뜯는다.",
        damage: 40
    },
    crossbow: {
        name: "쇠뇌 사격",
        description: "덫사냥꾼이 쇠뇌로 사격한다.",
        damage: 9,
        defendDifficulty: 32,
        dodgeDifficulty: 34
    },
    scales: {
        name: "비늘 날리기",
        description: "보스가 날카로운 비늘을 날려 공격한다.",
        damage: 11,
        defendDifficulty: 26,
        dodgeDifficulty: 36
    },
    rathalos_01: {
        name: "꼬리 휘두르기",
        description: "리오레우스가 연속으로 꼬리를 휘둘러 타격한다.",
        damage: 9,
        defendDifficulty: 35,
        dodgeDifficulty: 40
    },
    rathalos_02: {
        name: "돌진",
        description: "리오레우스가 고도를 낮추고 직선으로 돌진한다.",
        damage: 12,
        defendDifficulty: 47,
        dodgeDifficulty: 37
    },
    rathalos_03: {
        name: "고공 찍기",
        description: "리오레우스가 공중에서 낙하하며 강력하게 내려찍는다.",
        damage: 14,
        defendDifficulty: 40,
        dodgeDifficulty: 46,
        cooldown: 2
    },
    rathalos_04: {
        name: "화염 브레스",
        description: "리오레우스가 뜨거운 화염 브레스를 발사한다.",
        damage: 18,
        defendDifficulty: 44,
        dodgeDifficulty: 48,
        cooldown: 2
    },
    rathian_01: {
        name: "물기",
        description: "리오레이아가 강하게 물어뜯는다.",
        damage: 9,
        defendDifficulty: 53,
        dodgeDifficulty: 57
    },
    rathian_02: {
        name: "꼬리 휘두르기",
        description: "리오레이아가 연속으로 꼬리를 휘둘러 타격한다.",
        damage: 10,
        defendDifficulty: 55,
        dodgeDifficulty: 60
    },
    rathian_03: {
        name: "화염탄",
        description: "리오레이아가 입에서 거대한 불덩이를 발사한다.",
        damage: 13,
        defendDifficulty: 64,
        dodgeDifficulty: 52,
        cooldown: 1
    },
    rathian_04: {
        name: "서머솔트",
        description: "리오레이아는 공중으로 날아올라 회전하며 꼬리를 휘둘렀다.",
        damage: 16,
        defendDifficulty: 59,
        dodgeDifficulty: 68,
        cooldown: 2
    },
    mephisto_01: {
        name: "아우스레제",
        description: "메피스토가 마법으로 공격한다.",
        damage: 8,
        defendDifficulty: 35,
        dodgeDifficulty: 38
    },
    mephisto_02: {
        name: "스트레이트 플러시",
        description: "메피스토가 마법으로 흑염을 투사하여 공격한다.",
        damage: 10,
        defendDifficulty: 37,
        dodgeDifficulty: 40,
        cooldown: 1
    },
    mephisto_03: {
        name: "너는 참으로 아름답구나",
        description: "메피스토의 마법으로 흑염이 솟구친다.",
        damage: 13,
        defendDifficulty: 39,
        dodgeDifficulty: 42,
        cooldown: 2
    },
    zinogre_01: {
        name: "앞발 내려찍기",
        description: "진오우거는 앞발로 지면을 내려찍는다.",
        damage: 10,
        defendDifficulty: 38,
        dodgeDifficulty: 42
    },
    zinogre_02: {
        name: "돌진",
        description: "진오우거는 정면으로 돌진했다.",
        damage: 9,
        defendDifficulty: 42,
        dodgeDifficulty: 40
    },
    zinogre_03: {
        name: "대회전",
        description: "진오우거는 점프하며 크게 돌아 꼬리로 후려친다.",
        damage: 11,
        defendDifficulty: 46,
        dodgeDifficulty: 37
    },
    zinogre_04: {
        name: "번개",
        description: "진오우거는 번개를 내려쳤다.",
        damage: 13,
        defendDifficulty: 43,
        dodgeDifficulty: 46
    },
    zinogre_05: {
        name: "뇌광탄",
        description: "진오우거는 뇌광충을 발사한다.",
        damage: 12,
        defendDifficulty: 41,
        dodgeDifficulty: 44
    },
    zinogre_06: {
        name: "충전",
        description: "진오우거는 전력을 끌어모았다.",
        damage: 0,
        opening: true,
        cooldown: 4
    },
    nergigante_00: {
        name: "멸진권",
        description: "네르기간테는 강하게 내려찍었다.",
        damage: 16,
        defendDifficulty: 68,
        dodgeDifficulty: 73
    },
    check: {
        name: "견제",
        description: "보스는 상황을 지켜보고 있다.",
        damage: 0,
        opening: true,
        cooldown: 2
    },
    constrict: {
        name: "옥죄기",
        description: "보스가 커다란 몸집으로 당신을 천천히 감싸며 조여온다.",
        damage: 15,
        cooldown: 2,
        special: [
            {
                text: "빠져나간다",
                difficulty: 10,
                success: "보스가 완전히 조여오기 전에 탈출해냈다.",
                fail: "탈출에 실패했다.",
                successDamage: 1,
                failDamage: 6
            },
            {
                text: "틈을 봐서 보스의 머리를 노린다",
                difficulty: 15,
                success: "보스가 조여오는 틈을 노려 보스의 머리를 노려 잠시 기절시켰다.",
                fail: "공격이 먹히지 않았다.",
                successDamage: 0,
                failDamage: 9,
                cancel: true,
                bonusDamage: 12
            }
        ]
    },
    
    contract: {
        name: "순간이여 멈추어라",
        description: "메피스토의 강제 계약이 발동한다.",
        damage: 0,
        specialOnly: true,
        contractChoices: [
            {
                text: "생명",
                description: "메피스토의 체력을 28 회복시킨다.",
                heal: 28,
                result: "메피스토의 체력이 회복됐다."
            },
            {
                text: "피",
                description: "즉시 피해 18을 입는다.",
                damage: 18,
                result: "마법으로 피해를 입었다."
            },
            {
                text: "속박",
                description: "이번 보스전의 모든 판정 난이도가 1 증가한다.",
                difficultyBonus: 1,
                result: "속박으로 모든 판정 난이도가 1 증가했다."
            }
        ]
    },

};
