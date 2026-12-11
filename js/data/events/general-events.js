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
        id: "event_001",
        progress: 1,
        title: "부서진 용병단",
        category: "조우",
        spawnChance: 40,
        statRequirement: {asset: 3},
        text: "지쳐 보이는 용병 무리를 만났다.\n  검은 날이 다했고, 방패는 부러졌다.\n   \n그들 중 하나가 말했다.\n  \"보급이 다 떨어졌습니다. 이대로면 귀환하지 못할 겁니다.\"\n   \n다른 하나가 말했다.\n  \"제발, 저희를 도와주세요. 복귀하면 모험가 협회에 당신의 이름을 알리겠습니다!\"",
        choices: [
            {
                text: "물자를 건네준다.",
                randomOutcomes: [
                    {
                        weight: 90,
                        result: "그들은 대단히 감사하며 물자를 받아갔다. 이후 간혹 당신의 이름을 알아보는 사람이 생겼다.",
                        effects: {asset: -2, fame: 2}
                    },
                    {
                        weight: 10,
                        result: "그들은 대단히 감사하며 물자를 받아갔다. 이후 별다른 일은 없었다.",
                        effects: {asset: -2}
                    }
                ]
            },
            {
                text: "무시한다",
                result: "그들은 그냥 지나갔다.",
                effects: {fame: -1}
            }
        ]
    },
    {
        id: "event_002",
        progress: 1,
        title: "수상한 도망자",
        category: "조우",
        spawnChance: 50,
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
                result: "\"아쉽게 됐습니다.\"\n       \n행인은 추적자들에게 잡혀가며 나에게서 시선을 떼지 않았다. 별다른 일은 없었다."
            }
        ]
    },
    {
        id: "event_002_lunatic",
        progress: 1,
        title: "수상한 도망자",
        category: "조우",
        spawnChance: 90,
        traitRequirement: "광기",
        text: "숨을 몰아 쉬는 행인 과 마 주쳤다. 두건과 로브로 얼  굴과 몸을 가렸으며 남성인지 여성인지도 알 수가 없다.\n   \n  \"곤란  한 상  황에 처해    서 말입니다만, 잠시 도와주시   겠습니 까?\"\n   \n  \"쫓아  오는 이들로 부터 잠 깐만 숨겨주 세요. 바로 사례해  드리겠습 니다.\"\n   \n  멀 리서 무기를 들고 뒤따라오 는 사람 들이 보인 다.",
        choices: [
            {
                text: "살해한다.",
                result: "거리를 피로 적셨다.",
                effects: {fame: -20, hp: -20}
            },
            {
                text: "자살한다.",
                result: "내 가왜살 더 라?.",
                effects: {hp: -100}
            }
        ]
    },
    {
        id: "event_003",
        progress: 1,
        title: "정기적 생태 조사",
        category: "의뢰",
        spawnChance: 70,
        factionSpawnMultiplier: {hunter_guild: 1.2, adventurer: 1.5},
        text: "헌터 길드에서 생태 조사 의뢰를 내걸었다. 정기적으로 생태 환경을 조사할 시기가 와서 어떤 숲의 환경을 조사해달라는 의뢰다. 최근 그 숲에 강한 몬스터가 출몰했다는 뜬소문이 있다.",
        choices: [
            {
                text: "의뢰를 받고 조심히 탐사한다.",
                result: "당신은 위험을 피하며 숲의 생태 환경을 조사했다. 무사히 조사를 마친 당신은 길드로부터 적당한 보상을 받았다.",
                effects: {asset: 3, fame: 1}
            },
            {
                text: "의뢰를 받고 깊이 탐사한다.",
                roll: {stat: "combat", difficulty: 8},
                success: {
                    result: "깊은 숲에서 위협적인 몬스터와 마주쳤지만, 무사히 토벌하는 데 성공했다. 생태 조사에 더해 위험한 몬스터를 토벌한 추가 보수까지 받았다.",
                    effects: {asset: 4, fame: 1, combat: 1}
                },
                failure: {
                    result: "깊은 숲에서 위협적인 몬스터와 마주쳤다. 제대로 대처하지 못한 당신은 부상을 입고 후퇴했다. 조사도 마무리하지 못했다.",
                    effects: {hp: -6, fame: -1}
                }
            },
            {text: "의뢰를 거절한다.", result: "당신은 이번 의뢰에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "event_004",
        progress: 1,
        title: "마물 소탕",
        category: "의뢰",
        spawnChance: 50,
        text: "마차가 다니는 길에 마물이 둥지를 틀어 통행하는 이들을 습격한다. 이에 모험가 협회에서 소탕 의뢰를 내걸었다.",
        choices: [
            {
                text: "의뢰를 받고 소탕을 나선다.",
                roll: {stat: "combat", difficulty: 11},
                success: {
                    result: "마물들을 소탕하고 무역로를 다시 뚫었다. 인근 마을에서 당신을 환영했다.",
                    effects: {asset: 2, fame: 2}
                },
                failure: {
                    result: "둥지를 틀고 점거한 마물들을 몰아내기는 무리였다. 의뢰는 다른 모험가에게 넘어갔다.",
                    effects: {hp: -5, fame: -1}
                }
            },
            {text: "의뢰를 거절한다.", result: "당신은 이번 의뢰에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "event_005",
        progress: 1,
        title: "로 스트룸 토벌",
        category: "의뢰",
        spawnChance: 60,
        statRequirement: {combat: 5},
        text: "조류형 마물 '로 스트룸'이 둥지를 틀고 인근 마을을 습격한다. 모험가 협회에서 토벌 의뢰를 내걸었다.",
        choices: [
            {
                text: "의뢰를 받고 토벌에 나선다.",
                roll: {stat: "combat", difficulty: 14},
                success: {
                    result: "둥지를 찾아가 로 스트룸을 떨구었다. 조금 다쳤지만 결과는 성공적이었다.",
                    effects: {asset: 3, fame: 1, hp: -3}
                },
                failure: {
                    result: "마물이 너무 강했다. 후퇴하고 의뢰를 포기했지만 전투 경험은 앞으로 도움이 될 것이다.",
                    effects: {hp: -8, fame: -1}
                }
            },
            {text: "의뢰를 거절한다.", result: "당신은 이번 의뢰에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "event_006",
        progress: 1,
        title: "취객",
        category: "조우",
        eventSeenExclusion: "event_006",
        spawnChance: 20,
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
        id: "event_007",
        progress: 1,
        eventSeenExclusion: "event_007",
        title: "노병",
        category: "조우",
        spawnChance: 30,
        text: "늙은 모험가와 마주쳤다. 행색은 초라하고 검은 무뎌졌지만 눈빛은 여전히 날카롭다.\n   \n그가 말을 걸었다.\n\"자네, 내 검에 관심이 있나? 술 한 병 사주면 검 맞대는 법 정도는 전수해줄 수도 있다만. 끌끌.\"",
        choices: [
            {
                text: "대련을 요청한다.",
                result: "\"딱 살아있는 눈빛이군.\"\n       \n       그와 몇 수를 겨뤘다. 결국 당신의 무기가 손에서 떨어졌지만 감각은 익은 것 같다.",
                effects: {asset: -1, combat: 1, weaponMastery: 2}
            },
            {text: "관심이 없다.", result: "\"그거 아쉽구만.\"\n\n노인은 터벅터벅 제 길을 걸어갔다."}
        ]
    },
    {
        id: "event_008",
        statRequirement: {
            hp: {max: 75}
        },
        title: "회복",
        category: "일상",
        spawnChance: 90,
        text: "모험을 반복하다 보면 피로와 상처가 누적되어 회복이 필요할 때가 온다.",
        choices: [
            {
                text: "전문 치료원에서 치료를 받는다.",
                statRequirement: {asset: 20},
                result: "지갑은 얇아졌어도, 몸에 활기가 돌았다.",
                effects: {asset: -20, hp: 40}
            },
            {
                text: "효과 좋은 약을 산다.",
                statRequirement: {asset: 12},
                result: "비싼 약은 제 값을 했다.",
                effects: {asset: -12, hp: 25}
            },
            {
                text: "집에서 휴식을 취한다.",
                result: "좀 자면 나을 것이다.",
                effects: {hp: 15}
            }
        ]
    },
    {
        id: "event_009",
        progress: {min: 1, max: 2},
        title: "신성교의 수녀",
        category: "조우",
        spawnChance: 40,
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
        id: "event_010",
        progress: 1,
        title: "마물 사냥",
        category: "의뢰",
        spawnChance: 70,
        factionSpawnMultiplier: {hunter_guild: 0.5},
        text: "모험가 협회에서 내건 마물을 사냥해서 소재를 구해오는 의뢰다.",
        choices: [
            {
                text: "의뢰를 받고 사냥에 나선다.",
                roll: {stat: "combat", difficulty: 12},
                success: {
                    result: "어렵지 않게 마물을 사냥하고 의뢰 목표물을 모아왔다.",
                    effects: {asset: 2, fame: 2}
                },
                failure: {
                    result: "마물이 생각보다 강했다. 소재는 모았지만 부상을 입었다.",
                    effects: {hp: -8, fame: 1, asset: 2}
                }
            },
            {text: "의뢰를 거절한다.", result: "당신은 이번 의뢰에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "event_011",
        progress: 1,
        title: "재료 운송",
        category: "의뢰",
        spawnChance: 70,
        factionSpawnMultiplier: {hunter_guild: 0.5, adventurer: 1.5, tetra: 0.5},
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
                        result: "운송 도중 산적과 마주쳐 물품을 빼앗겼다.",
                        effects: {fame: -3, hp: -4}
                    }
                ]
            },
            {text: "의뢰를 거절한다.", result: "당신은 이번 의뢰에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "event_012",
        progress: 1,
        title: "약초 채집",
        category: "의뢰",
        spawnChance: 70,
        factionSpawnMultiplier: {hunter_guild: 0.5, adventurer: 1.5, tetra: 0.5},
        text: "모험가 협회에서 내건 특정 지역에서만 나는 약초를 채집하는 의뢰다. 깊은 곳까지 들어가면 약초를 많이 찾을 수 있지만 마물과 마주칠 수 있다고 한다.",
        choices: [
            {
                text: "의뢰를 받고 안전한 지역에서 약초를 채집한다.",
                result: "안전한 지역에서 약초를 채집했다. 많이 구하진 못했지만 적당한 보상을 받았다.",
                effects: {asset: 2, fame: 1}
            },
            {
                text: "깊은 곳까지 들어가 많은 약초를 구해온다.",
                randomOutcomes: [
                    {
                        weight: 60,
                        result: "깊은 곳까지 들어가자 정말 약초를 가득 구할 수 있었다. 빠르게 약초를 쓸어담고 복귀했다.",
                        effects: {asset: 4, fame: 1}
                    },
                    {
                        weight: 30,
                        result: "약초를 채집하다가 마물 무리와 만나 전투해야 했다. 그래도 약초는 꽤나 구했다.",
                        effects: {asset: 3, fame: 1, hp: -4}
                    },
                    {
                        weight: 10,
                        result: "강한 마물을 만나 약초를 모으던 자루를 버리고 도망가야 했다.",
                        effects: {fame: -1, hp: -8}
                    }
                ]
            },
            {text: "의뢰를 거절한다.", result: "당신은 이번 의뢰에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "event_013",
        eventSeenExclusion: "event_013",
        progress: {min: 1, max: 2},
        statRequirement: {
            hp: {max: 80}, combat: {max:30}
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
        id: "event_013_lunatic",
        eventSeenExclusion: "event_013_lunatic",
        progress: {min: 1, max: 2},
        title: "수상한 약사",
        category: "조우",
        spawnChance: 90,
        traitRequirement: "광기",
        text: "골목 에 서 수상한 차    림의 남성을 만났났났났났났났났다. 그는  자 신이  약사 라고 소 개하며 물품  들을 보여준 다.",
        choices: [
            {
                text: "치료제를 하나 산다.",
                statRequirement: {asset: 5},
                result: "그의 약은 어딘가 수상했지만 효과는 확실했다.",
                effects: {hp: 4, asset: -5}
            },
            {
                text: "강화제를 하나 산다.",
                statRequirement: {asset: 5},
                result: "그의 약은 어딘가 수상했지만 효과는 확실했다.",
                effects: {combat: 1, asset: -5}
            },
            {
                text: "그의 머리통을 먹는다.",
                statRequirement: {asset: 5},
                result: "그 는 어딘가 수상했 만  확실했다.",
                effects: {hp: -10, fame: -15}
            }
        ]
    },
    {
        id: "event_014",
        eventSeenExclusion: "event_014",
        progress: {min: 1, max: 2},
        title: "장비 상점",
        category: "일상",
        spawnChance: 75,
        statRequirement: {asset: 18},
        text: "거리에서 발견한 모험가 상점에 진열된 장비들이 눈에 들어온다. 당신은 지금 쥔 장비와 비교해본다.",
        choices: [
            {
                text: "고급 무기를 구매한다.",
                statRequirement: {asset: 18},
                result: "비싼 무기를 구매했다.",
                effects: {
                    asset: -17,
                    weaponRandom: ["heavy_mace", "long_spear", "enchanted_rifle", "grimoire"]
                }
            },
            {
                text: "일반 무기를 구매한다.",
                statRequirement: {asset: 10},
                result: "새로운 무기를 구매했다..",
                effects: {
                    asset: -10,
                    weaponRandom: ["iron_sword", "war_hammer", "halberd", "hunter_bow", "arcane_staff"]
                }
            },
            {
                text: "지금 장비를 손본다.",
                statRequirement: {asset: 8},
                result: "아직은 새로운 장비를 구할 필요까진 없다. 기존의 장비를 수선하고 손봤다.",
                effects: {combat: 1, asset: -7}
            },
            {text: "그냥 지나친다.", result: "지금으로도 충분하다."}
        ]
    },
    {
        id: "event_015",
        statRequirement: {
            hp: {max: 80}
        },
        title: "기도 시간",
        category: "일상",
        spawnChance: 77,
        traitRequirement: "신성교 신도",
        text: "정기적으로 교회에서 기도하는 시간이다.",
        choices: [
            {
                text: "신성께 기도를 드린다.",
                result: "마음이 편안해졌다.",
                effects: {hp: 10, fame: 1}
            }
        ]
    },
    {
        id: "event_016",
        progress: 1,
        title: "던전과 보상",
        category: "모험",
        spawnChance: 65,
        factionSpawnMultiplier: {adventurer: 1.5, tetra: 0.5},
        text: "당신은 대륙의 던전을 탐사했다. 그럭저럭 쓸만한 몬스터 소재를 챙겼지만, 아직 배낭에는 공간이 남는다.\n   \n당신은 더 깊은 곳으로 들어갈까 고민한다.",
        choices: [
            {
                text: "더 깊은 곳을 탐사한다.",
                randomOutcomes: [
                    {
                        weight: 50,
                        result: "던전 깊은 곳에서 값비싼 아티펙트를 구했다.",
                        effects: {asset: 6, hp: -2}
                    },
                    {
                        weight: 50,
                        result: "부상만 늘게 됐다.",
                        effects: {asset: 3, hp: -6}
                    }
                ]
            },
            {
                text: "만족하고 돌아간다.",
                result: "위험을 감수할 필요는 없다.",
                effects: {asset: 2}
            }
        ]
    },
    {
        id: "event_017",
        title: "수상한 부적 상인",
        category: "조우",
        traitExclusion: ["달의 부적", "불사의 부적"],
        statRequirement: {asset: 12},
        spawnChance: 20,
        progress: {min: 1, max: 3},
        text: "당신은 수상한 모습의 상인을 만났다. 상인은 진귀한 부적을 판다고 한다. 그는 제발 물품을 사 달라고 간청한다.",
        choices: [
            {
                text: "달 모양 부적을 산다.",
                statRequirement: {asset: 12},
                result: "그는 웃는지 흐느끼는지 모를 표정으로 부적을 건넸다. 보름달 모양 부적을 받았다.",
                effects: {asset: -12, traitsAdd: "달의 부적"}
            },
            {
                text: "해골 모양 부적을 산다.",
                statRequirement: {asset: 12},
                result: "그는 웃는지 흐느끼는지 모를 표정으로 부적을 건넸다. 해골 모양 부적을 받았다.",
                effects: {asset: -12, traitsAdd: "불사의 부적"}
            },
            {
                text: "재단에 보고한다.",
                factionRequirement: "tetra",
                result: "당신은 일단 거절한 후 그를 추적하여 재단에 보고했다. 얼마 후 재단에서 그의 물품들을 수거해갔다는 답변이 돌아왔다.",
                effects: {asset: 10, fame: 3}
            },
            {text: "거절한다.", result: "당신은 그의 수상한 상품에 관심이 없었다."}
        ]
    },
    {
        id: "event_018",
        eventSeenExclusion: "event_018",
        title: "달의 목소리",
        category: "특수",
        traitRequirement: "달의 부적",
        spawnChance: 100,
        text: "당신이 전에 구매했던 달 모양 부적에서 자꾸만 목소리가 들려온다. 당신은 그 목소리의 주인을 모르지만 어딘가 그리운 목소리다.",
        choices: [
            {
                text: "목소리를 듣는다.",
                randomOutcomes: [
                    {
                        weight: 70,
                        result: "목소리는 밤새도록 속삭였다. 이제 다른 목소리는 잘 들리지 않는다.",
                        effects: {hp: -10, fame: -5, combat: 2}
                    },
                    {
                        weight: 30,
                        result: "목소리를 거부할 수 없었다.",
                        effects: {hp: 100, combat: 4, traitsRemove: "달의 부적", traitsAdd: "광기"}
                    }
                ]
            },
            {
                text: "애써 무시한다.",
                result: "당신은 귀를 막았다. 의미는 없었지만.",
                effects: {hp: -5}
            },
            {
                text: "달을 받아들인다.",
                result: "당신은 마침내 달을 받아들였다.",
                effects: {hp: 100, combat: 6, traitsRemove: "달의 부적", traitsAdd: "광기"}
            },
            {
                text: "재단에 현상을 보고한다.",
                factionRequirement: "tetra",
                result: "재단은 부적을 당신으로부터 격리한 후 한동안 안정을 취하라는 지시를 내렸다.",
                effects: {traitsRemove: "달의 부적"}
            }
        ]
    },
    {
        id: "event_019",
        title: "정식 자격",
        category: "전직",
        spawnChance: 90,
        traitRequirement: "떠돌이",
        factionGroupExclusion: "profession",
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
        id: "event_020",
        progress: 1,
        title: "길드의 자원 채집 퀘스트",
        category: "의뢰",
        spawnChance: 40,
        factionSpawnMultiplier: {hunter_guild: 1.5, adventurer: 0.5, tetra: 0.5},
        text: "길드에서 특정 지역의 자원을 모아오는 퀘스트를 내걸었다.",
        choices: [
            {
                text: "의뢰를 받고 채집에 나선다.",
                randomOutcomes: [
                    {
                        weight: 70,
                        result: "무사히 의뢰한 채집품을 구해왔다.",
                        effects: {asset: 2, fame: 2}
                    },
                    {
                        weight: 30,
                        result: "자원이 무더기로 가득한 곳을 발견했다. 짐을 가득 채워 돌아왔다.",
                        effects: {asset: 4, fame: 2}
                    }
                ]
            },
            {text: "의뢰를 무시한다.", result: "당신은 이번 의뢰에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "event_021",
        progress: {min: 1, max: 4},
        title: "테트라 채용 공고",
        category: "전직",
        spawnChance: 50,
        factionGroupExclusion: "profession",
        statRequirement: {fame: 5, combat: 5},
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
        id: "event_022",
        progress: 1,
        title: "도스쟈그라스를 사냥하라",
        category: "의뢰",
        spawnChance: 70,
        statRequirement: {combat: 8},
        checkFactionRequirement: "hunter_guild",
        text: "길드에서 중형 몬스터 도스쟈그라스를 토벌하는 퀘스트를 내걸었다.\n        \n[쟈그라스 무리를 통솔하는 리더. 식욕이 왕성해, 배가 고프면 강한 상대라도 가차없이 덮친다.]",
        choices: [
            {
                text: "의뢰를 받고 토벌에 나선다.",
                roll: {stat: "combat", difficulty: 14},
                success: {
                    result: "토벌은 성공적이었다. 몬스터를 물리치고 보수를 받았다.",
                    effects: {asset: 2, fame: 1, combat: 1, hp: -3, weaponMastery: 3}
                },
                failure: {
                    result: "몬스터를 토벌했지만, 부상이 적지 않았다.",
                    effects: {asset: 2, hp: -8, weaponMastery: 3}
                }
            },
            {text: "의뢰를 무시한다.", result: "당신은 이번 의뢰에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "event_023",
        progress: 1,
        title: "몬스터 서식지 정찰",
        category: "의뢰",
        spawnChance: 80,
        checkFactionRequirement: "hunter_guild",
        text: "헌터 길드에서 몬스터가 서식하는 지역을 정찰하는 의뢰를 내걸었다.",
        choices: [
            {
                text: "의뢰를 받고 가볍게 정찰에 나선다.",
                result: "당신은 정찰한 내용을 보고했고 길드는 적당한 보수를 줬다.",
                effects: {asset: 2}
            },
            {
                text: "의뢰를 받고 깊게 정찰에 나선다.",
                roll: {stat: "combat", difficulty: 11},
                success: {
                    result: "정찰 중 위험한 몬스터를 만났다. 몬스터를 토벌하고 추가 수익이 있었다.",
                    effects: {asset: 3, combat: 1, hp: -2, weaponMastery: 2}
                },
                failure: {
                    result: "정찰 중 몬스터에게 기습당해 빠져나왔다. 그래도 정찰한 내용을 보고하여 보수를 받았다.",
                    effects: {asset: 2, hp: -6}
                }
            },
            {text: "의뢰를 무시한다.", result: "당신은 이번 의뢰에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "event_024",
        progress: {max: 2},
        title: "푸케푸케 사냥",
        category: "의뢰",
        spawnChance: 80,
        statRequirement: {combat: {min: 8, max: 12}},
        checkFactionRequirement: "hunter_guild",
        text: "헌터 길드에서 푸케푸케 토벌 퀘스트를 내걸었다.\n \n[체내에 독액을 가진 조룡종. 펑펑호두 등의 식물을 먹어 입안이나 꼬리에 축적하는 성질이 있으며 독액이 섞인 강력한 독 브레스를 뿜는다.]",
        choices: [
            {
                text: "퀘스트를 받고 토벌에 나선다.",
                roll: {stat: "combat", difficulty: 16},
                success: {
                    result: "토벌은 성공적이었다. 몬스터를 물리치고 보수를 받았다.",
                    effects: {asset: 4, fame: 1, combat: 1, hp: -3, weaponMastery: 3}
                },
                failure: {
                    result: "몬스터를 토벌했지만, 부상이 적지 않았다.",
                    effects: {asset: 4, combat: 1, hp: -9, weaponMastery: 3}
                }
            },
            {
                text: "레나에게 연락해 파티로 퀘스트에 나선다.",
                bondChoiceRequirement: { "레나": { unlocked: true } },
                roll: {stat: "combat", difficulty: 10},
                success: {
                    result: "레나가 도와주자 푸케푸케의 토벌은 매우 손쉬웠다. 그녀는 다음에 밥이나 한 번 사 주라고 하곤 퀘스트 보상은 당신이 전부 받았다.",
                    effects: {asset: 4, fame: 1, hp: -1, weaponMastery: 1, bondAdd:{"레나": 1}}
                },
                failure: {
                    result: "레나가 도와주자 토벌은 수월했지만 전투 중 호흡이 흐트러져 몬스터의 공격에 당하고 말았다. 토벌을 완료한 후 레나는 걱정하며 당신의 상처를 치료해주었다.",
                    effects: {asset: 4, combat: 1, hp: -3, weaponMastery: 1, bondAdd:{"레나": 1}}
                }
            },
            {text: "퀘스트를 무시한다.", result: "당신은 이번 퀘스트에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "event_025",
        progress: 1,
        title: "갑작스러운 폭우",
        category: "돌발",
        spawnChance: 25,
        statRequirement: {asset: 6, hp: 15},
        text: "먼 곳에서 돌아가던 길, 갑작스럽게 폭우가 내리기 시작한다. 당신은 마차를 빌릴까 하지만, 이런 날씨에 마차는 더 많은 금액을 요구했다.",
        choices: [
            {
                text: "비싼 돈을 들여 마차를 타고 돌아간다.",
                statRequirement: {asset: 6},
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
        id: "event_026",
        progress: 1,
        title: "도적 무리",
        category: "돌발",
        spawnChance: 30,
        statRequirement: {asset: 8, hp: 20},
        text: "마을로 돌아가려던 중 도적 무리가 나타났다. 그들은 단순히 아무나 습격한 것이 아니라 당신을 노리고 있던듯하다.",
        choices: [
            {
                text: "돈을 주고 지나간다.",
                statRequirement: {asset: 8},
                result: "도적들은 셈이 빨라서 좋다며 당신의 어깨를 툭 치곤, 킬킬 웃으며 돌아갔다.",
                effects: {asset: -8}
            },
            {
                text: "도적을 해치운다.",
                roll: {stat: "combat", difficulty: 12},
                success: {
                    result: "그들의 우두머리로 보이는 자를 단숨에 쓰러뜨리자 도적들은 혼비백산하며 흩어졌다. 당신은 도적이 떨구고 간 자루를 주웠다.",
                    effects: {asset: 3, fame: 1}
                },
                failure: {
                    result: "쪽수가 너무 많았다. 당신은 결국 지갑을 내주고 빠져나왔다.",
                    effects: {asset: -8, hp: -6}
                }
            }
        ]
    },
    {
        id: "event_027",
        eventSeenExclusion: "event_027",
        progress: 2,
        title: "희귀한 약초",
        category: "발견",
        spawnChance: 20,
        factionSpawnMultiplier: {tetra: 0.5},
        text: "모험 중 희귀한 약초를 발견했다. 건강과 기력에 뛰어난 효과가 있다고 알려진 약초다.",
        choices: [
            {
                text: "약초로 약을 지어 먹는다.",
                result: "약효에 대한 소문의 내용이 정말이었다. 당신은 몸에 활기가 도는 것을 느꼈다.",
                effects: {hp: 12, combat: 1}
            },
            {
                text: "약초를 판다.",
                result: "희귀한 약초는 그 이름값을 하며 비싸게 팔렸다.",
                effects: {asset: 8}
            }
        ]
    },
    {
        id: "event_028",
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
        id: "event_029",
        progress: 2,
        title: "슬라임 던전 소탕",
        category: "의뢰",
        spawnChance: 60,
        checkFactionRequirement: "adventurer",
        text: "슬라임들이 소굴을 틀어 던전이 형성됐다. 지역의 안전을 위해 던전을 소탕해야 한다.",
        choices: [
            {
                text: "의뢰를 받고 소탕에 나선다.",
                roll: {stat: "combat", difficulty: 26},
                success: {
                    result: "성공적으로 슬라임들을 소탕하고 지역을 정화했다.",
                    effects: {asset: 5, fame: 1, combat: 1, hp: -3, weaponMastery: 3}
                },
                failure: {
                    result: "슬라임들은 예상보다 끈질겼다. 던전을 완전히 소탕하지 못했다.",
                    effects: {asset: 2, combat: 1, hp: -8, weaponMastery: 1}
                }
            },
            {
                text: "파티를 꾸려 소탕에 나선다.",
                statRequirement: {fame: 11},
                roll: {stat: "combat", difficulty: 20},
                success: {
                    result: "파티를 모집하자 당신의 명성을 들은 모험가들이 모였다. 성공적으로 슬라임들을 소탕하고 지역을 정화했다.",
                    effects: {asset: 3, fame: 3, combat: 1, hp: -1, weaponMastery: 2}
                },
                failure: {
                    result: "슬라임들은 예상보다 끈질겼다. 파티를 꾸렸음에도 던전을 완전히 소탕하지 못했다.",
                    effects: {asset: 1, combat: 1, hp: -6, fame: -2, weaponMastery: 1}
                }
            },
            {text: "의뢰를 무시한다.", result: "당신은 이번 의뢰에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "event_030",
        progress: 2,
        title: "벌레 떼",
        category: "의뢰",
        spawnChance: 60,
        checkFactionRequirement: "adventurer",
        text: "벌레형 마물 무리가 나타났다. 어마어마한 수로 곡식을 먹어치우고 사람들을 공격하고 다니자 모험가 협회에 의해 토벌 의뢰가 내걸렸다.",
        choices: [
            {
                text: "의뢰를 받고 퇴치하러 나선다.",
                roll: {stat: "combat", difficulty: 20},
                success: {
                    result: "벌레 떼를 모조리 물리쳤다. 다시 상대하고 싶지는 않았다.",
                    effects: {asset: 4, fame: 2, combat: 1, hp: -2, weaponMastery: 2}
                },
                failure: {
                    result: "벌레들은 수가 너무 많고 질겼다. 당신은 벌레형 마물을 다시 상대할 생각은 접었다.",
                    effects: {combat: 1, hp: -6}
                }
            },
            {text: "의뢰를 무시한다.", result: "당신은 이번 의뢰에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "event_031",
        progress: 2,
        title: "덫에 걸린 토끼",
        category: "조우",
        spawnChance: 30,
        eventSeenExclusion: "event_031",
        text: "숲에서 덫에 다리가 걸린 토끼를 발견했다.",
        choices: [
            {
                text: "덫에서 풀어준다.",
                result: "토끼를 덫에서 풀어주자 토끼는 잠시간 당신을 올려다보더니 이내 절뚝거리는 다리로 뛰어 숲 속으로 사라졌다.",
                effects: {eventFlagsAdd: "rabbit01"}
            },
            {
                text: "숨을 끊어 잡아간다.",
                result: "토끼는 질 좋은 가죽과 고기로 팔렸다.",
                effects: {asset: 2, eventFlagsAdd: "rabbit02"}
            },
            {text: "무시한다.", result: "당신은 별다른 관심을 가지지 않았다."}
        ]
    },
    {
        id: "event_032",
        progress: 2,
        title: "떠밀려온 상자",
        category: "발견",
        spawnChance: 40,
        text: "해변을 걷던 중, 해변가에서 따개비 붙은 상자를 발견했다. 어디선다 파도에 떠밀려온듯하다.",
        choices: [
            {
                text: "상자를 열어본다.",
                randomOutcomes: [
                    {
                        weight: 45,
                        result: "상자를 까보자 값진 패물들이 제법 있었다.",
                        effects: {asset: 8}
                    },
                    {
                        weight: 45,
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
                    {weight: 45, result: "썩은 생선뿐이었다."}
                ]
            },
            {text: "무시한다.", result: "당신은 모르는 물건은 건드리지 않기로 했다."}
        ]
    },
    {
        id: "event_033",
        progress: 2,
        title: "도스기르오스는 마비의 향기",
        category: "의뢰",
        spawnChance: 70,
        statRequirement: {combat:  {min:16, max:26}},
        checkFactionRequirement: "hunter_guild",
        text: "독기의 골짜기에서 도스기르오스를 토벌하는 퀘스트다.\n\n[육산호의 대지에서 떨어지는 사냥감을 찾아 기르오스를 거느리며 배회하는 몬스터. 커다란 이빨의 마비 독으로 사냥감을 덮친다.]",
        choices: [
            {
                text: "퀘스트를 받고 토벌하러 나선다.",
                roll: {stat: "combat", difficulty: 26},
                success: {
                    result: "몇 차례의 교전 끝에 성공적으로 도스기르오스를 토벌했다.",
                    effects: {asset: 6, fame: 1, combat: 2, hp: -3, weaponMastery: 4}
                },
                failure: {
                    result: "도스기르오스를 토벌했지만 중독으로 적지 않은 피해를 입었다.",
                    effects: {asset: 6, hp: -8, combat: 1, weaponMastery: 2}
                }
            },
            {
                text: "레나에게 연락해 파티로 퀘스트에 나선다.",
                bondChoiceRequirement: { "레나": { unlocked: true } },
                roll: {stat: "combat", difficulty: 23},
                success: {
                    result: "레나가 도와주자 도스기리오스의 토벌은 매우 손쉬웠다. 그녀는 다음에 밥이나 한 번 사 주라고 하곤 퀘스트 보상은 당신이 전부 받았다.",
                    effects: {asset: 6, fame: 1, weaponMastery: 2, bondAdd:{"레나": 1}}
                },
                failure: {
                    result: "레나가 도와주자 토벌은 수월했지만 전투 중 중독 공격에 당하고 말았다. 토벌을 완료한 후 레나는 걱정하며 당신의 상태를 살폈다.",
                    effects: {asset: 4, hp: -4, weaponMastery: 1, bondAdd:{"레나": 1}}
                }
            },
            {text: "퀘스트를 무시한다.", result: "당신은 이번 퀘스트에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "event_034",
        progress: {min: 1, max: 2},
        title: "헌터의 장비",
        category: "일상",
        spawnChance: 40,
        statRequirement: {asset: 26},
        checkFactionRequirement: "hunter_guild",
        text: "헌터로 생활하다보면 하나의 무기만이 아니라 다양한 무기를 쓸 상황이 온다. 당신은 새로운 무기의 구매를 고민한다.",
        choices: [
            {
                text: "헌터식 태도를 구매한다.",
                statRequirement: {asset: 26},
                result: "헌터들이 사용하는 태도를 구매했다.",
                effects: {asset: -26, weaponsAdd: "hunter_long_sword"}
            },
            {
                text: "헌터식 해머를 구매한다.",
                statRequirement: {asset: 26},
                result: "헌터들이 사용하는 해머를 구매했다.",
                effects: {asset: -26, weaponsAdd: "hunter_hammer"}
            },
            {
                text: "헌터식 랜스를 구매한다.",
                statRequirement: {asset: 26},
                result: "헌터들이 사용하는 랜스를 구매했다.",
                effects: {asset: -26, weaponsAdd: "hunter_lance"}
            },
            {text: "그냥 지나친다.", result: "지금으로도 충분하다."}
        ]
    },
    {
        id: "event_035",
        progress: 2,
        title: "수련하는 헌터들",
        category: "조우",
        spawnChance: 60,
        eventSeenExclusion: "event_035",
        statRequirement: {fame: 15},
        checkFactionRequirement: "hunter_guild",
        text: "헌터에게 무기술은 자존심이다. 무기술을 단련하는 헌터들의 모임에서 당신을 초대했다.",
        choices: [
            {
                text: "함께 수련한다.",
                result: "서로의 무기를 맞대고 노하우를 공유하며 오래도록 무기술을 단련했다.",
                effects: {weaponMastery: 4, fame: 1}
            },
            {
                text: "헌터들과 친목을 다진다.",
                result: "헌터들과 서로의 무기에 대한 이야기를 늘여놓으며 친목을 다졌다.",
                effects: {fame: 4}
            },
            {text: "거절한다.", result: "당신은 바쁘다며 정중히 사양했다."}
        ]
    },
    {
        id: "event_036",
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
        id: "event_037",
        progress: 3,
        title: "뿔의 용은 모래의 바닥에",
        category: "의뢰",
        spawnChance: 65,
        statRequirement: {combat: 40},
        checkFactionRequirement: "hunter_guild",
        text: "디아블로스를 토벌하는 퀘스트가 내걸렸다.\n\n[사막의 폭군으로 두려움 받는 비룡. 영역에 대한 집착이 매우 강해 영역을 침범하는 자에게는 이상할 정도의 공격성을 보인다. 또, 자주 모래 속으로 파고 들기 때문인지 청각이 매우 발달하여 소리에 매우 민감하게 반응한다. 주식은 선인장. 별명은 각룡.]",
        choices: [
            {
                text: "퀘스트를 받고 토벌하러 나선다.",
                roll: {stat: "combat", difficulty: 50},
                success: {
                    result: "모래를 잔뜩 뒤집어써가며 성공적으로 디아블로스를 토벌했다.",
                    effects: {asset: 5, fame: 1, combat: 1, hp: -5, weaponMastery: 3}
                },
                failure: {
                    result: "디아블로스를 토벌했지만 부상이 적지 않았다.",
                    effects: {asset: 5, hp: -11, combat: 2, weaponMastery: 5}
                }
            },
            {
                text: "레나에게 연락해 파티로 퀘스트에 나선다.",
                bondChoiceRequirement: { "레나": { unlocked: true } },
                roll: {stat: "combat", difficulty: 44},
                success: {
                    result: "레나가 도와주자 디아블로스의 토벌은 제법 어렵지 않았다. 그녀는 다음에 밥이나 한 번 사 주라고 하곤 퀘스트 보상은 당신이 전부 받았다.",
                    effects: {asset: 5, hp: -3, fame: 1, weaponMastery: 1, bondAdd:{"레나": 1}}
                },
                failure: {
                    result: "레나가 도와주자 토벌은 수월했지만 전투 중 호흡이 흐트러져 몬스터의 공격에 당하고 말았다. 토벌을 완료한 후 레나는 걱정하며 당신의 상태를 살폈다.",
                    effects: {asset: 5, hp: -6, weaponMastery: 1, bondAdd:{"레나": 1}}
                }
            },
            {text: "퀘스트를 무시한다.", result: "당신은 이번 퀘스트에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "event_038",
        progress: 1,
        title: "기이한 마을 조사",
        category: "의뢰",
        spawnChance: 50,
        checkFactionRequirement: "tetra",
        text: "집단적으로 같은 환각을 보는 마을이 있다는 보고에 재단에서 당신을 조사원으로 파견했다.",
        choices: [
            {
                text: "마을을 조사한다.",
                randomOutcomes: [
                    {
                        weight: 50,
                        result: "마을에선 별다른 이상을 발견하지 못했다. 상부는 일단 사건을 보류했다.",
                        effects: {asset: 2}
                    },
                    {
                        weight: 50,
                        result: "마을의 우물에서 기이한 우상을 발견했다. 상부는 물품을 수거했고 이후 이 건은 당신의 실적으로 들어갔다.",
                        effects: {asset: 4, fame: 2}
                    }
                ]
            },
            {
                text: "사람들을 조사한다.",
                randomOutcomes: [
                    {
                        weight: 70,
                        result: "사람들에게선 별다른 이상을 발견하지 못했다. 상부는 일단 사건을 보류했다.",
                        effects: {asset: 2}
                    },
                    {
                        weight: 30,
                        result: "사람들은 공통적으로 마을의 우물에 대해 이야기했다. 우물을 조사하자 우물 속에서 기이한 우상을 발견했다. 상부는 물품을 수거했고 이후 이 건은 당신의 실적으로 들어갔다.",
                        effects: {asset: 8, fame: 3}
                    }
                ]
            }
        ]
    },
    {
        id: "event_039",
        progress: {min: 2, max: 3},
        title: "떠돌이 상인",
        category: "조우",
        spawnChance: 25,
        eventSeenExclusion: "event_039",
        statRequirement: {asset: 20},
        factionSpawnMultiplier: {adventurer: 1.5},
        text: "길에서 두꺼운 코트를 쓴 자를 마주쳤다. 특이한 모자를 쓴 그자는 자신을 행상인이라 소개했다.\n        \n\"어디서도 못 구하는 것들이지. 그렇고말고. 하나 사겠어? 진귀한 걸로.\"\n\n그자는 허리춤의 열쇠들을 짤랑이며 특이하게 생긴 물건들을 들여놓았다.",
        choices: [
            {
                text: "허리춤의 열쇠를 달라고 한다.",
                statRequirement: {asset: 70},
                result: "\"...이걸 사겠다고? 정말로 이것을.\"\n                \n상인은 잠시간 고민하더니 이내 거래를 결정했다.\n\n\"잘 써보라고. 보는 눈이 좋아.\"",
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
        id: "event_040",
        progress: {min: 2, max: 3},
        title: "고기 굽기",
        category: "모험",
        spawnChance: 45,
        checkFactionRequirement: "hunter_guild",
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
        id: "event_041",
        eventSeenExclusion: "event_041",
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
        id: "event_042",
        eventSeenExclusion: "event_042",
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
        id: "event_043",
        progress: 2,
        title: "골렘 토벌 의뢰",
        category: "의뢰",
        spawnChance: 50,
        statRequirement: {combat: 21},
        checkFactionRequirement: "adventurer",
        text: "골렘형 마물이 나타나 사람들을 위협하자 모험가 협회에서 토벌 의뢰를 내걸었다.",
        choices: [
            {
                text: "의뢰를 받고 토벌하러 나선다.",
                roll: {stat: "combat", difficulty: 30},
                success: {
                    result: "골렘의 단단한 몸체를 상대하기는 쉽지 않았지만, 당신은 무사히 해냈다.",
                    effects: {asset: 6, fame: 1, combat: 1, hp: -2, weaponMastery: 4}
                },
                failure: {
                    result: "골렘을 토벌했지만 골렘의 육중한 공격에 꽤나 부상을 입었다.",
                    effects: {asset: 6, combat: 1, hp: -8, weaponMastery: 2}
                }
            },
            {text: "의뢰를 무시한다.", result: "당신은 이번 의뢰에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "event_044",
        progress: {min: 1, max: 2},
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
        id: "event_045",
        progress: 1,
        title: "숙련된 헌터의 조언",
        category: "조우",
        spawnChance: 85,
        eventSeenExclusion: "event_045",
        checkFactionRequirement: "hunter_guild",
        text: "퀘스트에 나섰다가 한 헌터를 만났다. 숙련자로 보이는 그는 당신의 싸움을 보고 솜씨를 눈여겨봤다며 자신에게 더 많은 것을 배워볼 것을 제안한다.",
        choices: [
            {
                text: "무기술을 알려달라고 한다.",
                result: "그는 숙련된 시범을 여럿 보이며 당신에게 무기 다루는 기초적인 노하우를 전수해주었다.",
                effects: {weaponMastery: 5, traitsAdd: "숙련된 헌터에게 배움"}
            },
            {
                text: "전투 감각을 전수해달라고 한다.",
                result: "그는 몇가지 이론을 이야기해주더니 당신을 퀘스트에 데려가 실전에서 대응하는 법을 전수해주었다.",
                effects: {combat: 1, traitsAdd: "숙련된 헌터에게 배움"}
            },
            {
                text: "몬스터의 대응법을 알려달라고 한다.",
                result: "그는 몬스터에 대한 이론과 자신만이 아는 유용한 정보들을 전수해주었다.",
                effects: {bossAttackBonus: 3, bossDefenseBonus: 3, traitsAdd: "숙련된 헌터에게 배움"}
            },
            {text: "사양한다.", result: "당신은 바쁜 일이 있어 정중히 사양했다."}
        ]
    },
    {
        id: "event_046",
        progress: 2,
        title: "색채 추적",
        category: "의뢰",
        spawnChance: 55,
        statRequirement: {combat: 22},
        eventSeenExclusion: "event_046",
        checkFactionRequirement: "hunter_guild",
        text: "알 수 없는 색채에 휩싸인 동식물이 기이하게 변이된다는 소문이 있다. 몬스터들도 예외는 아니다.\n        \n조사가 필요한 현상이지만 알려진 정보가 너무 적다. 조사에 참여한다면 불확실한 위험이 따를 것이다.",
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
                        result: "색채 현상의 흔적을 찾아 조사하다가 신체 조직의 일부가 기이하게 변이된 몬스터와 조우했다. 몬스터는 비정상적으로 높은 공격성을 보였고 길드의 판단 하에 즉시 토벌 퀘스트가 발령됐다.\n                        \n몬스터는 무사히 토벌했지만 아직 색채 현상에 대한 단서는 부족하다.",
                        effects: {asset: 3, fame: 1, weaponMastery: 6, questAccept: "색채 추적"}
                    }
                ]
            },
            {text: "조사에 참여하지 않는다.", result: "당신은 불확실한 미스터리에 참여하지 않기로 했다."}
        ]
    },
    {
        id: "event_047",
        progress: 2,
        title: "색채에 변이된 라도발킨",
        category: "의뢰",
        spawnChance: 60,
        eventSeenExclusion: "event_047",
        checkFactionRequirement: "hunter_guild",
        questRequirement: {id: "색채 추적", active: true, min: 0},
        text: "색채 현상을 계속해서 추적하던 도중 변이가 강하게 일어난 라도발킨과 조우했다. 본래의 라도발킨과 다르게 매우 공격적인 행동 양상을 보였다.",
        choices: [
            {
                text: "길드에 보고 후 토벌한다.",
                roll: {stat: "combat", difficulty: 40},
                success: {
                    result: "변이가 발생한 라도발킨은 보다 공격적이고 행동 양상도 달랐다. 라도발킨을 무사히 토벌했지만 더 조사가 필요할듯하다.",
                    effects: {
                        fame: 1,
                        combat: 2,
                        hp: -4,
                        asset: 3,
                        questProgress: {"색채 추적": 1}
                    }
                },
                failure: {
                    result: "변이가 발생한 라도발킨은 보다 공격적이고 행동 양상이 달라 전투가 까다로웠다. 라도발킨을 겨우 토벌했지만 더 조사가 필요할듯하다.",
                    effects: {
                        fame: 1,
                        combat: 2,
                        hp: -10,
                        asset: 3,
                        questProgress: {"색채 추적": 1}
                    }
                }
            },
            {text: "멀리서 살펴보기만 하고 돌아간다.", result: "당장은 직접 뛰어들기보단 안전하게 조사만 하고 복귀했다."}
        ]
    },
    {
        id: "event_048",
        progress: {min: 2, max: 3},
        title: "색채에 변이된 숲",
        category: "모험",
        spawnChance: 60,
        eventSeenExclusion: "event_048",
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
        id: "event_049",
        progress: {min: 1, max: 4},
        title: "안쟈나프의 소재",
        category: "일상",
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
        id: "event_050",
        progress: 3,
        title: "색채에 변이된 얀가루루가",
        category: "의뢰",
        spawnChance: 65,
        eventSeenExclusion: "event_050",
        checkFactionRequirement: "hunter_guild",
        questRequirement: {id: "색채 추적", active: true, min: 2},
        text: "색채 현상을 계속해서 추적하던 도중 변이가 강하게 일어난 얀가루루가를 조우했다. 본래의 얀가루루가보다 더욱 위험한 개체로 확인된다.",
        choices: [
            {
                text: "길드에 보고 후 토벌한다.",
                roll: {stat: "combat", difficulty: 51},
                success: {
                    result: "변이가 발생한 얀가루루가를 토벌했다. 아직 색채의 정체에 대해선 밝혀진 것이 없지만 조사는 계속되는 중이다.",
                    effects: {
                        fame: 1,
                        combat: 2,
                        hp: -6,
                        asset: 5,
                        questProgress: {"색채 추적": 1}
                    }
                },
                failure: {
                    result: "변이가 발생한 얀가루루가는 본래와는 다른 행동패턴에 더 날렵하고 공격적인 모습을 보여 힘들게 토벌했다.  아직 색채의 정체에 대해선 밝혀진 것이 없지만 조사는 계속되는 중이다.",
                    effects: {
                        fame: 1,
                        combat: 2,
                        hp: -16,
                        weaponMastery: 7,
                        questProgress: {"색채 추적": 1}
                    }
                }
            },
            {text: "멀리서 살펴보기만 하고 돌아간다.", result: "당장은 직접 뛰어들기보단 안전하게 조사만 하고 복귀했다."}
        ]
    },
    {
        id: "event_051",
        progress: 2,
        title: "적열의 윤무곡",
        category: "의뢰",
        spawnChance: 50,
        statRequirement: {combat:  {min:14, max:26}},
        checkFactionRequirement: "hunter_guild",
        text: "길드에서 랑그로토라를 토벌하는 의뢰를 내걸었다.\n[마그마도 견뎌내는 두꺼운 붉은 갑각을 가져 「적갑수」라고도 불리는 아수. 몸을 둥글게 말아 뜨거운 지표면을 구르듯 이동한다.]",
        choices: [
            {
                text: "퀘스트를 받고 토벌하러 나선다.",
                roll: {stat: "combat", difficulty: 26},
                success: {
                    result: "마비성 침에 주의하며 랑그로토라를 무사히 토벌했다.",
                    effects: {asset: 4, fame: 1, combat: 1, hp: -2, weaponMastery: 4}
                },
                failure: {
                    result: "랑그로토라를 토벌했지만 마비성 침에 적지 않게 당했다.",
                    effects: {asset: 4, fame: 1, combat: 1, hp: -6, weaponMastery: 3}
                }
            },
            {
                text: "레나에게 연락해 파티로 퀘스트에 나선다.",
                bondChoiceRequirement: { "레나": { unlocked: true } },
                roll: {stat: "combat", difficulty: 21},
                success: {
                    result: "레나가 도와주자 랑그로토라의 토벌은 매우 손쉬웠다. 그녀는 다음에 밥이나 한 번 사 주라고 하곤 퀘스트 보상은 당신이 전부 받았다.",
                    effects: {asset: 4, fame: 1, weaponMastery: 2, bondAdd:{"레나": 1}}
                },
                failure: {
                    result: "레나가 도와주자 토벌은 수월했지만 전투 중 마비성 침에 당하고 말았다. 토벌을 완료한 후 레나는 걱정하며 당신의 상태를 살폈다.",
                    effects: {asset: 4, hp: -3, weaponMastery: 1, bondAdd:{"레나": 1}}
                }
            },
            {text: "의뢰를 무시한다.", result: "당신은 이번 퀘스트에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "event_052",
        progress: 3,
        title: "질풍의 신룡",
        category: "의뢰",
        spawnChance: 45,
        statRequirement: {combat: 38},
        checkFactionRequirement: "hunter_guild",
        text: "길드에서 나르가쿠르가를 토벌하는 의뢰를 내걸었다.\n[이명은 신룡(迅竜). 어둠에 몸을 숨기고, 무서울 정도로 빠른 속도로 집요하고 교활하게 먹이를 노리고, 추적한다. 싸우기 위한 무기로서 발달한 꼬리는 매우 유연하고, 파괴력이 강하다.]",
        choices: [
            {
                text: "퀘스트를 받고 토벌하러 나선다.",
                roll: {stat: "combat", difficulty: 47},
                success: {
                    result: "재빠르게 쇄도하는 공격은 위협적이었지만 나르가쿠르가를 무사히 토벌했다.",
                    effects: {asset: 5, fame: 1, combat: 1, hp: -3, weaponMastery: 4}
                },
                failure: {
                    result: "나르가쿠르가를 토벌했지만 재빠르게 움직이는 몬스터와 싸우기는 꽤나 고역이었다.",
                    effects: {asset: 5, fame: 1, combat: 1, hp: -7, weaponMastery: 4}
                }
            },
            {
                text: "레나에게 연락해 파티로 퀘스트에 나선다.",
                bondChoiceRequirement: { "레나": { unlocked: true } },
                roll: {stat: "combat", difficulty: 41},
                success: {
                    result: "레나가 도와주자 나르가쿠르가의 토벌은 어려울게 없었다. 그녀는 다음에 밥이나 한 번 사 주라고 하곤 퀘스트 보상은 당신이 전부 받았다.",
                    effects: {asset: 5, fame: 1, weaponMastery: 2, bondAdd:{"레나": 1}}
                },
                failure: {
                    result: "레나가 도와주자 토벌은 어렵지 않았지만 전투 중 몬스터의 재빠른 페이스에 말려 당하고 말았다. 토벌을 완료한 후 레나는 걱정하며 당신의 상처를 살폈다.",
                    effects: {asset: 5, hp: -4, weaponMastery: 1, bondAdd:{"레나": 1}}
                }
            },
            {text: "퀘스트를 무시한다.", result: "당신은 이번 퀘스트에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "event_053",
        progress: 2,
        title: "높은 산처럼 에워싼 갑옷",
        category: "의뢰",
        spawnChance: 60,
        statRequirement: {combat: {min:18, max:29}},
        checkFactionRequirement: "hunter_guild",
        text: "길드에서 그라비모스를 토벌하는 의뢰를 내걸었다.\n[기름 솟는 계곡에 나타나는 대형 비룡. 몸집이 크게 발달했고 강력한 열선을 쏘며 몸에서 다양한 가스를 분출한다. 특이한 껍데기는 매우 딱딱해서 웬만한 공격은 통하지 않으나, 껍데기가 파괴되면 예상치 못한 약점을 드러내기도 한다.]",
        choices: [
            {
                text: "퀘스트를 받고 토벌하러 나선다.",
                roll: {stat: "combat", difficulty: 29},
                success: {
                    result: "단단한 암석을 뚫어내어 약점이 드러난 그라비모스를 무사히 토벌했다.",
                    effects: {asset: 3, fame: 1, combat: 1, hp: -2, weaponMastery: 3}
                },
                failure: {
                    result: "그라비모스를 토벌했지만 단단한 암석을 뚫어내기 위해 고전하다가 부상을 입었다.",
                    effects: {asset: 3, fame: 1, combat: 1, hp: -7, weaponMastery: 3}
                }
            },
            {
                text: "레나에게 연락해 파티로 퀘스트에 나선다.",
                bondChoiceRequirement: { "레나": { unlocked: true } },
                roll: {stat: "combat", difficulty: 23},
                success: {
                    result: "레나가 도와주자 그라비모스의 토벌은 매우 손쉬웠다. 그녀는 다음에 밥이나 한 번 사 주라고 하곤 퀘스트 보상은 당신이 전부 받았다.",
                    effects: {asset: 3, fame: 1, weaponMastery: 2, bondAdd:{"레나": 1}}
                },
                failure: {
                    result: "레나가 도와주자 토벌은 수월했지만 무리하게 그라비모스의 갑각을 뚫으려다 공격에 당하고 말았다. 토벌을 완료한 후 레나는 걱정하며 당신의 상처를 살폈다.",
                    effects: {asset: 3, hp: -3, weaponMastery: 1, bondAdd:{"레나": 1}}
                }
            },
            {text: "퀘스트를 무시한다.", result: "당신은 이번 퀘스트에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    // {
    //     id: "event_054",
    //     progress: 2,
    //     title: "인도하는 땅",
    //     category: "의뢰",
    //     spawnChance: 70,
    //     statRequirement: {combat: 24},
    //     eventSeenExclusion: "event_054",
    //     checkFactionRequirement: "hunter_guild",
    //     text: "삼림 지대 생태계의 이변이 발견됐다. 갑작스럽게 빙설 지대가 생겨난 것이다. 길드는 사태 조사 후 곧 이 현상을 조사하러 파견될 헌터를 모집하기로 했다.",
    //     choices: [
    //         {text: "조사에 지원한다.", 
    //         result: "당신은 갑작스럽게 나타난 생태의 이변을 조사하기 위한 파견에 지원하고 퀘스트가 올 때까지 단단히 준비해두기로 했다.",
    //         effects: {questAccept: "인도하는 땅"}},
    //         {text: "조사에 지원하지 않는다.", 
    //         result: "당신은 이미 바쁘기에 지원하지 않기로 했다."}
    //     ]
    // },
    {
        id: "event_055",
        progress: 2,
        title: "다시 만난 헌터",
        category: "조우",
        spawnChance: 65,
        eventSeenExclusion: ["event_056","event_055"],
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
        id: "event_056",
        progress: 2,
        title: "비자발적 참여",
        category: "조우",
        spawnChance: 50,
        eventSeenExclusion: ["event_056","event_055"],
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
        id: "event_057",
        progress: {min:2, max:3},
        title: "빙결의 소나타",
        category: "의뢰",
        spawnChance: 50,
        statRequirement: {combat: {min:36, max:50}},
        checkFactionRequirement: "hunter_guild",
        text: "레이기에나를 토벌하는 퀘스트가 내걸렸다.\n[육산호의 대지의 주인. 포식대상인 라피노스 무리를 노리고 나타나서 전신에 냉기를 뿜어 사냥감의 움직임을 둔화시키면서 사냥을 한다.]",
        choices: [
            {
                text: "퀘스트를 받고 토벌하러 나선다.",
                roll: {stat: "combat", difficulty: 50},
                success: {
                    result: "빙결시키는 공격에 주의하며 레이기에나를 토벌했다.",
                    effects: {asset: 4, fame: 1, combat: 1, hp: -3, weaponMastery: 4}
                },
                failure: {
                    result: "레이기에나를 토벌했지만 냉기에 몸이 둔해진 사이 공격을 정통으로 당하고 말았다.",
                    effects: {asset: 4, fame: 1, combat: 1, hp: -10, weaponMastery: 4}
                }
            },
            {
                text: "레나에게 연락해 파티로 퀘스트에 나선다.",
                bondChoiceRequirement: { "레나": { unlocked: true } },
                roll: {stat: "combat", difficulty: 44},
                success: {
                    result: "레나가 도와주자 레이기에나의 토벌은 꽤나 할만했다. 토벌 직후 함께 추위에 떨며 돌아갔다.",
                    effects: {asset: 3, hp: -2, fame: 1, weaponMastery: 2, bondAdd:{"레나": 1}}
                },
                failure: {
                    result: "레나의 도움으로 레이기에나를 상대하는것은 할만했지만 무리해서 싸우려다 부상을 당하고 말았다. 토벌이 끝나고 레나는 한기에 떨면서도 당신의 상처를 걱정했다.",
                    effects: {asset: 3, hp: -8, weaponMastery: 1, bondAdd:{"레나": 1}}
                }
            },
            {text: "퀘스트를 무시한다.", result: "당신은 이번 퀘스트에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "event_058",
        progress: {min:2, max:3},
        title: "무역 마차",
        category: "조우",
        spawnChance: 60,
        statRequirement: {asset: 30},
        checkFactionRequirement: "hunter_guild",
        text: "마을에 먼 곳에서 온 상단의 마차들이 들어왔다. 진귀한 몬스터 소재들을 가지고 왔다고 한다. 당신은 그중 하나를 살펴봤다.",
        choices: [
            {
                text: "안쟈나프의 소재를 구매한다.",
                result: "안쟈나프의 소재를 구매했다.",
                effects: {asset: -19, traitsAdd: "안쟈나프의 소재를 보유"}
            },
            {
                text: "리오레우스의 소재를 구매한다.",
                result: "리오레우스의 소재를 구매했다.",
                effects: {asset: -28, traitsAdd: "리오레우스의 소재를 보유"}
            },
            {text: "상품을 사지 않고 돌아간다.", result: "당신에겐 살만한 상품이 없었다."}
        ]
    },
    {
        id: "event_059",
        progress: 2,
        title: "무기 시연회",
        category: "조우",
        spawnChance: 50,
        checkFactionRequirement: "hunter_guild",
        eventSeenExclusion: "event_059",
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
        id: "event_060",
        progress: {min:2, max:3},
        title: "마을 축제",
        category: "일상",
        spawnChance: 50,
        eventSeenExclusion: "event_060",
        checkFactionRequirement: "hunter_guild",
        text: "마을에서 풍요와 평화를 기원하며 축제가 열렸다. 화려한 구경거리와 다양한 먹거리로 거리가 떠들썩해졌다.",
        choices: [
            {
                text: "값비싼 특산 음식을 먹어본다",
                result: "평소 안 먹어보던 특산 요리를 먹어봤다. 혀끝에 남은 부드러운 맛이 잊혀지지 않았다.",
                effects: { asset: -4, hp: 15 }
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
        id: "event_061",
        progress: 3,
        title: "온천 마을",
        category: "일상",
        spawnChance: 70,
        eventSeenExclusion: "event_061",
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
        id: "event_062",
        progress: {min: 1, max: 4},
        title: "리오레우스의 소재",
        category: "일상",
        spawnChance: 100,
        traitRequirement: "리오레우스의 소재를 보유",
        statRequirement: {asset: 18},
        checkFactionRequirement: "hunter_guild",
        text: "당신은 리오레우스의 소재를 어떻게 사용할지 고민한다.",
        choices: [
            {
                text: "소재로 태도를 제작한다.",
                result: "리오레우스의 소재로 태도를 제작했다.",
                effects: {asset: -18, traitsRemove: "리오레우스의 소재를 보유", weaponsAdd: "rathalos_long_sword"}
            },
            {
                text: "소재로 활을 제작한다.",
                result: "리오레우스의 소재로 활을 제작했다.",
                effects: {asset: -18, traitsRemove: "리오레우스의 소재를 보유", weaponsAdd: "rathalos_bow"}
            },
            {
                text: "소재로 랜스를 제작한다.",
                result: "리오레우스의 소재로 랜스를 제작했다.",
                effects: {asset: -18, traitsRemove: "리오레우스의 소재를 보유", weaponsAdd: "rathalos_lance"}
            },
            {
                text: "판매한다.",
                result: "소재를 판매했다.",
                effects: {asset: 24}
            }
        ]
    },
    {
        id: "event_063",
        progress: 3,
        title: "미개척지 조사",
        category: "의뢰",
        spawnChance: 50,
        eventSeenExclusion: "event_063",
        checkFactionRequirement: "hunter_guild",
        text: "헌터 길드에서 정보가 부족한 미개척 지역에 조사를 나갈 조사단을 모집한다.",
        choices: [
            {
                text: "퀘스트를 받고 조사에 참여한다.",
                randomOutcomes: [
                    {
                        weight: 40,
                        result: "미지에 주의하며 조사를 나섰다. 몬스터들과 마주치긴 했지만 별다른 사고는 없었다. 당신은 지역의 환경과 생태를 기록하여 보고했다.",
                        effects: {asset: 3, fame: 1}
                    },
                    {
                        weight: 40,
                        result: "미지에 주의하며 조사를 나섰다. 위험한 몬스터나 환경때문에 조금 고된 일도 있었지만 그러는 사이 조사단의 다른 헌터들과 친해졌다. 무사히 그들과 함께 돌아온 당신은 지역의 환경과 생태를 기록하여 보고했다.",
                        effects: {asset: 3, fame: 3}
                    },
                    {
                        weight: 20,
                        result: "미지에 주의하며 조사를 나섰다. 몬스터들과 마주치긴 했지만 별다른 사고는 없었다. 무엇보다 지역엔 예상보다 고급진 자원이 풍족했고 조사단원들과 함께 자원을 채집해오며 추가 수익을 벌었다.",
                        effects: {asset: 6, fame: 1}
                    }
                ]
            },
            {
                text: "레나에게 연락해 함께 조사단에 나선다.",
                bondChoiceRequirement: { "레나": { unlocked: true } },
                result: "레나와 함께 조사단에 참여해 지역의 환경과 생태를 조사하고 기록했다. 캠프에선 다른 조사단원들이 잠든 동안 레나와 함께 불침번을 서며 둘끼리 이야기를 주고받는 시간을 가졌다.",
                effects: {asset: 3, fame: 1, bondAdd:{"레나": 1}}
            },
            {text: "퀘스트를 무시한다.", result: "당신은 이번 퀘스트에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "event_064",
        progress: 3,
        title: "강철 날개가 드리우는 그림자",
        category: "의뢰",
        spawnChance: 45,
        eventSeenExclusion: "event_064",
        statRequirement: {combat:54},
        checkFactionRequirement: "hunter_guild",
        text: "크샬다오라가 나타나고 격퇴를 위해 각지에서 헌터들이 모여들고 있다. 당신 앞의 게시판에도 크샬다오라 격퇴전이라는 문구가 보인다.",
        choices: [
            {
                text: "퀘스트를 받고 크샬다오라 격퇴에 참전한다.",
                roll: {stat: "combat", difficulty: 62},
                success: {
                    result: "당신은 각지에서 모인 헌터들과 만났고, 얼마 후 크샬다오라가 모습을 드러냈다. 각종 숙련된 헌터들의 전방 지원과 함께 활약을 아끼지 않으며 벌인 격한 전투 끝에 크샬다오라가 물러났다.",
                    effects: {hp: -6, asset: 6, fame: 5, combat: 2, weaponMastery: 4}
                },
                failure: {
                    result: "당신은 각지에서 모인 헌터들과 만났고, 얼마 후 크샬다오라가 모습을 드러냈다. 각종 숙련된 헌터들이 나섰지만 고룡의 힘은 만만치 않았다. 결국 당신은 전투중 부상으로 도중에 전선에서 물러났지만 얼마 후 격퇴전의 성공 소식이 들려올 때 축하 자리에는 참석할 수 있었다.",
                    effects: {hp: -13, asset: 4, fame: 3, combat: 2, weaponMastery: 3}
                } 
            },
            {text: "참전하지 않는다.", result: "당신은 아직은 이런 자리에는 참여하지 않기로 했다."}
        ]
    },
    {
        id: "event_065",
        eventSeenExclusion: "event_065",
        progress: 3,
        title: "사막에 핀 하얀 실꽃",
        category: "의뢰",
        spawnChance: 50,
        statRequirement: {combat: {min:37, max:50}},
        checkFactionRequirement: "hunter_guild",
        text: "사막에 나타난 야츠카다키를 토벌하는 의뢰가 내걸렸다.\n[온몸에 실을 두른 하얀 천과 같은 모습이 특징적이며, 「비지주」라고도 한다. 실을 사용해 헌터를 꼼짝 못 하게 만들며, 연소시킨 가스를 내뿜어 공격한다.]",
        choices: [
            {
                text: "퀘스트를 받고 토벌하러 나선다.",
                roll: {stat: "combat", difficulty: 49},
                success: {
                    result: "실과 고온성 가스로 몰아넣는 아슬아슬한 공격을 받아내가며 야츠카다키를 무사히 토벌했다.",
                    effects: {asset: 5, fame: 1, combat: 1, hp: -4, weaponMastery: 2}
                },
                failure: {
                    result: "레이기에나를 토벌했지만 점성의 실과 고온의 가스로 무장해 몰아넣는 사냥꾼을 피해 없이 받아내기는 쉽지 않았다.",
                    effects: {asset: 5, fame: 1, combat: 1, hp: -9, weaponMastery: 6}
                }
            },
            {
                text: "레나에게 연락해 파티로 퀘스트에 나선다.",
                bondChoiceRequirement: { "레나": { unlocked: true } },
                roll: {stat: "combat", difficulty: 46},
                success: {
                    result: "레나와 협동하여 야츠카다키의 공격을 하나하나 대처해가며 역으로 몬스터를 몰아넣어 사냥하는데 성공했다. 레나는 옷과 얼굴에 끈적한 하얀 실이 잔뜩 들러붙어 떼어내느라 고생했다.",
                    effects: {asset: 4, hp: -2, fame: 1, combat: 1, weaponMastery: 3, bondAdd:{"레나": 1}}
                },
                failure: {
                    result: "레나와 협동하여 야츠카다키의 공격에서 틈을 파고들었다. 끈적한 실에 다리가 얽혀 야츠카다키의 공격에 당하는 사고가 있었지만 어쨌든 토벌에는 성공했다. 레나와 함께 온몸에 들러붙은 끈적한 실을 떼어내느라 고생했다,",
                    effects: {asset: 4, hp: -7, combat: 1, weaponMastery: 3, bondAdd:{"레나": 1}}
                }
            },
            {text: "퀘스트를 무시한다.", result: "당신은 이번 퀘스트에 별다른 관심을 보이지 않고 지나쳤다."}
        ]
    },
    {
        id: "event_066",
        progress: 4,
        title: "인도하는 땅 정찰",
        category: "모험",
        spawnChance: 100,
        eventSeenExclusion: "event_066",
        checkFactionRequirement: "hunter_guild",
        statRequirement: {combat: 62},
        questRequirement: {id: "인도하는 땅", active: true, min: 0},
        text: "인도하는 땅에 정찰대로 파견됐다.",
        choices: [
            {
                text: "정찰에 나선다.",
                roll: {stat: "combat", difficulty: 68},
                success: {
                    result: "인도하는 땅은 대륙의 여러 환경과 몬스터들이 뒤섞인 기이한 생태를 띄고 있다는 점이 확인됐다. 위험도가 높은 몬스터들도 다수 발견됐지만 당신은 그 사이에서 무사히 첫 정찰 임무를 마쳤다.",
                    effects: { questProgress: {"인도하는 땅": 1} }
                },
                failure: {
                    result: "인도하는 땅은 대륙의 여러 환경과 몬스터들이 뒤섞인 기이한 생태를 띄고 있다는 점이 확인됐다. 정찰을 마치고 복귀하기까지 위험도가 높은 몬스터들과도 충돌이 잦아 부상을 면치는 못했다.",
                    effects: { hp: -9, questProgress: {"인도하는 땅": 1} }
                }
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
        title: "바다의 고독한 헌터",
        category: "조우",
        spawnChance: 20,
        factionSpawnMultiplier: { "hunter_guild": 1.2 },
        statRequirement: {combat: 26},
        eventSeenExclusion: "character_event_02",
        text: "해변에서 의문의 몬스터가 나타났다난 의뢰를 처리하러 왔을 때, 검을 빼들고 몬스터와 대치하려던 흰 머리칼의 여성과 마주쳤다.\n\n\"...돌아가. 여긴 아무나 끼어들 영역이 아니야.\"\n\n그녀는 상대중인 몬스터들보다 당신에게 경계심어린 시선을 보냈다.",
        choices: [
            { text: "그녀를 도와 몬스터들을 처리한다.",
            result: "\"돌아가라고 했을텐데.\"\n\n그녀와 함께 손쉽게 해변의 몬스터들을 처리했다. 사실 당신의 도움이 없었어도 그녀의 실력으로 어려움은 없었을지도 모른다. 검을 집어넣은 그녀가 당신을 돌아봤다.\n\n\"...서로 없던 일로 하자. 방금 상대한 괴물들은 잊어. 그리고 이 해변에 다시 오지 마.\"\n\n그녀는 잠시 당신을 보고 고민하듯 싶더니 이내 어디론가 자리를 떴다.",
            effects: { combat: 1, eventFlagsAdd:"알바레스_조우"} },
            { text: "돌아간다.", result: "당신은 그녀에게 현장을 맡기고 돌아갔다." }
        ]
    },
    {
        id: "character_event_03",
        progress: { min: 2, max: 3 },
        title: "의료 봉사",
        category: "조우",
        spawnChance: 80,
        statRequirement: {hp: {max:60}},
        eventSeenExclusion: "character_event_03",
        text: "전투와 모험으로 쌓인 상처에 대충 붕대를 감으며 쉬고 있자, 어디선가 붉은 장발의 여성이 당신에게 다가왔다.\n\n\"괘, 괜찮으세요? 부상이 심하신데...\"\n\n그녀는 뒤늦게 자신을 의료원이라고 소개하며 무상으로 치료해줄테니 상처를 보게 해달라며 걱정스럽게 당신을 바라본다.",
        choices: [
            { text: "치료를 받는다.",
            result: "그녀는 꽤나 전문적이고 복잡해보이는 기계 장비와 약물을 사용해 당신의 상처를 말끔히 치료했다.\n\n\"다음에는 조심해주세요..!\"",
            effects: { hp: 36, eventFlagsAdd:"히나_조우"} },
            { text: "사양한다.", result: "당신은 괜찮다며 걱정스럽게 당신을 붙잡으려는 그녀를 뿌리치고 떠났다." }
        ]
    },
    {
        id: "hidden_boss_event_01",
        progress: {min: 1, max: 4},
        title: "사자 호명",
        category: "히든 보스",
        traitRequirement: "부활자",
        spawnChance: 44,
        text: "길을 걷던 중 갑작스러운 한기가 엄습해온다. 당신은 본능적으로 알아챈다. 유예된 죽음이 제 운명을 찾아 돌아왔다는 것을.\n\n흐릿한 안개 속에서 검은 기수가 모습을 드러낸다.\n\n\"{PLAYER_NAME}, 명부를 집행하러 왔다.\"",
        choices: [
            {text: "도망칠 곳은 없다", hiddenBoss: "woltaxerg"}
        ]
    },
    {
        id: "hidden_boss_event_02",
        progress: {min: 1, max: 4},
        spawnChance: 40,
        eventSeenExclusion: "hidden_boss_event_02",
        eventFlagRequirement: "rabbit02",
        title: "토끼굴",
        category: "히든 보스",
        text: "당신은 숲을 모험하던 중 잠시 쉬어간다. 그런데 옆에 있는 굴 속에서 무언가 다가오는 것이 보인다.",
        choices: [
            {text: "목을 내놓아라!", hiddenBoss: "vorpal_rabbit"}
        ]
    },
    {
        id: "hidden_boss_event_test",
        progress: {min: 1, max: 4},
        spawnChance: 0,
        title: "평범한 보스",
        category: "히든 보스",
        text: "당신은 숲을 모험하던 중 잠시 쉬어간다. 그런데 옆에 있는 굴 속에서 무언가 다가오는 것이 보인다.",
        choices: [
            {text: "전투", hiddenBoss: "safijiiva"}
        ]
    },
    {
        id: "hidden_boss_event_03",
        progress: 4,
        title: "최후통첩",
        category: "히든 보스",
        traitRequirement: "죽음살해자",
        spawnChance: 90,
        text: "죽음이 당신을 찾아왔다.",
        choices: [
            {text: "도망칠 곳은 없다", hiddenBoss: "death"}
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
        category: "전직",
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
        category: "특수",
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
    },
    
    
    

    {
        id: "growth_event_001",
        progress: 1,
        eventSeenExclusion: "growth_event_001",
        title: "[제목 입력]",
        category: "성장",
        spawnChance: 60,
        text: "[텍스트 입력]",
        choices: [
            {text: "[선택지 작성]", result: "", effects: {combat: 1}},
            {text: "[선택지 작성]", result: "", effects: {weaponMastery: 3}}
        ]
    },
    {
        id: "growth_event_002",
        progress: 2,
        eventSeenExclusion: "growth_event_002",
        title: "[제목 입력]",
        category: "성장",
        spawnChance: 55,
        text: "[텍스트 입력]",
        choices: [
            {text: "[선택지 작성]", result: "", effects: {combat: 1}},
            {text: "[선택지 작성]", result: "", effects: {weaponMastery: 4}}
        ]
    },
    {
        id: "growth_event_003",
        progress: 3,
        eventSeenExclusion: "growth_event_003",
        title: "[제목 입력]",
        category: "성장",
        spawnChance: 50,
        text: "[텍스트 입력]",
        choices: [
            {text: "[선택지 작성]", result: "", effects: {combat: 2}},
            {text: "[선택지 작성]", result: "", effects: {weaponMastery: 6}}
        ]
    },
    {
        id: "growth_event_004",
        progress: 4,
        eventSeenExclusion: "growth_event_004",
        title: "[제목 입력]",
        category: "성장",
        spawnChance: 50,
        text: "[텍스트 입력]",
        choices: [
            {text: "[선택지 작성]", result: "", effects: {combat: 2}},
            {text: "[선택지 작성]", result: "", effects: {weaponMastery: 8}}
        ]
    },
    {
        id: "growth_event_005",
        progress: 4,
        eventFlagRequirement: "normalBossDefeated:4",
        eventSeenExclusion: "growth_event_005",
        title: "[제목 입력]",
        category: "성장",
        spawnChance: 40,
        text: "[텍스트 입력]",
        choices: [
            {text: "[선택지 작성]", result: "", effects: {combat: 2}},
            {text: "[선택지 작성]", result: "", effects: {weaponMastery: 8}}
        ]
    },
    {
        id: "accessory_event_001",
        progress: {min: 1, max: 2},
        eventSeenExclusion: "accessory_event_001",
        title: "[제목 입력]",
        category: "보상",
        spawnChance: 45,
        text: "[텍스트 입력]",
        choices: [
            {text: "[선택지 작성]", result: "", effects: {accessoriesAdd: "hunter_bracer"}},
            {text: "[선택지 작성]", result: "", effects: {accessoriesAdd: "keen_sight"}},
            {text: "[선택지 작성]", result: "", effects: {accessoriesAdd: "windstep_buckle"}}
        ]
    },
    {
        id: "accessory_event_002",
        progress: 2,
        eventSeenExclusion: "accessory_event_002",
        title: "[제목 입력]",
        category: "보상",
        spawnChance: 40,
        text: "[텍스트 입력]",
        choices: [
            {text: "[선택지 작성]", result: "", effects: {accessoriesAdd: "iron_ward"}},
            {text: "[선택지 작성]", result: "", effects: {accessoriesAdd: "guard_insignia"}},
            {text: "[선택지 작성]", result: "", effects: {accessoriesAdd: "weakpoint_medal"}},
            {text: "[선택지 작성]", result: "", effects: {accessoriesAdd: "veteran_charm"}}
        ]
    },
    {
        id: "skill_event_001",
        progress: 2,
        eventSeenExclusion: "skill_event_001",
        title: "[제목 입력]",
        category: "보상",
        spawnChance: 40,
        text: "[텍스트 입력]",
        choices: [
            {text: "[선택지 작성]", result: "", effects: {skillsAdd: "steady_aim"}},
            {text: "[선택지 작성]", result: "", effects: {skillsAdd: "guard_training"}}
        ]
    },
    {
        id: "skill_event_002",
        progress: 3,
        eventSeenExclusion: "skill_event_002",
        title: "[제목 입력]",
        category: "보상",
        spawnChance: 40,
        text: "[텍스트 입력]",
        choices: [
            {text: "[선택지 작성]", result: "", effects: {skillsAdd: "evasive_footwork"}},
            {text: "[선택지 작성]", result: "", effects: {skillsAdd: "battle_instinct"}}
        ]
    },
    {
        id: "skill_event_003",
        progress: 3,
        eventSeenExclusion: "skill_event_003",
        title: "[제목 입력]",
        category: "보상",
        spawnChance: 35,
        text: "[텍스트 입력]",
        choices: [
            {text: "[선택지 작성]", result: "", effects: {skillsAdd: "weakpoint_analysis"}},
            {text: "[선택지 작성]", result: "", effects: {skillsAdd: "iron_skin"}}
        ]
    },
    {
        id: "skill_event_004",
        progress: 4,
        eventSeenExclusion: "skill_event_004",
        title: "[제목 입력]",
        category: "보상",
        spawnChance: 35,
        text: "[텍스트 입력]",
        choices: [
            {text: "[선택지 작성]", result: "", effects: {skillsAdd: "battle_medicine"}}
        ]
    },
];