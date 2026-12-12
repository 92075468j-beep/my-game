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
                roll: {stat: "combat", difficulty: 5},
                success: {
                    result: "고대수의 숲에서 쟈그라스 무리를 조사 및 토벌했다.",
                    effects: {asset: 1, combat: 1}
                },
                failure: {
                    result: "고대수의 숲에서 쟈그라스 무리를 조사 및 토벌하는 과정에서 조금 부상을 당했다.",
                    effects: {asset: 1, combat: 1, hp: -2}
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
        statRequirement: { combat: {max: 5} },
        checkFactionRequirement: "hunter_guild",
        text: "길드의 퀘스트가 걸렸다. 케스토돈의 서식 영역이 변화했으며, 동시에 신경이 곤두서서 대단히 위험하단 보고가 올라왔다고 한다. 안전을 위해 토벌해달라는 퀘스트다.",
        choices: [
            {
                text: "퀘스트를 수주한다.",
                roll: {stat: "combat", difficulty: 6},
                success: {
                    result: "고대수의 숲에서 케스토돈을 어렵지 않게 토벌했다.",
                    effects: {asset: 1, combat: 1}
                },
                failure: {
                    result: "고대수의 숲에서 케스토돈을 토벌하는 과정에서 조금 부상을 당했다.",
                    effects: {asset: 1, combat: 1, hp: -3}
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
        statRequirement: { combat: {min :3, max: 8} },
        checkFactionRequirement: "hunter_guild",
        text: "길드의 퀘스트가 걸렸다. 사냥감을 통째로 삼키는 도스쟈그라스는, 현지 조사원에게 있어선 극히 위험한 존재다. 조사원들의 안전을 위해 도스쟈그라스를 사냥해달라는 퀘스트다.",
        choices: [
            {
                text: "퀘스트를 수주한다.",
                roll: {stat: "combat", difficulty: 10},
                success: {
                    result: "도스쟈그라스를 어렵지 않게 사냥했다.",
                    effects: {asset: 2, combat: 2, weaponMastery: 1}
                },
                failure: {
                    result: "도스쟈그라스를 사냥했지만 몬스터와 싸우는 도중 조금 부상을 당했다.",
                    effects: {asset: 2, combat: 1, hp: -4}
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
        statRequirement: { combat: {max: 4} },
        checkFactionRequirement: "hunter_guild",
        text: "길드의 퀘스트가 걸렸다. 난폭하지만 좋은 식재료인 가쟈우를 사냥해오는 퀘스트다.",
        choices: [
            {
                text: "퀘스트를 수주한다.",
                roll: {stat: "combat", difficulty: 4},
                success: {
                    result: "가쟈우 여러 마리를 어렵지 않게 사냥했다. 보상으로 간단한 요리를 얻어먹었다.",
                    effects: {asset: 2, combat: 1, hp: 2}
                },
                failure: {
                    result: "가쟈우 여러 마리를 사냥해왔지만 그 과정에서 몬스터에게 조금 물렸다.",
                    effects: {asset: 2, combat: 1, hp: -1}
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
        statRequirement: { combat: {max: 6} },
        checkFactionRequirement: "hunter_guild",
        text: "길드의 퀘스트가 걸렸다. 식재료 및 각종 소재 조달에 골칫거리인 랑고스타들을 퇴치해달라는 퀘스트다.",
        choices: [
            {
                text: "퀘스트를 수주한다.",
                roll: {stat: "combat", difficulty: 7},
                success: {
                    result: "벌레 무리를 어렵지 않게 퇴치했다.",
                    effects: {asset: 2, combat: 1}
                },
                failure: {
                    result: "벌레들을 퇴치했지만 마비독에 조금 당하고 말았다.",
                    effects: {asset: 2, combat: 1, hp: -3}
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
        statRequirement: { combat: {min :7, max: 12} },
        checkFactionRequirement: "hunter_guild",
        text: "길드의 퀘스트가 걸렸다. 영역이 어지럽혀진 푸케푸케가 흥분해 있다고 한다. 방치하면 위험하니 푸케푸케를 토벌해달라는 퀘스트다.",
        choices: [
            {
                text: "퀘스트를 수주한다.",
                roll: {stat: "combat", difficulty: 13},
                success: {
                    result: "푸케푸케를 어렵지 않게 토벌했다.",
                    effects: {asset: 2, combat: 1, fame: 1, weaponMastery: 2}
                },
                failure: {
                    result: "푸케푸케를 토벌했지만 독액에 당한 피해가 적지 않았다.",
                    effects: {asset: 2, combat: 1, hp: -5, weaponMastery: 1}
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
        statRequirement: { combat: {min :6, max: 11} },
        checkFactionRequirement: "hunter_guild",
        text: "길드의 퀘스트가 걸렸다. 쥬라토도스에 대한 위험이 보고됐으며 몬스터에 대한 추가적인 조사를 위해 쥬라토도스를 사냥해오라는 퀘스트다.",
        choices: [
            {
                text: "퀘스트를 수주한다.",
                roll: {stat: "combat", difficulty: 12},
                success: {
                    result: "진흙 속에서 쥬라토도스를 어렵지 않게 토벌했다.",
                    effects: {asset: 2, combat: 1, fame: 1, weaponMastery: 2}
                },
                failure: {
                    result: "쥬라토도스를 토벌했지만 진흙에 몸이 빠진 사이 공격을 당해 조금 다쳤다.",
                    effects: {asset: 2, combat: 1, hp: -5, weaponMastery: 1}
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
        statRequirement: { combat: {min :8, max: 15} },
        checkFactionRequirement: "hunter_guild",
        text: "길드의 퀘스트가 걸렸다. 파오우르무를 토벌해 연구기지의 위험요소를 처리하는 동시에 몬스터의 소재를 구해올 것을 요청하는 퀘스트다.",
        choices: [
            {
                text: "퀘스트를 수주한다.",
                roll: {stat: "combat", difficulty: 15},
                success: {
                    result: "파오우르무를 무사히 토벌하고 소재를 구해왔다.",
                    effects: {asset: 3, combat: 2, fame: 1, hp: -1, weaponMastery: 3}
                },
                failure: {
                    result: "파오우르무를 토벌했지만 몬스터에게 부상을 입고 말았다.",
                    effects: {asset: 2, combat: 1, hp: -6, weaponMastery: 1}
                }
            },
            {text: "퀘스트를 무시한다.", result: "당신은 이 퀘스트에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "battle_event_009",
        progress: 1,
        title: "뼈전차, 골짜기를 달리다",
        category: "전투",
        spawnChance: 65,
        statRequirement: { combat: {min :8, max: 14} },
        checkFactionRequirement: "hunter_guild",
        text: "길드의 퀘스트가 걸렸다. 뼈를 두르고 굴러다니는 몬스터 라도발킨에 의해 독기의 골짜기를 안전히 조사할 수가 없기에 라도발킨을 토벌해달라는 퀘스트다.",
        choices: [
            {
                text: "퀘스트를 수주한다.",
                roll: {stat: "combat", difficulty: 16},
                success: {
                    result: "라도발킨을 무사히 토벌하여 안전하게 조사할 수 있는 환경을 마련했다.",
                    effects: {asset: 2, combat: 2, fame: 1, hp: -1, weaponMastery: 3}
                },
                failure: {
                    result: "라도발킨을 토벌했지만 단단한 뼈를 두르고 구르는 공격은 무시할 수 없었다.",
                    effects: {asset: 2, combat: 1, hp: -5, weaponMastery: 1}
                }
            },
            {text: "퀘스트를 무시한다.", result: "당신은 이 퀘스트에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "battle_event_010",
        progress: 1,
        title: "어둠 속의 치치야크",
        category: "전투",
        spawnChance: 60,
        statRequirement: { combat: {min :8, max: 14} },
        checkFactionRequirement: "hunter_guild",
        text: "길드의 퀘스트가 걸렸다. 육산호의 대지에 서식하는 치치야크의 조사를 위해 사냥해오라는 퀘스트다.",
        choices: [
            {
                text: "퀘스트를 수주한다.",
                roll: {stat: "combat", difficulty: 16},
                success: {
                    result: "섬광에 당하지 않게 주의하며 치치야크를 무사히 토벌했다.",
                    effects: {asset: 2, combat: 2, fame: 1, hp: -1, weaponMastery: 3}
                },
                failure: {
                    result: "퀘스트는 완료했지만 치치야크와 싸우던 도중 섬광에 당해 공격을 피하지 못했다.",
                    effects: {asset: 2, combat: 1, hp: -5, weaponMastery: 1}
                }
            },
            {text: "퀘스트를 무시한다.", result: "당신은 이 퀘스트에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "battle_event_011",
        progress: 1,
        title: "적열의 윤무곡",
        category: "전투",
        spawnChance: 60,
        statRequirement: { combat: {min :10, max: 16} },
        checkFactionRequirement: "hunter_guild",
        text: "길드의 퀘스트가 걸렸다. 조사에 위협이 되는 랑그로토라를 토벌하라는 퀘스트다.",
        choices: [
            {
                text: "퀘스트를 수주한다.",
                roll: {stat: "combat", difficulty: 17},
                success: {
                    result: "마비성 침에 주의하며 랑그로토라를 무사히 토벌했다.",
                    effects: {asset: 2, combat: 2, fame: 1, hp: -1, weaponMastery: 3}
                },
                failure: {
                    result: "랑그로토라를 토벌했지만 거슬리는 마비성 침에 애를 먹었다.",
                    effects: {asset: 2, combat: 1, hp: -6, weaponMastery: 1}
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
        statRequirement: { combat: {max: 4} },
        factionSpawnMultiplier: {hunter_guild: 0.4, adventurer: 1.5},
        text: "모험가 협회에서 공개 의뢰를 걸었다. 무리에서 떨어진 늑대형 마물이 마을 주변을 배회하며 보이는 것을 무차별적으로 공격하여 사람들을 위협하고 있다고 한다.",
        choices: [
            {
                text: "의뢰를 처리한다.",
                roll: {stat: "combat", difficulty: 5},
                success: {
                    result: "마물의 강한 공격성에 주의하며 어렵지 않게 마물을 토벌했다.",
                    effects: {asset: 1, combat: 1}
                },
                failure: {
                    result: "마물을 퇴치했지만 마물의 공격으로 조금 부상을 당했다.",
                    effects: {asset: 1, combat: 1, hp: -3}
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
        statRequirement: { combat: {max: 4} },
        checkFactionRequirement: "adventurer",
        text: "모험가 협회에서 공개 의뢰를 걸었다. 숲에 서식하는 소형 마물들을 사냥하여 소재를 구해오는 의뢰다.",
        choices: [
            {
                text: "의뢰를 처리한다.",
                roll: {stat: "combat", difficulty: 6},
                success: {
                    result: "어렵지 않게 마물들을 사냥하여 소재를 모아왔다.",
                    effects: {asset: 1, combat: 1}
                },
                failure: {
                    result: "소재는 충분히 모았지만 마물을 사냥하다가 마물의 반격에 조금 부상을 당했다.",
                    effects: {asset: 1, combat: 1, hp: -3}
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
        statRequirement: { combat: {min: 3, max: 6} },
        checkFactionRequirement: "adventurer",
        text: "모험가 협회에서 공개 의뢰를 걸었다. 누군가 불안정한 마법으로 되살려낸 해골들이 배회하며 사람들을 위협하고 있기에 토벌하는 의뢰다.",
        choices: [
            {
                text: "의뢰를 처리한다.",
                roll: {stat: "combat", difficulty: 8},
                success: {
                    result: "배회하는 해골들에게 다시 안식을 주었다.",
                    effects: {asset: 1, combat: 1, weaponMastery: 1}
                },
                failure: {
                    result: "의뢰를 처리했지만 조금 부상을 당했다. 해골이더라도 무시할 힘은 아니었다.",
                    effects: {asset: 1, combat: 1, hp: -4, weaponMastery: 1}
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
        statRequirement: { combat: {min: 4, max: 7} },
        checkFactionRequirement: "adventurer",
        text: "모험가 협회에서 공개 의뢰를 걸었다. 마을 근처에 벌 형태의 소형 마물들이 커다란 둥지를 지으며 다가오는 사람들을 공격하고 있기에 처리하는 의뢰다.",
        choices: [
            {
                text: "의뢰를 처리한다.",
                roll: {stat: "combat", difficulty: 9},
                success: {
                    result: "성가신 벌들을 퇴치하고 보수를 받았다.",
                    effects: {asset: 2, combat: 1, hp: -1, weaponMastery: 2}
                },
                failure: {
                    result: "벌들을 꽤나 성가셨다. 둥지를 파괴하여 퇴치했지만 벌들에게 꽤나 당하고 말았다.",
                    effects: {asset: 1, combat: 1, hp: -5, weaponMastery: 1}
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
        statRequirement: { combat: {min: 4, max: 7} },
        checkFactionRequirement: "adventurer",
        text: "모험가 협회에서 공개 의뢰를 걸었다. 마을 근처 동굴에 자리잡은 박쥐형 마물들이 밤이 되면 사람과 가축들을 공격하고 다니며 부식성 침을 흘려 건물에 피해를 주고 있기에 처리하는 의뢰다.",
        choices: [
            {
                text: "의뢰를 처리한다.",
                roll: {stat: "combat", difficulty: 9},
                success: {
                    result: "동굴을 찾아가 성가신 박쥐들을 물리쳤다.",
                    effects: {asset: 2, combat: 2, hp: -1, weaponMastery: 2}
                },
                failure: {
                    result: "동굴을 찾아가 박쥐들을 물리쳤지만 박쥐들이 물어뜯으며 흘린 부식성 침에 피해를 입었다.",
                    effects: {asset: 1, combat: 1, hp: -4, weaponMastery: 1}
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
        statRequirement: { combat: {min: 3, max: 6} },
        checkFactionRequirement: "adventurer",
        text: "모험가 협회에서 공개 의뢰를 걸었다. 마을에 나타난 거대한 들쥐 마물들이 음식을 훔쳐먹고 다가오는 사람들을 공격하기에 처리하는 의뢰다.",
        choices: [
            {
                text: "의뢰를 처리한다.",
                roll: {stat: "combat", difficulty: 8},
                success: {
                    result: "마물들을 성공적으로 소탕했다.",
                    effects: {asset: 2, combat: 2, weaponMastery: 2}
                },
                failure: {
                    result: "마물들을 소탕했지만 반격이 거세어 이곳저곳을 물렸다.",
                    effects: {asset: 1, combat: 1, hp: -3, weaponMastery: 1}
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
        statRequirement: { combat: 5 },
        checkFactionRequirement: "adventurer",
        text: "모험가 협회에서 공개 의뢰를 걸었다. 상단 마차가 도적들에게 노려지고 있기에 상단에서 호위를 요청했다고 한다.",
        choices: [
            {
                text: "의뢰를 수주한다.",
                roll: {stat: "combat", difficulty: 11},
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
        text: "헌터 길드에서 생태 조사 퀘스트를 내걸었다. 정기적으로 생태 환경을 조사할 시기가 와서 어떤 숲의 환경을 조사해달라는 퀘스트다. 최근 그 숲에 강한 몬스터가 출몰했다는 뜬소문이 있다.",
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