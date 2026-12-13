// 일반 이벤트 데이터
// defaultEvents는 기본 제공 이벤트가 없을 때 사용하는 빈 배열입니다.
// 실제 사용자 작성 이벤트는 userEvents 배열에 추가합니다.
//
// 이벤트 작성 시 참고할 주요 필드
// - id: 고유 ID
// - progress: 등장 진행 단계 또는 진행도 범위
// - spawnChance: 이벤트 순환 후보에 포함될 확률 (0~100)
// - traitRequirement / traitExclusion: 특성 조건
// - statRequirement / statExclusion: 능력치 조건
// - checkFactionRequirement / factionGroupExclusion: 세력 조건
// - questRequirement: 퀘스트 조건
// - eventSeenRequirement / eventSeenExclusion: 과거 이벤트 조우 조건
// - eventFlagRequirement / eventFlagExclusion: 이벤트 플래그 조건
// - factionSpawnMultiplier: 세력별 출현 가중치 보정
//
// 선택지에서 사용할 수 있는 대표 항목
// - text, result, effects
// - roll: stat, difficulty, bonus, traitBonus / success / failure
// - randomOutcomes: weight, result, effects
// - traitRequirement, statRequirement, factionRequirement
// - hiddenBoss: 해당 선택지에서 조우할 히든 보스 ID
//
// effects에 사용할 수 있는 항목과 조건의 세부 지원 여부는 js/main.js 구현을 확인하십시오.
// 능력치 상한은 현재 main.js 기준으로 combat, asset, fame 각각 0~80입니다.

export const defaultEvents = [];

export const userEvents = [
     {
        id: "faction_event_001",
        title: "정식 자격",
        category: "소속",
        spawnChance: 100,
        traitRequirement: "떠돌이",
        factionGroupExclusion: "profession",
        eventSeenExclusion : "faction_event_001",
        progress: {min: 1, max: 3},
        text: "떠돌이로 모험을 계속하던 중, 길드와 모험가의 모집 공고가 눈에 들어왔다. 어느 쪽이든 기관에서 정식 자격을 얻는다면 보다 전문적인 의뢰를 받게될 것이다.",
        choices: [
            {
                text: "길드의 헌터에 지원한다.",
                result: "당신은 이제 헌터가 되었다. 생태와 인간을 지키기 위해 다짐했다.",
                effects: {fame: 1, factionsAdd: "hunter_guild", traitsRemove: "떠돌이"},
            },
            {
                text: "협희의 모험가에 지원한다.",
                result: "당신은 모험가에 가입했다. 수많은 모험이 당신을 기다릴 것이다.",
                effects: {fame: 1, factionsAdd: "adventurer", traitsRemove: "떠돌이"}
            },
            {text: "무시한다.", result: "당장은 어딘가에 속할 생각은 없다."}
        ]
    },
    {
        id: "faction_event_002",
        progress: {min: 1, max: 4},
        title: "테트라 채용 공고",
        category: "소속",
        spawnChance: 50,
        factionGroupExclusion: "profession",
        eventSeenExclusion: "faction_event_002",
        text: "이변관리재단 테트라에서 공개채용중이라는 전단지가 눈에 들어온다.",
        choices: [
            {
                text: "테트라재단 입사 지원서를 넣는다.",
                result: "며칠 뒤 합격 통지가 돌아왔다. 당신은 이제 테트라재단 관리직이라 적힌 사원증을 챙겨다니게 됐다.",
                effects: {fame: 1, factionsAdd: "tetra"}
            },
            {text: "무시한다.", result: "당장은 이런 곳에는 관심이 없었다."}
        ]
    },
    {
        id: "battle_event_001",
        progress: 1,
        title: "쟈그라스와 고대수의 숲",
        category: "전투",
        spawnChance: 80,
        statRequirement: { combat: {max: 4} },
        checkFactionRequirement: "hunter_guild",
        text: "길드의 퀘스트가 걸렸다. 쟈그라스 무리의 서식 영역을 조사하고, 경우에 따라 토벌하라는 퀘스트다.",
        choices: [
            {
                text: "퀘스트를 수주한다.",
                roll: {stat: "combat", difficulty: 6},
                success: {
                    result: "고대수의 숲에서 쟈그라스 무리를 조사 및 토벌했다.",
                    effects: {asset: 1, combat: 2}
                },
                failure: {
                    result: "고대수의 숲에서 쟈그라스 무리를 조사 및 토벌하는 과정에서 조금 부상을 당했다.",
                    effects: {asset: 1, combat: 2, hp: -2}
                }
            },
            {text: "퀘스트를 무시한다.", result: "당신은 이 퀘스트에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "battle_event_002",
        progress: 1,
        title: "케스토돈은 불온과 함께",
        category: "전투",
        spawnChance: 80,
        statRequirement: { combat: {min :2, max: 5} },
        checkFactionRequirement: "hunter_guild",
        text: "길드의 퀘스트가 걸렸다. 케스토돈의 서식 영역이 변화했으며, 동시에 신경이 곤두서서 대단히 위험하단 보고가 올라왔다고 한다. 안전을 위해 토벌해달라는 퀘스트다.",
        choices: [
            {
                text: "퀘스트를 수주한다.",
                roll: {stat: "combat", difficulty: 8},
                success: {
                    result: "고대수의 숲에서 케스토돈을 어렵지 않게 토벌했다.",
                    effects: {asset: 1, combat: 2}
                },
                failure: {
                    result: "고대수의 숲에서 케스토돈을 토벌하는 과정에서 조금 부상을 당했다.",
                    effects: {asset: 1, combat: 2, hp: -3}
                }
            },
            {text: "퀘스트를 무시한다.", result: "당신은 이 퀘스트에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "battle_event_003",
        progress: 1,
        title: "도스쟈그라스를 사냥하라",
        category: "전투",
        spawnChance: 80,
        statRequirement: { combat: {min :6, max: 9} },
        checkFactionRequirement: "hunter_guild",
        text: "길드의 퀘스트가 걸렸다. 사냥감을 통째로 삼키는 도스쟈그라스는, 현지 조사원에게 있어선 극히 위험한 존재다. 조사원들의 안전을 위해 도스쟈그라스를 사냥해달라는 퀘스트다.",
        choices: [
            {
                text: "퀘스트를 수주한다.",
                roll: {stat: "combat", difficulty: 12},
                success: {
                    result: "도스쟈그라스를 어렵지 않게 사냥했다.",
                    effects: {asset: 2, combat: 2, weaponMastery: 1}
                },
                failure: {
                    result: "도스쟈그라스를 사냥했지만 몬스터와 싸우는 도중 조금 부상을 당했다.",
                    effects: {asset: 2, combat: 2, hp: -4}
                }
            },
            {text: "퀘스트를 무시한다.", result: "당신은 이 퀘스트에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "battle_event_004",
        progress: 1,
        title: "맛있는 물고기에는 어금니가 있다",
        category: "전투",
        spawnChance: 80,
        statRequirement: { combat: {min : 4, max: 7} },
        checkFactionRequirement: "hunter_guild",
        text: "길드의 퀘스트가 걸렸다. 난폭하지만 좋은 식재료인 가쟈우를 사냥해오는 퀘스트다.",
        choices: [
            {
                text: "퀘스트를 수주한다.",
                roll: {stat: "combat", difficulty: 10},
                success: {
                    result: "가쟈우 여러 마리를 어렵지 않게 사냥했다. 보상으로 간단한 요리를 얻어먹었다.",
                    effects: {asset: 2, combat: 2, hp: 2}
                },
                failure: {
                    result: "가쟈우 여러 마리를 사냥해왔지만 그 과정에서 몬스터에게 조금 물렸다.",
                    effects: {asset: 2, combat: 2, hp: -4}
                }
            },
            {text: "퀘스트를 무시한다.", result: "당신은 이 퀘스트에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "battle_event_005",
        progress: 1,
        title: "황야의 벌레 퇴치",
        category: "전투",
        spawnChance: 80,
        statRequirement: { combat: {min:8, max:11} },
        checkFactionRequirement: "hunter_guild",
        text: "길드의 퀘스트가 걸렸다. 식재료 및 각종 소재 조달에 골칫거리인 랑고스타들을 퇴치해달라는 퀘스트다.",
        choices: [
            {
                text: "퀘스트를 수주한다.",
                roll: {stat: "combat", difficulty: 14},
                success: {
                    result: "벌레 무리를 어렵지 않게 퇴치했다.",
                    effects: {asset: 2, combat: 2}
                },
                failure: {
                    result: "벌레들을 퇴치했지만 마비독에 조금 당하고 말았다.",
                    effects: {asset: 2, combat: 2, hp: -5}
                }
            },
            {text: "퀘스트를 무시한다.", result: "당신은 이 퀘스트에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "battle_event_006",
        progress: 1,
        title: "독요조 푸케푸케",
        category: "전투",
        spawnChance: 80,
        statRequirement: { combat: {min :10, max: 13} },
        checkFactionRequirement: "hunter_guild",
        text: "길드의 퀘스트가 걸렸다. 영역이 어지럽혀진 푸케푸케가 흥분해 있다고 한다. 방치하면 위험하니 푸케푸케를 토벌해달라는 퀘스트다.",
        choices: [
            {
                text: "퀘스트를 수주한다.",
                roll: {stat: "combat", difficulty: 16},
                success: {
                    result: "푸케푸케를 어렵지 않게 토벌했다.",
                    effects: {asset: 2, combat: 2, fame: 1, weaponMastery: 2}
                },
                failure: {
                    result: "푸케푸케를 토벌했지만 독액에 당한 피해가 적지 않았다.",
                    effects: {asset: 2, combat: 2, hp: -5, weaponMastery: 1}
                }
            },
            {text: "퀘스트를 무시한다.", result: "당신은 이 퀘스트에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "battle_event_007",
        progress: 1,
        title: "진흙 근처에 다가오는 쥬라토도스",
        category: "전투",
        spawnChance: 80,
        statRequirement: { combat: {min :12, max: 15} },
        checkFactionRequirement: "hunter_guild",
        text: "길드의 퀘스트가 걸렸다. 쥬라토도스에 대한 위험이 보고됐으며 몬스터에 대한 추가적인 조사를 위해 쥬라토도스를 사냥해오라는 퀘스트다.",
        choices: [
            {
                text: "퀘스트를 수주한다.",
                roll: {stat: "combat", difficulty: 18},
                success: {
                    result: "진흙 속에서 쥬라토도스를 어렵지 않게 토벌했다.",
                    effects: {asset: 2, combat: 2, fame: 1, weaponMastery: 2}
                },
                failure: {
                    result: "쥬라토도스를 토벌했지만 진흙에 몸이 빠진 사이 공격을 당해 조금 다쳤다.",
                    effects: {asset: 2, combat: 2, hp: -5, weaponMastery: 1}
                }
            },
            {text: "퀘스트를 무시한다.", result: "당신은 이 퀘스트에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "battle_event_008",
        progress: 1,
        title: "날아라, 파오우르무",
        category: "전투",
        spawnChance: 65,
        statRequirement: { combat: {min :14, max: 17} },
        checkFactionRequirement: "hunter_guild",
        text: "길드의 퀘스트가 걸렸다. 파오우르무를 토벌해 연구기지의 위험요소를 처리하는 동시에 몬스터의 소재를 구해올 것을 요청하는 퀘스트다.",
        choices: [
            {
                text: "퀘스트를 수주한다.",
                roll: {stat: "combat", difficulty: 20},
                success: {
                    result: "파오우르무를 무사히 토벌하고 소재를 구해왔다.",
                    effects: {asset: 3, combat: 2, fame: 1, hp: -1, weaponMastery: 3}
                },
                failure: {
                    result: "파오우르무를 토벌했지만 몬스터에게 부상을 입고 말았다.",
                    effects: {asset: 2, combat: 2, hp: -6, weaponMastery: 1}
                }
            },
            {
                text: "레나에게 연락해 파티로 퀘스트에 나선다.",
                bondChoiceRequirement: { "레나": { unlocked: true } },
                roll: {stat: "combat", difficulty: 18},
                success: {
                    result: "레나가 도와주자 파오우르무를 토벌하고 소재를 구하는 것은 손쉬웠다. 그녀는 다음에 밥이나 한 번 사 주라고 하곤 퀘스트 보상은 당신이 전부 받았다.",
                    effects: {asset: 3, comabat: 1, fame: 1, weaponMastery: 1, bondAdd:{"레나": 1}}
                },
                failure: {
                    result: "레나가 도와주자 토벌은 수월했지만 당신은 몬스터의 공격을 피하지 못해 부상을 입고 말았다. 토벌을 완료한 후 레나는 걱정하며 당신의 상처를 살폈다.",
                    effects: {asset: 2, hp: -5, weaponMastery: 1, bondAdd:{"레나": 1}}
                }
            },
            {text: "퀘스트를 무시한다.", result: "당신은 이 퀘스트에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "battle_event_009",
        progress: {min :1, max: 2},
        title: "뼈전차, 골짜기를 달리다",
        category: "전투",
        spawnChance: 65,
        statRequirement: { combat: {min :16, max: 19} },
        checkFactionRequirement: "hunter_guild",
        text: "길드의 퀘스트가 걸렸다. 뼈를 두르고 굴러다니는 몬스터 라도발킨에 의해 독기의 골짜기를 안전히 조사할 수가 없기에 라도발킨을 토벌해달라는 퀘스트다.",
        choices: [
            {
                text: "퀘스트를 수주한다.",
                roll: {stat: "combat", difficulty: 22},
                success: {
                    result: "라도발킨을 무사히 토벌하여 안전하게 조사할 수 있는 환경을 마련했다.",
                    effects: {asset: 2, combat: 2, fame: 1, hp: -2, weaponMastery: 3}
                },
                failure: {
                    result: "라도발킨을 토벌했지만 단단한 뼈를 두르고 구르는 공격은 무시할 수 없었다.",
                    effects: {asset: 2, combat: 2, hp: -6, weaponMastery: 1}
                }
            },
            {
                text: "레나에게 연락해 파티로 퀘스트에 나선다.",
                bondChoiceRequirement: { "레나": { unlocked: true } },
                roll: {stat: "combat", difficulty: 20},
                success: {
                    result: "레나가 도와주자 라도발킨의 토벌은 손쉬웠다. 그녀는 다음에 밥이나 한 번 사 주라고 하곤 퀘스트 보상은 당신이 전부 받았다.",
                    effects: {asset: 2, comabat: 1, fame: 1, weaponMastery: 1, bondAdd:{"레나": 1}}
                },
                failure: {
                    result: "레나가 도와주자 토벌은 수월했지만 당신은 몬스터의 공격을 피하지 못해 부상을 입고 말았다. 토벌을 완료한 후 레나는 걱정하며 당신의 상처를 살폈다.",
                    effects: {asset: 2, hp: -5, weaponMastery: 1, bondAdd:{"레나": 1}}
                }
            },
            {text: "퀘스트를 무시한다.", result: "당신은 이 퀘스트에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "battle_event_010",
        progress: {min :1, max: 2},
        title: "어둠 속의 치치야크",
        category: "전투",
        spawnChance: 60,
        statRequirement: { combat: {min :18, max: 21} },
        checkFactionRequirement: "hunter_guild",
        text: "길드의 퀘스트가 걸렸다. 육산호의 대지에 서식하는 치치야크의 조사를 위해 사냥해오라는 퀘스트다.",
        choices: [
            {
                text: "퀘스트를 수주한다.",
                roll: {stat: "combat", difficulty: 24},
                success: {
                    result: "섬광에 당하지 않게 주의하며 치치야크를 무사히 토벌했다.",
                    effects: {asset: 2, combat: 2, fame: 1, hp: -1, weaponMastery: 3}
                },
                failure: {
                    result: "퀘스트는 완료했지만 치치야크와 싸우던 도중 섬광에 당해 공격을 피하지 못했다.",
                    effects: {asset: 2, combat: 2, hp: -5, weaponMastery: 1}
                }
            },
            {text: "퀘스트를 무시한다.", result: "당신은 이 퀘스트에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "battle_event_011",
        progress: {min :1, max: 2},
        title: "적열의 윤무곡",
        category: "전투",
        spawnChance: 60,
        statRequirement: { combat: {min :20, max: 23} },
        checkFactionRequirement: "hunter_guild",
        text: "길드의 퀘스트가 걸렸다. 조사에 위협이 되는 랑그로토라를 토벌하라는 퀘스트다.",
        choices: [
            {
                text: "퀘스트를 수주한다.",
                roll: {stat: "combat", difficulty: 26},
                success: {
                    result: "마비성 침에 주의하며 랑그로토라를 무사히 토벌했다.",
                    effects: {asset: 2, combat: 2, fame: 1, hp: -1, weaponMastery: 3}
                },
                failure: {
                    result: "랑그로토라를 토벌했지만 거슬리는 마비성 침에 애를 먹었다.",
                    effects: {asset: 2, combat: 1, hp: -6, weaponMastery: 1}
                }
            },
            {
                text: "레나에게 연락해 파티로 퀘스트에 나선다.",
                bondChoiceRequirement: { "레나": { unlocked: true } },
                roll: {stat: "combat", difficulty: 24},
                success: {
                    result: "레나가 도와주자 그라비모스의 토벌은 손쉬웠다. 그녀는 다음에 밥이나 한 번 사 주라고 하곤 퀘스트 보상은 당신이 전부 받았다.",
                    effects: {asset: 2, comabat: 1, fame: 1, weaponMastery: 1, bondAdd:{"레나": 1}}
                },
                failure: {
                    result: "레나가 도와주자 토벌은 수월했지만 전투 중 마비성 침에 당하여 몬스터의 공격을 허용하고 말았다. 토벌을 완료한 후 레나는 걱정하며 당신의 상처를 살폈다.",
                    effects: {asset: 2, hp: -3, weaponMastery: 1, bondAdd:{"레나": 1}}
                }
            },
            {text: "퀘스트를 무시한다.", result: "당신은 이 퀘스트에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "battle_event_012",
        progress: 1,
        title: "무리 밖의 늑대",
        category: "전투",
        spawnChance: 60,
        statRequirement: { combat: {min :1, max: 4} },
        factionSpawnMultiplier: {hunter_guild: 0.4, adventurer: 1.5},
        text: "모험가 협회에서 공개 의뢰를 걸었다. 무리에서 떨어진 늑대형 마물이 마을 주변을 배회하며 보이는 것을 무차별적으로 공격하여 사람들을 위협하고 있다고 한다.",
        choices: [
            {
                text: "의뢰를 처리한다.",
                roll: {stat: "combat", difficulty: 6},
                success: {
                    result: "마물의 강한 공격성에 주의하며 어렵지 않게 마물을 토벌했다.",
                    effects: {asset: 1, combat: 2}
                },
                failure: {
                    result: "마물을 퇴치했지만 마물의 공격으로 조금 부상을 당했다.",
                    effects: {asset: 1, combat: 2, hp: -3}
                }
            },
            {text: "의뢰를 무시한다.", result: "당신은 이 의뢰에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "battle_event_013",
        progress: 1,
        title: "숲의 마물 사냥",
        category: "전투",
        spawnChance: 60,
        statRequirement: { combat: {min :2, max: 5} },
        checkFactionRequirement: "adventurer",
        text: "모험가 협회에서 공개 의뢰를 걸었다. 숲에 서식하는 소형 마물들을 사냥하여 소재를 구해오는 의뢰다.",
        choices: [
            {
                text: "의뢰를 처리한다.",
                roll: {stat: "combat", difficulty: 8},
                success: {
                    result: "어렵지 않게 마물들을 사냥하여 소재를 모아왔다.",
                    effects: {asset: 1, combat: 2}
                },
                failure: {
                    result: "소재는 충분히 모았지만 마물을 사냥하다가 마물의 반격에 조금 부상을 당했다.",
                    effects: {asset: 1, combat: 2, hp: -3}
                }
            },
            {text: "의뢰를 무시한다.", result: "당신은 이 의뢰에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "battle_event_014",
        progress: 1,
        title: "무덤에서 온 손님",
        category: "전투",
        spawnChance: 80,
        statRequirement: { combat: {min: 4, max: 7} },
        checkFactionRequirement: "adventurer",
        text: "모험가 협회에서 공개 의뢰를 걸었다. 누군가 불안정한 마법으로 되살려낸 해골들이 배회하며 사람들을 위협하고 있기에 토벌하는 의뢰다.",
        choices: [
            {
                text: "의뢰를 처리한다.",
                roll: {stat: "combat", difficulty: 10},
                success: {
                    result: "배회하는 해골들에게 다시 안식을 주었다.",
                    effects: {asset: 1, combat: 2, weaponMastery: 1}
                },
                failure: {
                    result: "의뢰를 처리했지만 조금 부상을 당했다. 해골이더라도 무시할 힘은 아니었다.",
                    effects: {asset: 1, combat: 2, hp: -4, weaponMastery: 1}
                }
            },
            {text: "의뢰를 무시한다.", result: "당신은 이 의뢰에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "battle_event_015",
        progress: 1,
        title: "집 지키는 벌",
        category: "전투",
        spawnChance: 80,
        statRequirement: { combat: {min: 6, max: 9} },
        checkFactionRequirement: "adventurer",
        text: "모험가 협회에서 공개 의뢰를 걸었다. 마을 근처에 벌 형태의 소형 마물들이 커다란 둥지를 지으며 다가오는 사람들을 공격하고 있기에 처리하는 의뢰다.",
        choices: [
            {
                text: "의뢰를 처리한다.",
                roll: {stat: "combat", difficulty: 12},
                success: {
                    result: "성가신 벌들을 퇴치하고 보수를 받았다.",
                    effects: {asset: 2, combat: 2, hp: -1, weaponMastery: 2}
                },
                failure: {
                    result: "벌들을 꽤나 성가셨다. 둥지를 파괴하여 퇴치했지만 벌들에게 꽤나 당하고 말았다.",
                    effects: {asset: 1, combat: 2, hp: -5, weaponMastery: 1}
                }
            },
            {text: "의뢰를 무시한다.", result: "당신은 이 의뢰에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "battle_event_016",
        progress: 1,
        title: "박쥐 처리",
        category: "전투",
        spawnChance: 80,
        statRequirement: { combat: {min: 8, max: 11} },
        checkFactionRequirement: "adventurer",
        text: "모험가 협회에서 공개 의뢰를 걸었다. 마을 근처 동굴에 자리잡은 박쥐형 마물들이 밤이 되면 사람과 가축들을 공격하고 다니며 부식성 침을 흘려 건물에 피해를 주고 있기에 처리하는 의뢰다.",
        choices: [
            {
                text: "의뢰를 처리한다.",
                roll: {stat: "combat", difficulty: 14},
                success: {
                    result: "동굴을 찾아가 성가신 박쥐들을 물리쳤다.",
                    effects: {asset: 2, combat: 2, hp: -1, weaponMastery: 2}
                },
                failure: {
                    result: "동굴을 찾아가 박쥐들을 물리쳤지만 박쥐들이 물어뜯으며 흘린 부식성 침에 피해를 입었다.",
                    effects: {asset: 1, combat: 2, hp: -4, weaponMastery: 1}
                }
            },
            {text: "의뢰를 무시한다.", result: "당신은 이 의뢰에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "battle_event_017",
        progress: 1,
        title: "비대한 들쥐들",
        category: "전투",
        spawnChance: 80,
        statRequirement: { combat: {min: 10, max: 13} },
        checkFactionRequirement: "adventurer",
        text: "모험가 협회에서 공개 의뢰를 걸었다. 마을에 나타난 거대한 들쥐 마물들이 음식을 훔쳐먹고 다가오는 사람들을 공격하기에 처리하는 의뢰다.",
        choices: [
            {
                text: "의뢰를 처리한다.",
                roll: {stat: "combat", difficulty: 16},
                success: {
                    result: "마물들을 성공적으로 소탕했다.",
                    effects: {asset: 2, combat: 2, weaponMastery: 2}
                },
                failure: {
                    result: "마물들을 소탕했지만 반격이 거세어 이곳저곳을 물렸다.",
                    effects: {asset: 1, combat: 2, hp: -3, weaponMastery: 1}
                }
            },
            {text: "의뢰를 무시한다.", result: "당신은 이 의뢰에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "battle_event_018",
        progress: 1,
        title: "마차 호위",
        category: "전투",
        spawnChance: 70,
        statRequirement: { combat: {min: 12, max: 15} },
        checkFactionRequirement: "adventurer",
        text: "모험가 협회에서 공개 의뢰를 걸었다. 상단 마차가 도적들에게 노려지고 있기에 상단에서 호위를 요청했다고 한다.",
        choices: [
            {
                text: "의뢰를 수주한다.",
                roll: {stat: "combat", difficulty: 18},
                success: {
                    result: "예상대로 잠복한 도적들이 나타났지만 당신이 순식간에 도적 몇을 해치우자 나머지 도적들은 혼비백산하며 도망갔다. 상단에선 당신의 이름을 마을에 알렸다.",
                    effects: {asset: 3, combat: 2, fame: 2, weaponMastery: 2}
                },
                failure: {
                    result: "예상대로 잠복한 도적들이 나타났지만 수가 너무 많았다. 도적들과 사투를 벌이는 사이 짐을 일부 털리고 말았다.",
                    effects: {fame: -2, combat: 1, hp: -4, weaponMastery: 1}
                }
            },
            {text: "의뢰를 무시한다.", result: "당신은 이 의뢰에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "battle_event_019",
        progress: 2,
        title: "높은 산처럼 에워싼 갑옷",
        category: "전투",
        spawnChance: 60,
        statRequirement: {combat: {min :20, max: 23}},
        checkFactionRequirement: "hunter_guild",
        text: "길드의 퀘스트가 걸렸다. 그라비모스를 토벌하는 퀘스트다.",
        choices: [
            {
                text: "퀘스트를 받고 토벌하러 나선다.",
                roll: {stat: "combat", difficulty: 26},
                success: {
                    result: "단단한 암석을 뚫어내어 약점이 드러난 그라비모스를 무사히 토벌했다.",
                    effects: {asset: 3, comabt: 2, fame: 1, hp: -2}
                },
                failure: {
                    result: "그라비모스를 토벌했지만 단단한 암석을 뚫어내기 위해 고전하다가 부상을 입었다.",
                    effects: {asset: 3, comabt: 1, fame: 1, hp: -7}
                }
            },
            {
                text: "레나에게 연락해 파티로 퀘스트에 나선다.",
                bondChoiceRequirement: { "레나": { unlocked: true } },
                roll: {stat: "combat", difficulty: 24},
                success: {
                    result: "레나가 도와주자 그라비모스의 토벌은 손쉬웠다. 그녀는 다음에 밥이나 한 번 사 주라고 하곤 퀘스트 보상은 당신이 전부 받았다.",
                    effects: {asset: 3, fame: 1, bondAdd:{"레나": 1}}
                },
                failure: {
                    result: "레나가 도와주자 토벌은 수월했지만 무리하게 그라비모스의 갑각을 뚫으려다 공격에 당하고 말았다. 토벌을 완료한 후 레나는 걱정하며 당신의 상처를 살폈다.",
                    effects: {asset: 3, hp: -3, bondAdd:{"레나": 1}}
                }
            },
            {text: "퀘스트를 무시한다.", result: "당신은 이번 퀘스트에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "battle_event_020",
        progress: 2,
        title: "방황하는 설귀수",
        category: "전투",
        spawnChance: 60,
        statRequirement: {combat: {min :22, max: 15}},
        checkFactionRequirement: "hunter_guild",
        text: "길드의 퀘스트가 걸렸다. 고샤하기를 사냥하는 퀘스트다.",
        choices: [
            {
                text: "퀘스트를 받고 토벌하러 나선다.",
                roll: {stat: "combat", difficulty: 28},
                success: {
                    result: "얼음을 무기로 쓰는 공격을 무사히 받아내며 고샤하기를 사냥했다.",
                    effects: {asset: 3, comabt: 2, fame: 1, hp: -2}
                },
                failure: {
                    result: "고샤하기를 사냥했지만 전투의 부상이 적지 않았다.",
                    effects: {asset: 3, comabt: 1, fame: 1, hp: -7}
                }
            },
            {
                text: "레나에게 연락해 파티로 퀘스트에 나선다.",
                bondChoiceRequirement: { "레나": { unlocked: true } },
                roll: {stat: "combat", difficulty: 26},
                success: {
                    result: "레나가 도와주자 고샤하기의 사냥은 손쉬웠다. 그녀는 다음에 밥이나 한 번 사 주라고 하곤 퀘스트 보상은 당신이 전부 받았다.",
                    effects: {asset: 3, fame: 1, bondAdd:{"레나": 1}}
                },
                failure: {
                    result: "레나가 도와주자 토벌은 수월했지만 고샤하기의 공격에 당해 부상을 입고 말았다. 사냥을 완료한 후 레나는 걱정하며 당신의 상처를 살폈다.",
                    effects: {asset: 3, hp: -3, bondAdd:{"레나": 1}}
                }
            },
            {text: "퀘스트를 무시한다.", result: "당신은 이번 퀘스트에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "battle_event_021",
        progress: {min:2, max:3},
        title: "빙결의 소나타",
        category: "전투",
        spawnChance: 60,
        statRequirement: {combat: 28},
        checkFactionRequirement: "hunter_guild",
        text: "길드의 퀘스트가 걸렸다. 조사단이 레이기에나에게 공격받아 독기의 골짜기에 진입할 수 없다고 하여 레이기에나를 토벌하는 퀘스트다.",
        choices: [
            {
                text: "퀘스트를 받고 토벌하러 나선다.",
                roll: {stat: "combat", difficulty: 36},
                success: {
                    result: "빙결시키는 공격에 주의하며 레이기에나를 토벌했다.",
                    effects: {asset: 3, comabt: 2, fame: 1, hp: -3}
                },
                failure: {
                    result: "레이기에나를 토벌했지만 냉기에 몸이 둔해진 사이 공격을 정통으로 당하고 말았다.",
                    effects: {asset: 3, comabt: 1, fame: 1, hp: -7}
                }
            },
            {
                text: "레나에게 연락해 파티로 퀘스트에 나선다.",
                bondChoiceRequirement: { "레나": { unlocked: true } },
                roll: {stat: "combat", difficulty: 40},
                success: {
                    result: "레나가 도와주자 레이기에나의 토벌은 꽤나 할만했다. 토벌 직후 함께 추위에 떨어 몸을 맞붙이며 거점으로 돌아갔다.",
                    effects: {asset: 3, combat: 1, fame: 1, bondAdd:{"레나": 1}}
                },
                failure: {
                    result: "레나의 도움으로 레이기에나를 상대하는것은 할만했지만 무리해서 싸우려다 부상을 당하고 말았다. 토벌이 끝나고 레나는 한기에 떨면서도 당신의 상처를 걱정했다.",
                    effects: {asset: 3, hp: -5, bondAdd:{"레나": 1}}
                }
            },
            {text: "퀘스트를 무시한다.", result: "당신은 이번 퀘스트에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
     {
        id: "battle_event_022",
        progress: 3,
        progress: {min:2, max:3},
        category: "전투",
        spawnChance: 45,
        eventSeenExclusion: "battle_event_022",
        statRequirement: {combat:37},
        checkFactionRequirement: "hunter_guild",
        text: "크샬다오라가 나타나고 격퇴를 위해 각지에서 헌터들이 모여들고 있다. 당신 앞의 게시판에도 크샬다오라 격퇴전이라는 문구가 보인다.",
        choices: [
            {
                text: "퀘스트를 받고 크샬다오라 격퇴에 참전한다.",
                roll: {stat: "combat", difficulty: 37},
                success: {
                    result: "당신은 각지에서 모인 헌터들과 만났고, 얼마 후 크샬다오라가 모습을 드러냈다. 각종 숙련된 헌터들의 전방 지원과 함께 활약을 아끼지 않으며 벌인 격한 전투 끝에 크샬다오라가 물러났다.",
                    effects: {hp: -6, asset: 6, fame: 3, combat: 2, weaponMastery: 4}
                },
                failure: {
                    result: "당신은 각지에서 모인 헌터들과 만났고, 얼마 후 크샬다오라가 모습을 드러냈다. 각종 숙련된 헌터들이 나섰지만 고룡의 힘은 만만치 않았다. 결국 당신은 전투중 부상으로 도중에 전선에서 물러났지만 얼마 후 격퇴전의 성공 소식이 들려올 때 축하 자리에는 참석할 수 있었다.",
                    effects: {hp: -13, asset: 4, fame: 1, combat: 2, weaponMastery: 3}
                } 
            },
            {text: "참전하지 않는다.", result: "당신은 아직은 이런 자리에는 참여하지 않기로 했다."}
        ]
    },
    {
        id: "battle_event_023",
        progress: 2,
        title: "색채에 변이된 라도발킨",
        category: "전투",
        spawnChance: 60,
        eventSeenExclusion: "battle_event_023",
        checkFactionRequirement: "hunter_guild",
        questRequirement: {id: "색채 추적", active: true, min: 0},
        text: "색채 현상을 계속해서 추적하던 도중 변이가 강하게 일어난 라도발킨과 조우했다. 본래의 라도발킨과 다르게 매우 공격적인 행동 양상을 보였다.",
        choices: [
            {
                text: "길드에 보고 후 토벌한다.",
                roll: {stat: "combat", difficulty: 30},
                success: {
                    result: "변이가 발생한 라도발킨은 보다 공격적이고 행동 양상도 달랐다. 라도발킨을 무사히 토벌했지만 더 조사가 필요할듯하다.",
                    effects: {combat: 2, hp: -4, questProgress: {"색채 추적": 1}
                    }
                },
                failure: {
                    result: "변이가 발생한 라도발킨은 보다 공격적이고 행동 양상이 달라 전투가 까다로웠다. 라도발킨을 겨우 토벌했지만 더 조사가 필요할듯하다.",
                    effects: {combat: 1, hp: -8, questProgress: {"색채 추적": 1}
                    }
                }
            },
            {text: "멀리서 살펴보기만 하고 돌아간다.", result: "당장은 직접 뛰어들기보단 안전하게 조사만 하고 복귀했다."}
        ]
    },
    {
        id: "battle_event_024",
        progress: 2,
        title: "고대수의 숲 소탕",
        category: "전투",
        spawnChance: 70,
        eventSeenExclusion: "battle_event_024",
        statRequirement: {combat:27},
        checkFactionRequirement: "hunter_guild",
        text: "길드의 퀘스트가 걸렸다. 고대수의 숲에 서식하는 위험한 몬스터들을 모두 소탕하라는 퀘스트다. 긴 싸움이 되겠지만 완료한다면 값진 보상을 준다고 한다.",
        choices: [
            {
                text: "퀘스트를 받고 소탕하러 나선다.",
                roll: {stat: "combat", difficulty: 34},
                success: {
                    result: "고대수의 숲에서 도스쟈그라스, 안쟈나프 등의 위험한 몬스터들을 모두 소탕하고 보상을 받았다.",
                    effects: {asset: 4, comabt: 2, fame: 1, hp: -4, accessoryRandom: ["accessory_008","accessory_009","accessory_010"]}
                },
                failure: {
                    result: "겨우 소탕을 끝마쳤지만 긴 싸움으로 크고작은 부상을 입게 되었다. 그래도 보상은 받아냈다.",
                    effects: {asset: 3, comabt: 2, fame: 1, hp: -13, accessoryRandom: ["accessory_008","accessory_009","accessory_010"]}
                }
            },
            {text: "퀘스트를 무시한다.", result: "당신은 이번 퀘스트에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },



    {
        id: "request_event_001",
        progress: 1,
        title: "슬슬 선인장의 계절이네요",
        category: "의뢰",
        spawnChance: 80,
        statRequirement: { combat: {max: 5} },
        checkFactionRequirement: "hunter_guild",
        text: "길드의 퀘스트가 걸렸다. 개밋둑의 황야에서 자생하는 식물을 연구하기 위해 작은구술 선인장의 표본들을 채집해달라는 의뢰다.",
        choices: [
            {
                text: "퀘스트를 수주한다.",
                randomOutcomes: [
                    {
                        weight: 85,
                        result: "선인장을 잔뜩 채취해 식물연구소에 가져갔다.",
                        effects: {asset: 1}
                    },
                    {
                        weight: 15,
                        result: "선인장을 잔뜩 채취해 식물연구소에 가져갔다. 도중에 희귀한 식물종의 표본을 함께 발견하여 채집해가자 추가 보수를 받았다.",
                        effects: {asset: 3}
                    }
                ]

            },
            {text: "퀘스트를 무시한다.", result: "당신은 이 퀘스트에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "request_event_002",
        progress: 1,
        title: "정기적 생태 조사",
        category: "의뢰",
        spawnChance: 70,
        checkFactionRequirement: "hunter_guild",
        text: "길드의 퀘스트가 걸렸다. 정기적으로 생태 환경을 조사할 시기가 와서 어떤 숲의 환경을 조사해달라는 퀘스트다. 최근 그 숲에 강한 몬스터가 출몰했다는 뜬소문이 있다.",
        choices: [
            {
                text: "의뢰를 받고 조심히 탐사한다.",
                result: "당신은 위험을 피하며 숲의 생태 환경을 조사했다. 무사히 조사를 마친 당신은 길드로부터 적당한 보상을 받았다.",
                effects: {asset: 1, fame: 1}
            },
            {
                text: "의뢰를 받고 깊이 탐사한다.",
                roll: {stat: "combat", difficulty: 7},
                success: {
                    result: "깊은 숲에서 위협적인 몬스터와 마주쳤지만, 무사히 토벌하는 데 성공했다. 생태 조사에 더해 위험한 몬스터를 토벌한 추가 보수까지 받았다.",
                    effects: {asset: 3, fame: 1}
                },
                failure: {
                    result: "깊은 숲에서 위협적인 몬스터와 마주쳤다. 제대로 대처하지 못한 당신은 부상을 입고 후퇴했다. 조사도 마무리하지 못했다.",
                    effects: {hp: -6, fame: -1}
                }
            },
            {text: "퀘스트를 무시한다.", result: "당신은 이 퀘스트에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "request_event_003",
        progress: 1,
        title: "약초 채집",
        category: "의뢰",
        spawnChance: 60,
        factionSpawnMultiplier: {hunter_guild: 0.3, adventurer: 1.5},
        text: "모험가 협회에서 내건 특정 지역에서만 나는 약초를 채집하는 의뢰다. 깊은 곳까지 들어가면 약초를 많이 찾을 수 있지만 마물과 마주칠 수 있다고 한다.",
        choices: [
            {
                text: "의뢰를 받고 안전한 지역에서 약초를 채집한다.",
                result: "안전한 지역에서 약초를 채집했다. 많이 구하진 못했지만 적당한 보상을 받았다.",
                effects: {asset: 1}
            },
            {
                text: "깊은 곳까지 들어가 많은 약초를 구해온다.",
                randomOutcomes: [
                    {
                        weight: 60,
                        result: "깊은 곳까지 들어가자 정말 약초를 가득 구할 수 있었다. 빠르게 약초를 쓸어담고 복귀했다.",
                        effects: {asset: 3}
                    },
                    {
                        weight: 30,
                        result: "약초를 채집하다가 마물 무리와 만나 전투해야 했다. 그래도 약초는 꽤나 구했다.",
                        effects: {asset: 2, hp: -3}
                    },
                    {
                        weight: 10,
                        result: "강한 마물을 만나 약초를 모으던 자루를 버리고 도망가야 했다.",
                        effects: {hp: -5}
                    }
                ]
            },
            {text: "의뢰를 거절한다.", result: "당신은 이번 의뢰에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "request_event_004",
        progress: 2,
        title: "색채 추적",
        category: "의뢰",
        spawnChance: 55,
        statRequirement: {combat: 22},
        eventSeenExclusion: "request_event_004",
        checkFactionRequirement: "hunter_guild",
        text: "알 수 없는 색채에 휩싸인 동식물이 기이하게 변이된다는 소문이 있다. 몬스터들도 예외는 아니다.\n\n조사가 필요한 현상이지만 알려진 정보가 너무 적다. 조사에 참여한다면 불확실한 위험이 따를 것이다.",
        choices: [
            {
                text: "색채 현상 조사에 참여하기로 한다.",
                randomOutcomes: [
                    {
                        weight: 70,
                        result: "색채 현상의 흔적을 찾아 조사했지만 별다른 단서는 발견하지 못했다. 당신은 지속해서 조사해보기로 한다.",
                        effects: {questAccept: "색채 추적"}
                    },
                    {
                        weight: 30,
                        result: "색채 현상의 흔적을 찾아 조사하다가 신체 조직의 일부가 기이하게 변이된 몬스터와 조우했다. 몬스터는 비정상적으로 높은 공격성을 보였고 길드의 판단 하에 즉시 토벌 퀘스트가 발령됐다.\n\n몬스터는 무사히 토벌했지만 아직 색채 현상에 대한 단서는 부족하다.",
                        effects: {asset: 3, fame: 1, questAccept: "색채 추적"}
                    }
                ]
            },
            {text: "조사에 참여하지 않는다.", result: "당신은 불확실한 미스터리에 참여하지 않기로 했다."}
        ]
    },
    {
        id: "request_event_005",
        progress: 1,
        title: "재료 운송",
        category: "의뢰",
        spawnChance: 70,
        statRequirement: { combat: 5 },
        factionSpawnMultiplier: {hunter_guild: 0.5, adventurer: 1.5},
        text: "모험가 협회에서 내건 특정 물품을 무사히 운송하는 의뢰다. 운송하는 경로에 산적이 출몰한다는 소문이 있다.",
        choices: [
            {
                text: "의뢰를 수주한다.",
                randomOutcomes: [
                    {
                        weight: 60,
                        result: "무사히 물품을 운송하고 보수를 받았다.",
                        effects: {asset: 2, fame: 1}
                    },
                    {
                        weight: 30,
                        result: "운송 도중 산적과 마주쳐 싸워야 했다. 시간이 조금 지연됐지만 운송은 마쳤다.",
                        effects: {asset: 1, hp: -2}
                    },
                    {
                        weight: 10,
                        result: "운송 도중 산적에게 기습당해 물품을 빼앗겼다.",
                        effects: {fame: -3, hp: -4}
                    }
                ]
            },
            {text: "의뢰를 거절한다.", result: "당신은 이번 의뢰에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "request_event_006",
        progress: 2,
        title: "호랑이 굴에 가야 고기를 얻는다",
        category: "의뢰",
        spawnChance: 70,
        checkFactionRequirement: "hunter_guild",
        text: "길드의 게시판에 퀘스트가 걸렸다. 독기의 골짜기에서 나는 고기와 각종 식재료들을 구해달라는 퀘스트다.",
        choices: [
            {
                text: "의뢰를 수주한다.",
                randomOutcomes: [
                    {
                        weight: 70,
                        result: "독기의 골짜기를 찾아가 각종 식재료들을 구해오고 보수를 받았다.",
                        effects: {asset: 2, fame: 1}
                    },
                    {
                        weight: 20,
                        result: "독기의 골짜기에서 식재료들을 구해오는 과정에서 적대적인 몬스터들과 만나 충돌이 있었다.",
                        effects: {asset: 2, fame: 1, hp: -3}
                    },
                    {
                        weight: 10,
                        result: "독기의 골짜기를 찾아갔다가 운 좋게 희귀한 식재료를 잔뜩 구해가자 많은 보수를 받았다.",
                        effects: {asset: 4, fame: 1 }
                    }
                ]
            },
            {text: "퀘스트를 무시한다.", result: "당신은 이 퀘스트에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "encounter_event_001",
        progress: 1,
        title: "취객",
        category: "조우",
        eventSeenExclusion: "encounter_event_001",
        spawnChance: 30,
        traitExclusion: "원탁의 기사와 만남",
        text: "모험 중 방문한 여관에서, 잔뜩 취한 취객을 만났다. 헝클어진 금발의 그녀가 자신의 활을 당신에게 보여준다.\n\n\"내가, 응? 취한 상태에서도 활솜씨론 져본적이 없거든. 술 한 병 사주면 보여줄 수도 있는데... 헤헤.\"",
        choices: [
            {
                text: "술을 한 병 사준다.",
                result: "\"에헤헤, 역시 궁금했지?\"\n\n그녀는 정말로 취한 상태에서 연달아 세 발을 과녁 중앙에 꽂았다. 화살 위에 화살이 꽂혔다.\n\n하지만 당신은 밤을 새도록 그녀의 술주정을 받아줘야 했다.",
                effects: {asset: -1, fame: 1, traitsAdd: "원탁의 기사와 만남", eventFlagsAdd: "취객"}
            },
            {
                text: "적당히 호응해주고 흘려보낸다.",
                result: "\"아니이, 내가 그래서 그 때...!\" \n그녀는 당신이 대충 맞장구를 쳐주자 쉬지 않고 이야기를 하다가 테이블에서 그대로 잠들었다.",
                effects: {traitsAdd: "원탁의 기사와 만남", eventFlagsAdd: "취객"}
            },
            {text: "관심이 없다고 한다.", result: "\"에, 정말?\"\n\n그녀는 실망한듯 보인다. 하지만 저런 취객은 피하는 게 상책이다."}
        ]
    },
    {
        id: "encounter_event_002",
        progress: {min: 1, max: 2},
        title: "신성교의 수녀",
        category: "조우",
        spawnChance: 20,
        traitExclusion: "신성교 신도",
        text: "모험 중 머물던 마을에서 수녀를 만났다. 그녀는 자신을 신성교의 신도라 소개했다.",
        choices: [
            {
                text: "봉사에 감사하다고 한다.",
                result: "그녀는 기뻐하며 신성교에 관한 여러 이야기를 해주었다.",
                effects: {fame: 1}
            },
            {
                text: "축복을 받고 싶다고 한다.",
                result: "그녀는 당신을 축복해주었다. 축복하는데 단검을... 꺼낸 이유는 묻지 말자.",
                effects: {hp: 15}
            },
            {
                text: "신성교를 따르고 싶다고 한다.",
                statRequirement: {fame: 5},
                result: "그녀는 기뻐하며 당신을 교회로 데려갔고, 세례를 받았다.",
                effects: {traitsAdd: "신성교 신도", fame: 2}
            }
        ]
    },
    {
        id: "encounter_event_003",
        progress: 1,
        title: "숙련된 헌터의 조언",
        category: "조우",
        spawnChance: 85,
        eventSeenExclusion: "encounter_event_003",
        statRequirement: { combat: {min :4, max: 13} },
        checkFactionRequirement: "hunter_guild",
        text: "퀘스트에 나섰다가 한 헌터를 만났다. 숙련자로 보이는 그는 당신의 싸움을 보고 솜씨를 눈여겨봤다며 자신에게 더 많은 것을 배워볼 것을 제안한다.",
        choices: [
            {
                text: "무기술을 알려달라고 한다.",
                result: "그는 숙련된 시범을 여럿 보이며 당신에게 무기 다루는 기초적인 노하우를 전수해주었다.",
                effects: {weaponMastery: 3, traitsAdd: "숙련된 헌터에게 배움"}
            },
            {
                text: "전투 감각을 전수해달라고 한다.",
                result: "그는 몇가지 이론을 이야기해주더니 당신을 퀘스트에 데려가 실전에서 대응하는 기초적인 방법들을 전수해주었다.",
                effects: {combat: 1, traitsAdd: "숙련된 헌터에게 배움"}
            },
            {
                text: "몬스터의 대응법을 알려달라고 한다.",
                result: "그는 몬스터에 대한 이론과 자신만이 아는 유용한 정보들을 전수해주었다.",
                effects: {bossAttackBonus: 2, bossDefenseBonus: 2, traitsAdd: "숙련된 헌터에게 배움"}
            },
            {text: "사양한다.", result: "당신은 바쁜 일이 있어 정중히 사양했다."}
        ]
    },
    {
        id: "encounter_event_004",
        progress: 1,
        title: "수상한 도망자",
        category: "조우",
        spawnChance: 50,
        eventSeenExclusion: "encounter_event_004",
        text: "숨을 몰아쉬는 행인과 마주쳤다. 두건과 로브로 얼굴과 몸을 가렸으며 남성인지 여성인지도 알 수가 없다.\n   \n\"곤란한 상황에 처해서 말입니다만, 잠시 도와주시겠습니까?\"\n   \n\"쫓아오는 이들로부터 잠깐만 숨겨주세요. 바로 사례해드리겠습니다.\"\n   \n멀리서 무기를 들고 뒤따라오는 사람들이 보인다.",
        choices: [
            {
                text: "행인을 숨겨준다.",
                randomOutcomes: [
                    {
                        weight: 60,
                        result: "추적자들은 눈치채지 못하고 당신을 지나쳤다. 행인은 곧바로 두둑한 주머니를 건넸다.",
                        effects: {asset: 3}
                    },
                    {
                        weight: 40,
                        result: "추적자들에게 들켰다. 당신도 의심받았다.",
                        effects: {fame: -2}
                    }
                ]
            },
            {
                text: "거절한다",
                result: "\"아쉽게 됐습니다.\"\n\n행인은 추적자들에게 잡혀가며 나에게서 시선을 떼지 않았다. 별다른 일은 없었다."
            }
        ]
    },
    {
        id: "encounter_event_005",
        eventSeenExclusion: "encounter_event_005",
        progress: {min: 1, max: 2},
        statRequirement: {
            hp: {max: 80}, combat: {max:20}
        },
        title: "수상한 약사",
        category: "조우",
        spawnChance: 50,
        text: "골목에서 수상한 차림의 남성을 만났다. 그는 자신이 약사라고 소개하며 물품들을 보여준다.",
        choices: [
            {
                text: "치료제를 하나 산다.",
                statRequirement: {asset: 5},
                result: "그의 약은 어딘가 수상했지만 효과는 확실했다.",
                effects: {hp: 12, asset: -5}
            },
            {
                text: "강화제를 하나 산다.",
                statRequirement: {asset: 5},
                result: "그의 약은 어딘가 수상했지만 효과는 확실했다.",
                effects: {combat: 1, asset: -5}
            },
            {text: "거절한다.", result: "그는 아쉽다는 말을 남기고 돌아갔다."}
        ]
    },
    {
        id: "encounter_event_006",
        progress: 2,
        title: "언쟁",
        category: "조우",
        spawnChance: 50,
        checkFactionRequirement: "hunter_guild",
        text: "퀘스트를 마치고 주점에 들어와 자리를 잡은 참에, 건너편에서 고성으로 서로 삿대질을 하는 모습이 보인다.\n\"아니, 아니! 자고로 몬스터의 부위를 썰어내는 법이라 하면 태도로 몰아치는 것이 제일이지.\"\n\"모르는 소리! 대검의 모아베기로 몬스터의 머리를 한 번에 노린다면 일격 필살 아닌가!\"\n\"난 에이즈야.\"\n\n무언가 심오한 논의를 하는 것 같아, 잠시 멈추어 서서 듣고 있는데...\n그들이 그런 당신을 보고 말을 걸었다.\n\n\"그대! 척 보아도 힘 좀 쓰는 헌터군!\"\n\"답해보게, 가장 우수한 무기가 무엇인가!\"",
        choices: [
            {
                text: "태도가 제일이다.",
                result: "\"현명하군!\"\n제일 앞에서 술잔을 들고 목청을 높이던 자가 껄껄 웃는다. 그는 기분이라며 당신에게 술 한 잔을 사주었다.",
                effects: {fame: 1, hp: 5}
            },
            {
                text: "대검이 제일이다.",
                result: "\"뭘 좀 아는군 그래!\"\n등에 큼직한 대검을 맨 자가 마음에 든다는 듯 당신을 보고 웃으며 기분이라고 자신이 구해온 희귀한 소재를 건네주었다.",
                effects: {fame: 1, asset: 3}
            },
            {
                text: "랜스가 제일이다.",
                result: "\"인과 관계라고 하죠.. 결과가 있으면 원인이 있는법.\"\n\"길드가 존재하는것도.. 결과가 있었기 때문에 길드라는 원인이 생긴거일수도 있을거에요...\"\n\"무기도 그렇죠,,, 무기가 왜 나왔느냐는 다들 아실거에요...\"\n\n제일 뒤에 있던 자는 당신을 보고 흡족해했다.",
                effects: {fame: 3}
            },
            {
                text: "태도도, 대검도, 모두 쓰임새가 있다.",
                result: "\"흐음.\"\n세 사람은 불편한 듯 불퉁한 표정을 짓는다.\n\"정론이네.\"\n\"정론이지.\"\n\"우리도 그걸 모르는게 아니야...\"\n\n\n아무 일도 일어나지 않았다."
            }
        ]
    },
    {
        id: "encounter_event_007",
        progress: 2,
        title: "다시 만난 헌터",
        category: "조우",
        spawnChance: 65,
        eventSeenExclusion: ["encounter_event_007","encounter_event_008"],
        checkFactionRequirement: "hunter_guild",
        traitRequirement: "숙련된 헌터에게 배움",
        text: "퀘스트를 마치고 거점으로 귀환하다가 이전에 숙련된 기술을 가르쳐주던 헌터를 다시 만났다. 그는 잘 성장하고 있는지 궁금하다며 도움이 필요하면 말하라고 한다.",
        choices: [
            {
                text: "무기술을 더욱 전문적으로 알려달라고 한다.",
                result: "그는 숙련된 시범을 여럿 보이며 당신에게 무기 다루는 전문적인 노하우를 전수해주었다.",
                effects: {weaponMastery: 5}
            },
            {
                text: "전투 감각을 전수해달라고 한다.",
                result: "그는 자신의 경험을 이야기해주더니 당신을 퀘스트에 데려가 실전의 감걱을 익히는 과정을 도와주었다.",
                effects: {combat: 2}
            },
            {
                text: "강한 몬스터의 대응법을 알려달라고 한다.",
                result: "그는 강한 몬스터들이 어떻게 행동하고 그에 어떻게 대처하면 유용한지 방대한 지식을 풀어주었다.",
                effects: {bossAttackBonus: 3, bossDefenseBonus: 2}
            },
            {text: "사양한다.", result: "당신은 바쁜 일이 있어 정중히 사양했다."}
        ]
    },
    {
        id: "encounter_event_008",
        progress: 2,
        title: "비자발적 참여",
        category: "조우",
        spawnChance: 50,
        eventSeenExclusion: ["encounter_event_007","encounter_event_008"],
        checkFactionRequirement: "hunter_guild",
        text: "당신은 퀘스트 게시판을 보며 오늘은 특별히 참여할 퀘스트가 없어 한가한 날이 되겠다고 생각하던 참이었다. \n\n\"안녕! 퀘스트 찾고있어?\"\n\n갑작스럽게 나타나 친숙하다는듯이 말하는 낯선 목소리에 돌아보자 조금 앳돼보이는 남성과 붉은 머리의 작은 소녀가 있었다.\n\n\"주, 주인님, 너무 갑작스럽게 다가가시면 이분도...\"\n\n\"괜찮아, 히나! 원래 헌터들은 다 친해! 그나저나 나랑 퀘스트 같이 갈래?\"\n\n당신이 대답, 아니, 무슨 퀘스트인지 물어보기도 전에 그가 손목을 붙잡고 끌고갔다.",
        choices: [
            {
                text: "붙잡히고 말았다...",
                result: "그가 데려간 퀘스트는... 위험도 6의 토벌이었다. 세상에. 그는 한 손으로 커다란 톱을 들고, 한 손으로는 당신의 손목을 붙잡은 채 날듯이 뛰어다니면서 용이 해체되는 것을 보여줬다.\n\n\"어때? 재밌었지?\"\n\n...적어도 그에게 끌려다니면서 본 장면들은 잊혀지지는 않을 경험이었다.",
                effects: { combat: 2, weaponMastery: 2, fame: 2 }
            }
        ]
    },
    {
        id: "encounter_event_009",
        progress: 2,
        title: "수련하는 헌터들",
        category: "조우",
        spawnChance: 60,
        eventSeenExclusion: "encounter_event_009",
        statRequirement: {fame: 12},
        checkFactionRequirement: "hunter_guild",
        text: "헌터에게 무기술은 자존심이다. 무기술을 단련하는 헌터들의 모임에서 당신을 초대했다.",
        choices: [
            {
                text: "함께 수련한다.",
                result: "서로의 무기를 맞대고 노하우를 공유하며 오래도록 무기술을 단련했다.",
                effects: {weaponMastery: 4, comabt: 1}
            },
            {
                text: "헌터들과 친목을 다진다.",
                result: "헌터들과 서로의 무기에 대한 이야기를 늘여놓으며 친목을 다졌다.",
                effects: {fame: 2}
            },
            {text: "거절한다.", result: "당신은 바쁘다며 정중히 사양했다."}
        ]
    },
    {
        id: "rest_event_001",
        statRequirement: { hp: {max: 65} },
        title: "회복 시간",
        category: "정비",
        spawnChance: 90,
        text: "모험을 반복하다 보면 피로와 상처가 누적되어 회복이 필요할 때가 온다.",
        choices: [
            {
                text: "전문 치료원에서 치료를 받는다.",
                statRequirement: {asset: 16},
                result: "지갑은 얇아졌어도, 몸에 활기가 돌았다.",
                effects: {asset: -16, hp: 25}
            },
            {
                text: "효과 좋은 약을 산다.",
                statRequirement: {asset: 7},
                result: "비싼 약은 제 값을 했다.",
                effects: {asset: -7, hp: 18}
            },
            {
                text: "집에서 휴식을 취한다.",
                result: "좀 자면 나을 것이다.",
                effects: {hp: 10}
            }
        ]
    },
    {
        id: "rest_event_002",
        progress: {min: 1, max: 4},
        title: "안쟈나프의 소재",
        category: "정비",
        spawnChance: 100,
        traitRequirement: "안쟈나프의 소재를 보유",
        statRequirement: {asset: 10},
        checkFactionRequirement: "hunter_guild",
        text: "당신은 안쟈나프를 처치하고 얻은 소재를 어떻게 사용할지 고민한다.",
        choices: [
            {
                text: "소재로 쌍검을 제작한다.",
                result: "안쟈나프의 소재로 쌍검을 제작했다.",
                effects: {asset: -10, traitsRemove: "안쟈나프의 소재를 보유", weaponsAdd: "anjanath_dual_blade"}
            },
            {
                text: "소재로 건랜스를 제작한다.",
                result: "안쟈나프의 소재로 건랜스를 제작했다.",
                effects: {asset: -10, traitsRemove: "안쟈나프의 소재를 보유", weaponsAdd: "anjanath_gunlance"}
            },
            {
                text: "소재로 해머를 제작한다.",
                result: "안쟈나프의 소재로 해머를 제작했다.",
                effects: {asset: -10, traitsRemove: "안쟈나프의 소재를 보유", weaponsAdd: "anjanath_hammer"}
            },
            {
                text: "소재로 라이트보우건을 제작한다.",
                result: "안쟈나프의 소재로 라이트보우건을 제작했다.",
                effects: {asset: -10, traitsRemove: "안쟈나프의 소재를 보유", weaponsAdd: "anjanath_light_bowgun"}
            },
            {
                text: "판매한다.",
                result: "소재를 판매했다.",
                effects: {asset: 18}
            }
        ]
    },
    {
        id: "rest_event_003",
        progress: {min: 1, max: 4},
        title: "리오레우스의 소재",
        category: "일상",
        spawnChance: 100,
        traitRequirement: "리오레우스의 소재를 보유",
        statRequirement: {asset: 14},
        checkFactionRequirement: "hunter_guild",
        text: "당신은 리오레우스의 소재를 어떻게 사용할지 고민한다.",
        choices: [
            {
                text: "소재로 태도를 제작한다.",
                result: "리오레우스의 소재로 태도를 제작했다.",
                effects: {asset: -14, traitsRemove: "리오레우스의 소재를 보유", weaponsAdd: "rathalos_long_sword"}
            },
            {
                text: "소재로 활을 제작한다.",
                result: "리오레우스의 소재로 활을 제작했다.",
                effects: {asset: -14, traitsRemove: "리오레우스의 소재를 보유", weaponsAdd: "rathalos_bow"}
            },
            {
                text: "소재로 랜스를 제작한다.",
                result: "리오레우스의 소재로 랜스를 제작했다.",
                effects: {asset: -14, traitsRemove: "리오레우스의 소재를 보유", weaponsAdd: "rathalos_lance"}
            },
            {
                text: "판매한다.",
                result: "소재를 판매했다.",
                effects: {asset: 24}
            }
        ]
    },
    {
        id: "store_event_001",
        eventSeenExclusion: "store_event_001",
        progress: {min: 1, max: 2},
        title: "장비 상점",
        category: "구매",
        spawnChance: 75,
        statRequirement: {asset: 7},
        text: "거리에서 발견한 무기 상점에 진열된 장비들이 눈에 들어온다. 당신은 지금 쥔 장비와 비교해본다.",
        choices: [
            {
                text: "고급 무기를 구매한다.",
                statRequirement: {asset: 15},
                result: "비싼 무기를 구매했다.",
                effects: {
                    asset: -15,
                    weaponRandom: ["heavy_mace", "long_spear", "enchanted_rifle", "grimoire"]
                }
            },
            {
                text: "일반 무기를 구매한다.",
                statRequirement: {asset: 7},
                result: "새로운 무기를 구매했다.",
                effects: {
                    asset: -7,
                    weaponRandom: ["iron_sword", "war_hammer", "halberd", "hunter_bow", "arcane_staff"]
                }
            },
            {text: "그냥 지나친다.", result: "지금으로도 충분하다."}
        ]
    },
    {
        id: "store_event_002",
        eventSeenExclusion: "store_event_002",
        progress: {min: 1, max: 2},
        title: "장신구 상인",
        category: "구매",
        spawnChance: 75,
        statRequirement: {asset: 7},
        text: "장신구를 판매하는 상인과 마주쳤다. 유용한 장신구들을 구해왔다며 거래할것을 제안한다.",
        choices: [
            {
                text: "장신구를 구매한다.",
                statRequirement: {asset: 7},
                result: "장신구를 구매했다.",
                effects: {
                    asset: -7,
                    accessoryRandom: ["accessory_001", "accessory_002"]
                }
            },
            {text: "그냥 지나친다.", result: "당신은 흥미가 없었다."}
        ]
    },
    {
        id: "store_event_003",
        progress: {min: 1, max: 2},
        title: "헌터의 장비",
        category: "구매",
        spawnChance: 40,
        statRequirement: {asset: 20},
        checkFactionRequirement: "hunter_guild",
        text: "헌터로 생활하다보면 하나의 무기만이 아니라 다양한 무기를 쓸 상황이 온다. 당신은 새로운 무기의 구매를 고민한다.",
        choices: [
            {
                text: "헌터식 태도를 구매한다.",
                statRequirement: {asset: 20},
                result: "헌터들이 사용하는 태도를 구매했다.",
                effects: {asset: -20, weaponsAdd: "hunter_long_sword"}
            },
            {
                text: "헌터식 해머를 구매한다.",
                statRequirement: {asset: 20},
                result: "헌터들이 사용하는 해머를 구매했다.",
                effects: {asset: -20, weaponsAdd: "hunter_hammer"}
            },
            {
                text: "헌터식 랜스를 구매한다.",
                statRequirement: {asset: 20},
                result: "헌터들이 사용하는 랜스를 구매했다.",
                effects: {asset: -20, weaponsAdd: "hunter_lance"}
            },
            {text: "그냥 지나친다.", result: "지금으로도 충분하다."}
        ]
    },
    {
        id: "store_event_004",
        progress: {min:2, max:3},
        title: "무역 마차",
        category: "조우",
        spawnChance: 60,
        statRequirement: {asset: 27},
        checkFactionRequirement: "hunter_guild",
        text: "마을에 먼 곳에서 온 상단의 마차들이 들어왔다. 진귀한 몬스터 소재들을 가지고 왔다고 한다. 당신은 그중 하나를 살펴봤다.",
        choices: [
            {
                text: "안쟈나프의 소재를 구매한다.",
                result: "안쟈나프의 소재를 구매했다.",
                effects: {asset: -18, traitsAdd: "안쟈나프의 소재를 보유"}
            },
            {
                text: "리오레우스의 소재를 구매한다.",
                result: "리오레우스의 소재를 구매했다.",
                effects: {asset: -27, traitsAdd: "리오레우스의 소재를 보유"}
            },
            {text: "상품을 사지 않고 돌아간다.", result: "당신에겐 살만한 상품이 없었다."}
        ]
    },
    {
        id: "store_event_005",
        progress: {min: 2, max: 3},
        title: "떠돌이 상인",
        category: "조우",
        spawnChance: 25,
        eventSeenExclusion: "store_event_005",
        statRequirement: {asset: 20},
        factionSpawnMultiplier: {adventurer: 1.5},
        text: "길에서 두꺼운 코트를 쓴 자를 마주쳤다. 특이한 모자를 쓴 그자는 자신을 행상인이라 소개했다.\n        \n\"어디서도 못 구하는 것들이지. 그렇고말고. 하나 사겠어? 진귀한 걸로.\"\n\n그자는 허리춤의 열쇠들을 짤랑이며 특이하게 생긴 물건들을 들여놓았다.",
        choices: [
            {
                text: "허리춤의 열쇠를 달라고 한다.",
                statRequirement: {asset: 70},
                result: "\"...이걸 사겠다고? 정말로 이것을.\"\n\n상인은 잠시간 고민하더니 이내 거래를 결정했다.\n\n\"잘 써보라고. 보는 눈이 좋아.\"",
                effects: {asset: -70, traitsAdd: "관문열쇠를 얻음"}
            },
            {
                text: "진귀한 무기를 구매한다.",
                statRequirement: {asset: 40},
                result: "특이하게 생긴 무기를 구매했다. 상인은 표정이 변하지 않았지만 거래에 만족스러운듯 보인다.\n\"잘 쓰도록 해. 아깝지 않게.\"",
                effects: {
                    asset: -40,
                    weaponRandom: ["necronomicon_replica", "tentacle_sword", "broken_paladin_hammer"]
                }
            },
            {
                text: "진귀한 기력 포션을 구매한다.",
                statRequirement: {asset: 20},
                result: "특이한 색상의 포션을 구매했다. 상인은 흥얼거리며 돈을 받아갔다.\n\"잘 선택했어. 그렇고말고.\"",
                effects: {asset: -20, hp: 40}
            },
            {
                text: "보물지도를 구매한다.",
                statRequirement: {asset: 20},
                result: "상인에게서 알 수 없는 보물지도를 구매했다.\n                \n\"모험은 즐거운 법이지. 그렇고말고.\"",
                effects: {asset: -20, traitsAdd: "보물지도를 얻음"}
            },
            {text: "사양하고 지나친다.", result: "당신은 정중히 사양하고 그자를 지나쳤다. 그자는 입맛을 다시듯 아쉬워한다."}
        ]
    },

    {
        id: "accident_event_001",
        progress: 1,
        title: "갑작스러운 폭우",
        category: "돌발",
        spawnChance: 25,
        statRequirement: {asset: 4, hp: 10},
        text: "먼 곳에서 돌아가던 길, 갑작스럽게 폭우가 내리기 시작한다. 당신은 마차를 빌릴까 하지만, 이런 날씨에 마차는 더 많은 금액을 요구했다.",
        choices: [
            {
                text: "비싼 돈을 들여 마차를 타고 돌아간다.",
                statRequirement: {asset: 4},
                result: "예상 외의 지출을 감수해야 했지만 안전하게 돌아갔다.",
                effects: {asset: -4}
            },
            {
                text: "직접 폭우 속을 헤쳐 걸어간다.",
                result: "지출을 면했지만 돌아가는 길은 험했다. 이후 당신은 며칠간 감기를 앓았다.",
                effects: {hp: -3}
            }
        ]
    },
    {
        id: "accident_event_002",
        eventSeenExclusion: "accident_event_002",
        progress: 2,
        title: "캠프에서의 야습",
        category: "돌발",
        spawnChance: 35,
        statRequirement: {combat: 32},
        checkFactionRequirement: "hunter_guild",
        text: "퀘스트에 나갔다가 날이 저물어 캠프에서 휴식하던 중, 밖에서 위험한 몬스터가 접근한듯한 소리가 들려온다.",
        choices: [
            {
                text: "몬스터와 정면으로 맞선다.",
                roll: {stat: "combat", difficulty: 38},
                success: {
                    result: "몬스터와 정면으로 싸워서 캠프를 지켰다. 이후 길드에는 정당방위로 보고됐다.",
                    effects: {weaponMastery: 2}
                },
                failure: {
                    result: "몬스터와 정면으로 싸워서 캠프를 지켰지만, 부상을 입어 퀘스트는 지연됐다. 이후 길드에서 몬스터에 대응한 것은 정당방위로 보고됐다.",
                    effects: {hp: -8}
                }
            },
            {
                text: "몬스터의 주의를 돌리고 빠져나간다.",
                randomOutcomes: [
                    {weight: 60, result: "몬스터가 다른 곳에 주의를 돌린 사이 빠져나갔다."},
                    {
                        weight: 40,
                        result: "빠져나가다가 몬스터에게 발각되어 공격받았다.",
                        effects: {hp: -5}
                    }
                ]
            }
        ]
    },

    {
        id: "exploration_event_001",
        eventSeenExclusion: "exploration_event_001",
        progress: {min: 1, max: 2},
        title: "희귀한 약초",
        category: "탐험",
        spawnChance: 20,
        text: "모험 중 희귀한 약초를 발견했다. 건강과 기력에 뛰어난 효과가 있다고 알려진 약초다.",
        choices: [
            {
                text: "약초로 약을 지어 먹는다.",
                result: "약효에 대한 소문의 내용이 정말이었다. 당신은 몸에 활기가 도는 것을 느꼈다.",
                effects: {hp: 8, combat: 1}
            },
            {
                text: "약초를 판다.",
                result: "희귀한 약초는 그 이름값을 하며 비싸게 팔렸다.",
                effects: {asset: 7}
            }
        ]
    },
    {
        id: "exploration_event_002",
        progress: 2,
        title: "떠밀려온 상자",
        category: "탐험",
        spawnChance: 40,
        text: "해변을 걷던 중, 해변가에서 따개비 붙은 상자를 발견했다. 어디선다 파도에 떠밀려온듯하다.",
        choices: [
            {
                text: "상자를 열어본다.",
                randomOutcomes: [
                    {
                        weight: 40,
                        result: "상자를 까보자 값진 패물들이 제법 있었다.",
                        effects: {asset: 7}
                    },
                    {
                        weight: 40,
                        result: "상자에는 사용할 수 있는 무기가 들어있었다.",
                        effects: {
                            weaponRandom: [
                                "iron_sword",
                                "war_hammer",
                                "halberd",
                                "hunter_bow",
                                "arcane_staff",
                                "enchanted_rifle",
                                "long_spear"
                            ]
                        }
                    },
                    {weight: 20, result: "썩은 생선뿐이었다."}
                ]
            },
            {text: "무시한다.", result: "당신은 모르는 물건은 건드리지 않기로 했다."}
        ]
    },
    {
        id: "exploration_event_003",
        eventSeenExclusion: "exploration_event_003",
        progress: {min: 2, max: 3},
        title: "이름 없는 유적",
        category: "발견",
        spawnChance: 1,
        factionSpawnMultiplier: {hunter_guild: 1.5},
        text: "야생 구역을 탐사하던 도중 정체불명의 버려진 건물을 발견했다.",
        choices: [
            {
                text: "건물을 탐사해본다.",
                result: "건물에서 버려진 무기를 발견했다. 알 수 없는 기술로 만들어진 신비한 무기였다.",
                effects: {
                    weaponRandom: ["nameless_sword", "nameless_gun"],
                    traitsAdd: "이름 없는 일족의 유물을 발견함"
                }
            },
            {text: "지나친다.", result: "당신은 버려진 건물에 그다지 관심을 가지지 않았다."}
        ]
    },
    {
        id: "exploration_event_004",
        eventSeenExclusion: "exploration_event_004",
        progress: 2,
        title: "진귀한 소재의 몬스터",
        category: "모험",
        spawnChance: 40,
        checkFactionRequirement: "hunter_guild",
        text: "자원 채집 퀘스트를 수행하던 중, 고급 소재를 가진 희귀 몬스터를 발견했다. 소재를 얻는다면 꽤나 비싼 값에 팔거나 장비를 강화하는데 쓸 수 있겠지만, 길드의 허가 없이 사적으로 몬스터를 수렵하는 것은 규정에 위반된다.",
        choices: [
            {
                text: "몬스터를 수렵해 소재를 팔고, 길드에는 정당방위로 보고한다.",
                roll: {stat: "fame", difficulty: 34},
                success: {
                    result: "몬스터를 수렵하고 소재를 챙겼다. 소재는 비싸게 팔렸다. 길드에는 몬스터에게 공격받아 정당방위로 대응했다고 보고됐지만 접수원은 어딘가 의심스러운 눈치였다.",
                    effects: {asset: 18, fame: -2}
                },
                failure: {
                    result: "길드는 당신의 변명을 믿지 않았다.",
                    effects: {
                        fame: -12,
                        traitsAdd: "길드의 경고를 받음",
                        stacks: {guild_admonition: 1}
                    }
                }
            },
            {
                text: "몬스터를 수렵해 소재로 장비를 강화하고, 길드에는 정당방위로 보고한다.",
                roll: {stat: "fame", difficulty: 34},
                success: {
                    result: "몬스터를 수렵하고 소재를 챙겼다. 소재는 장비의 성능을 크게 올려줬다. 길드에는 몬스터에게 공격받아 정당방위로 대응했다고 보고됐지만 접수원은 어딘가 의심스러운 눈치였다.",
                    effects: {combat: 2, fame: -2}
                },
                failure: {
                    result: "길드는 당신의 변명을 믿지 않았다.",
                    effects: {
                        fame: -12,
                        traitsAdd: "길드의 경고를 받음",
                        stacks: {guild_admonition: 1}
                    }
                }
            },
            {text: "길드의 규정과 헌터의 신념이 더욱 중요하다.", result: "몬스터가 떠나갈 때까지 기다렸다가 자원을 채집했다."}
        ]
    },
    {
        id: "exploration_event_005",
        progress: {min: 2, max: 3},
        title: "색채에 변이된 숲",
        category: "모험",
        spawnChance: 60,
        eventSeenExclusion: "exploration_event_005",
        checkFactionRequirement: "hunter_guild",
        questRequirement: {id: "색채 추적", active: true, max: 2},
        text: "색채 현상을 계속해서 추적하던 도중 광범위하게 식물들이 색채에 변이된 숲을 발견했다.",
        choices: [
            {
                text: "숲에 들어가 조사해본다.",
                randomOutcomes: [
                    {
                        weight: 50,
                        result: "색채에 변이된 식물들을 조사했다. 조사 결과 식물들은 이미 모두 죽어있었다.",
                        effects: {
                            questProgress: {"색채 추적": 1}
                        }
                    },
                    {
                        weight: 50,
                        result: "이상 행동을 보이는 동물들을 조사했다. 살펴본 결과 본래의 습성을 거의 잃어버린듯했다.",
                        effects: {
                            questProgress: {"색채 추적": 1}
                        }
                    }
                ]
            },
            {text: "무엇이 있을지 모르니 들어가지 않는다.", result: "당장은 직접 뛰어들기보단 안전하게 보고만 하고 복귀했다."}
        ]
    },


    {
        id: "daily_event_001",
        progress: 2,
        title: "훈련장",
        category: "일상",
        spawnChance: 50,
        statRequirement: {combat: { max: 30 }},
        text: "전투 훈련장에 방문했다. 어떤 훈련을 할까?",
        choices: [
            {
                text: "무기술을 단련한다.",
                result: "당신은 무기를 다루는 법을 전문적으로 단련했다.",
                effects: {weaponMastery: 3}
            },
            {
                text: "전투 감각을 익힌다.",
                result: "당신은 훈련장의 사람들과 함께 전투 감각을 익히는 훈련을 했다.",
                effects: {combat: 1}
            }
        ]
    },
    {
        id: "daily_event_002",
        progress: 2,
        title: "무기 시연회",
        category: "조우",
        spawnChance: 50,
        checkFactionRequirement: "hunter_guild",
        eventSeenExclusion: "daily_event_002",
        text: "거점의 집회소가 떠들석하다. 보아하니 누군가 희귀한 소재로 무기를 만들었다며 시연회를 보인다고 한다.",
        choices: [
            {
                text: "직접 시연해보겠다고 나선다.",
                roll: {stat: "combat", difficulty: 20},
                success: {
                    result: "당신이 나서서 무기를 잡아본다. 안정적인 감각이 손에 들어왔다. 당신이 화려한 무기술을 선보이자 구경꾼들이 감탄했다. 정작 개최자는 무기보다 당신에게 이목이 쏠려 마음에 안 드는 모양이다.",
                    effects: {asset: 1, fame: 4}
                },
                failure: {
                    result: "당신이 나서서 무기를 쥐고 무기술을 선보이려 했지만 반응은 영 미적지근했다... 구경꾼들은 제 할일이 있다며 모두 흩어졌다.",
                    effects: { fame: -2 }
                }
            },
            {text: "시연을 구경한다.", result: "당신은 화려한 무기의 시연을 구경했다. 이후 그 장면을 되새기며 무기술을 연습해봤다.",
                effects: {weaponMastery:2}
            }
        ]
    },
    {
        id: "daily_event_003",
        progress: {min:2, max:3},
        title: "마을 축제",
        category: "일상",
        spawnChance: 50,
        eventSeenExclusion: "daily_event_003",
        checkFactionRequirement: "hunter_guild",
        text: "마을에서 풍요와 평화를 기원하며 축제가 열렸다. 화려한 구경거리와 다양한 먹거리로 거리가 떠들썩해졌다.",
        choices: [
            {
                text: "값비싼 특산 음식을 먹어본다",
                result: "평소 안 먹어보던 특산 요리를 먹어봤다. 혀끝에 남은 부드러운 맛이 잊혀지지 않았다.",
                effects: { asset: -4, hp: 14 }
            },
            {
                text: "헌터들의 술자리에 참여한다.",
                result: "각지에서 모인 헌터들과 술잔을 기울이며 해가 지고 달이 넘어가도록 각자의 무용담을 떠들었다.",
                effects: { fame: 3, hp: 5 }
            },
            {
                text: "레나와 축제를 구경하자고 한다.",
                bondChoiceRequirement: { "레나": { unlocked: true } },
                result: "레나를 만나 축제에 참여하기로 했다. 들뜬 그녀와 함께 각종 음식들을 먹어보며 밤이 깊도록 즐겼다. 헤어질 때, 그녀는 당신의 손을 맞잡고 또 이렇게 같이 놀자며 밝게 웃어보였다.",
                effects: { hp: 6, bondAdd:{ "레나": 1} }
            }
        ]
    },
    {
        id: "daily_event_004",
        progress: 3,
        title: "온천 마을",
        category: "일상",
        spawnChance: 70,
        eventSeenExclusion: "daily_event_004",
        checkFactionRequirement: "hunter_guild",
        text: "명물 온천으로 유명한 마을의 소식을 들었다. 당신은 이참에 쌓인 피로를 풀며 휴식해볼까 한다.",
        choices: [
            {
                text: "일반 온천에 몸을 담근다.",
                result: "온천욕을 즐기자 피로가 녹아 없어지는 느낌이었다.",
                effects: { hp: 10 }
            },
            {
                text: "프리미엄 온천에 들어간다.",
                result: "프리미엄 탕에 들어갔다. 평소라면 없을 호화로운 휴식에 피로가 싹 녹았다.",
                effects: { asset: -6, hp: 20 }
            },
            {
                text: "레나를 프리미엄 온천욕에 부른다.",
                bondChoiceRequirement: { "레나": { unlocked: true, min: 6 } },
                result: "\"응? 오, 온천?\"\n\n\"아, 아니! 헌터들끼리 온천 정도야..!\"\n\n그렇게 레나와 함께 수건 한장씩만을 걸치고 프리미엄 온천탕에 들어갔다. 호화로운 휴식은 육체의 피로를 풀어주기에 최상이었지만 어째서인지 레나는 당신에게 시선을 마주치지 못하고 말수가 적어졌었다.\n\n\"응? 오늘 온천욕? 무..물론 좋았지! 아무것도 아니야!\"",
                effects: { asset: -6, hp: 20, bondAdd:{ "레나": 1} }
            }
        ]
    },
    {
        id: "daily_event_005",
        progress: {min: 2, max: 3},
        title: "고기 굽기",
        category: "모험",
        spawnChance: 45,
        checkFactionRequirement: "daily_event_005",
        text: "헌터들과 협동으로 퀘스트를 완료한 후 캠프에서 고기를 굽기로 했다. 그런데 고기를 구우려는 헌터의 실력이 영 못미덥다.",
        choices: [
            {
                text: "대신 굽겠다고 나선다.",
                randomOutcomes: [
                    {
                        weight: 60,
                        result: "당신이 고기를 완벽하게 굽자 모두가 만족하며 당신의 실력을 칭찬했다.",
                        effects: {hp: 12, fame: 3}
                    },
                    {
                        weight: 40,
                        result: "고기를 태워버렸다. 다른 헌터들이 당신을 못미덥게 바라봤다.",
                        effects: {fame: -2}
                    }
                ]
            },
            {
                text: "그냥 구워준 고기를 먹는다.",
                result: "조금... 탔지만 못 먹을 건 아니었다.",
                effects: {hp: 5}
            }
        ]
    },



    {
        id: "character_event_01",
        progress: { min: 1, max: 2 },
        title: "식당에서 만난 헌터",
        category: "조우",
        spawnChance: 90,
        statRequirement: {fame: 3},
        eventSeenExclusion: "character_event_01",
        checkFactionRequirement: "hunter_guild",
        text: "거점의 식당에서 식사 메뉴를 고민하던 중, 낯선 흑발의 여성이 당신에게 다가왔다.\n\n\"메뉴 고민 중? 새로 들어온 리오레우스 꼬리 구이는 어때?\"\n\n그녀의 녹빛 눈에 당신을 바라보는 호기심이 비쳤다.",
        choices: [
            { text: "그녀와 이야기하며 함께 식사한다.",
            result: "\"잘먹겠습니다~\"\n\n그녀의 이름은 레나라고 했다. 레나와 식사하며 헌터 생활에 관한 이야기를 나눴다. 어째 갈수록 이야기보다 그녀가 비우는 그릇의 양에 눈길이 갔지만 당신은 티를 내지 않기로 했다.",
            effects: { fame: 1, hp: 5, bondUnlock:"레나"} },
            { text: "사양한다.", result: "당신이 정중히 사양하자 그녀는 아쉽다는 투를 보이며 다른 곳으로 떠났다." }
        ]
    },
    {
        id: "character_event_02",
        progress: { min: 2, max: 3 },
        title: "의료 봉사",
        category: "조우",
        spawnChance: 80,
        statRequirement: {hp: {max:60}},
        eventSeenExclusion: "character_event_02",
        text: "전투와 모험으로 쌓인 상처에 대충 붕대를 감으며 쉬고 있자, 어디선가 붉은 장발의 여성이 당신에게 다가왔다.\n\n\"괘, 괜찮으세요? 부상이 심하신데...\"\n\n그녀는 뒤늦게 자신을 의료원이라고 소개하며 무상으로 치료해줄테니 상처를 보게 해달라며 걱정스럽게 당신을 바라본다.",
        choices: [
            { text: "치료를 받는다.",
            result: "그녀는 꽤나 전문적이고 복잡해보이는 기계 장비와 약물을 사용해 당신의 상처를 말끔히 치료했다.\n\n\"다음에는 조심해주세요..!\"",
            effects: { hp: 36, eventFlagsAdd:"히나_조우"} },
            { text: "사양한다.", result: "당신은 괜찮다며 걱정스럽게 당신을 붙잡으려는 그녀를 뿌리치고 떠났다." }
        ]
    },



     {
        id: "auto_event_001",
        progress: 1,
        title: "갑작스러운 사고",
        category: "돌발",
        spawnChance: 20,
        text: "이동 중 갑작스러운 사고를 당했다.",
        effects: {hp: -5}
    },
    {
        id: "auto_event_002",
        eventSeenExclusion: "auto_event_002",
        progress: 1,
        title: "단련",
        category: "일상",
        spawnChance: 25,
        text: "별다른 일이 없어 신체를 단련하며 하루를 보냈다.",
        effects: {combat: 1}
    },
    {
        id: "auto_event_003",
        title: "휴식",
        category: "일상",
        spawnChance: 40,
        text: "휴식으로 하루를 보냈다.",
        effects: {hp: 5}
    },
    {
        id: "auto_event_004",
        progress: 1,
        title: "물가 상승",
        category: "일상",
        spawnChance: 40,
        text: "최근 들어 보급품의 가격이 올랐다.",
        effects: {asset: -2}
    },
    {
        id: "auto_event_005",
        progress: 1,
        title: "친분",
        category: "일상",
        spawnChance: 20,
        text: "술집에서 만난 모험가와 친해졌다.",
        effects: {fame: 2}
    },
    {
        id: "auto_event_006",
        eventSeenExclusion: "auto_event_006",
        progress: 1,
        title: "전투 훈련",
        category: "일상",
        spawnChance: 25,
        text: "시간이 남아 혼자 전투 상황을 머릿속으로 그리며 전투 기술을 연습했다.",
        effects: {weaponMastery: 2}
    },
    {
        id: "auto_event_007",
        progress: 2,
        eventSeenExclusion: "auto_event_007",
        checkFactionRequirement: {id: "hunter_guild", rank: "hunter_rank_1", maxRank: "hunter_rank_1"},
        title: "헌터 랭크 승급",
        category: "소속",
        spawnChance: 100,
        text: "길드에서 당신의 활약을 눈여겨봤다. 당신의 랭크가 올랐다.",
        effects: {factionsPromote: "hunter_guild"}
    },
    {
        id: "auto_event_009",
        checkFactionRequirement: "tetra",
        progress: {min: 1, max: 3},
        title: "서류 처리",
        category: "일상",
        spawnChance: 40,
        text: "이변 개체에 관한 산더미같은 서류를 처리하느라 하루를 보냈다."
    },
    {
        id: "auto_event_010",
        progress: {min: 1, max: 4},
        eventSeenExclusion: "auto_event_010",
        stackRequirement: {
            guild_admonition: {min: 1}
        },
        title: "길드의 경고",
        category: "소속",
        spawnChance: 100,
        text: "길드에서 당신의 행동에 경고를 줬다. 2회 이상 경고를 받으면 징계를 받을 것이다."
    },
    {
        id: "auto_event_011",
        checkFactionRequirement: "hunter_guild",
        progress: 3,
        title: "갈무리",
        category: "일상",
        spawnChance: 20,
        text: "몬스터로부터 소재를 갈무리하며 값나가는 소재를 꽤 모았다.",
        effects: {asset: 2}
    },
    {
        id: "auto_event_012",
        eventSeenExclusion: "auto_event_012",
        checkFactionRequirement: "hunter_guild",
        progress: 3,
        title: "무기 수련",
        category: "일상",
        spawnChance: 20,
        text: "별다른 퀘스트가 없어 한가한 날, 수련장에서 무기 다루는 것을 연습했다.",
        effects: {weaponMastery: 2}
    },
    {
        id: "auto_event_013",
        progress: {min: 3, max: 4},
        eventSeenExclusion: "auto_event_013",
        traitRequirement: "보물지도를 얻음",
        title: "숨겨진 보물",
        category: "발견",
        spawnChance: 90,
        text: "이전에 구해둔 지도를 따라가보자 값진 패물들이 묻혀있는 장소를 발견했다.",
        effects: {asset: 34, traitsRemove: "보물지도를 얻음"}
    }

];