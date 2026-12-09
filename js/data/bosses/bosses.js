// 보스 기본 데이터
// 보스별 체력, 전투 판정 난이도, 페이즈, 보상 등을 정의합니다.
// phases의 hpThreshold는 남은 HP 비율(%)의 상한입니다.
// patterns의 id는 boss-patterns.js에 정의된 패턴 ID를 참조합니다.

export const bosses = {
    dummy_boss: {
        id: "dummy_boss",
        name: "임시 보스",
        maxHp: 120,
        intro: "asdf",
        attackDamage: 16,
        weakAttackDamage: 30,
        attackDifficulty: 10,
        defendDifficulty: 8,
        dodgeDifficulty: 12,
        weakAttackDifficulty: 13,
        phases: [
            {
                hpThreshold: 100,
                patterns: [
                    {
                        id: "claw",
                        weight: 50
                    },
                    {
                        id: "roar",
                        weight: 30
                    },
                    {
                        id: "fire_breath",
                        weight: 20
                    }
                ]
            },
            {
                hpThreshold: 50,
                patterns: [
                    {
                        id: "charge",
                        weight: 40
                    },
                    {
                        id: "fire_breath",
                        weight: 40
                    },
                    {
                        id: "opening",
                        weight: 20
                    }
                ]
            },
            {
                hpThreshold: 20,
                patterns: [
                    {
                        id: "charge",
                        weight: 60
                    },
                    {
                        id: "fire_breath",
                        weight: 40
                    }
                ]
            }
        ],
        rewards: {
            asset: 20,
            fame: 10
        }
    },
    dummy_normal_boss: {
        id: "dummy_normal_boss",
        name: "임시 일반 보스",
        maxHp: 150,
        intro: "테스트용 일반 보스가 앞을 가로막았다. 추후 정식 보스로 교체할 수 있다.",
        attackDamage: 16,
        weakAttackDamage: 30,
        attackDifficulty: 10,
        defendDifficulty: 8,
        dodgeDifficulty: 12,
        weakAttackDifficulty: 13,
        phases: [
            {
                hpThreshold: 100,
                patterns: [
                    {
                        id: "claw",
                        weight: 50
                    },
                    {
                        id: "roar",
                        weight: 30
                    },
                    {
                        id: "fire_breath",
                        weight: 20
                    }
                ]
            },
            {
                hpThreshold: 50,
                patterns: [
                    {
                        id: "charge",
                        weight: 40
                    },
                    {
                        id: "fire_breath",
                        weight: 40
                    },
                    {
                        id: "opening",
                        weight: 20
                    }
                ]
            },
            {
                hpThreshold: 20,
                patterns: [
                    {
                        id: "charge",
                        weight: 60
                    },
                    {
                        id: "fire_breath",
                        weight: 40
                    }
                ]
            }
        ],
        rewards: {
            asset: 10,
            fame: 5
        }
    },
    dummy_gate_boss: {
        id: "dummy_gate_boss",
        name: "임시 관문 보스",
        maxHp: 120,
        intro: "다음 단계로 향하는 길을 가로막는 임시 관문 보스다.",
        attackDamage: 16,
        weakAttackDamage: 30,
        attackDifficulty: 10,
        defendDifficulty: 8,
        dodgeDifficulty: 12,
        weakAttackDifficulty: 13,
        phases: [
            {
                hpThreshold: 100,
                patterns: [
                    {
                        id: "claw",
                        weight: 50
                    },
                    {
                        id: "roar",
                        weight: 30
                    },
                    {
                        id: "fire_breath",
                        weight: 20
                    }
                ]
            },
            {
                hpThreshold: 50,
                patterns: [
                    {
                        id: "charge",
                        weight: 40
                    },
                    {
                        id: "fire_breath",
                        weight: 40
                    },
                    {
                        id: "opening",
                        weight: 20
                    }
                ]
            },
            {
                hpThreshold: 20,
                patterns: [
                    {
                        id: "charge",
                        weight: 60
                    },
                    {
                        id: "fire_breath",
                        weight: 40
                    }
                ]
            }
        ],
        rewards: {
            asset: 20,
            fame: 10
        }
    },
    dummy_madness_normal_boss: {
        id: "dummy_madness_normal_boss",
        name: "임시 광기 특성 전용 보스",
        maxHp: 125,
        intro: "광기의 기운을 감지한 존재가 모습을 드러냈다. 광기 특성을 보유한 경우에만 일반 보스 후보에 추가된다.",
        attackDamage: 17,
        weakAttackDamage: 31,
        attackDifficulty: 11,
        defendDifficulty: 9,
        dodgeDifficulty: 13,
        weakAttackDifficulty: 14,
        phases: [
            {
                hpThreshold: 100,
                patterns: [
                    {
                        id: "claw",
                        weight: 40
                    },
                    {
                        id: "roar",
                        weight: 30
                    },
                    {
                        id: "fire_breath",
                        weight: 30
                    }
                ]
            },
            {
                hpThreshold: 50,
                patterns: [
                    {
                        id: "charge",
                        weight: 45
                    },
                    {
                        id: "fire_breath",
                        weight: 40
                    },
                    {
                        id: "opening",
                        weight: 15
                    }
                ]
            },
            {
                hpThreshold: 20,
                patterns: [
                    {
                        id: "charge",
                        weight: 60
                    },
                    {
                        id: "fire_breath",
                        weight: 40
                    }
                ]
            }
        ],
        rewards: {
            asset: 18,
            fame: 8
        }
    },
    anjanath: {
        id: "anjanath",
        name: "안쟈나프",
        bgm: "assets/bgm/anjanath.mp3",
        maxHp: 224,
        intro: "[난폭한 놈, 더 날뛰다]\n" +
            "\n" +
            "안쟈나프가 나타나 사람들과 생태를 위협하자 길드는 안쟈나프 토벌 퀘스트를 내걸었다.\n" +
            "길드에서 헌터를 필요로 한다. 당신이 이 퀘스트를 완료한다면 당신은 헌터로서 인정받을 것이다.\n" +
            "\n" +
            "[포식 대상인 초식종이 서식하는 고대수의 숲을 영역으로 하는 몬스터. 매우 호전적이기에 다른 몬스터들에게도 주저 없이 덤벼든다.]",
        weaponAffinity: {
            polearm: 1.5,
            sword: 0.7
        },
        attackDamage: 6,
        weakAttackDamage: 22,
        attackDifficulty: 10,
        defendDifficulty: 11,
        dodgeDifficulty: 13,
        weakAttackDifficulty: 0,
        phases: [
            {
                hpThreshold: 100,
                patterns: [
                    {
                        id: "bite",
                        weight: 20
                    },
                    {
                        id: "hit",
                        weight: 25
                    },
                    {
                        id: "check",
                        weight: 45
                    },
                    {
                        id: "opening",
                        weight: 10
                    }
                ]
            },
            {
                hpThreshold: 50,
                patterns: [
                    {
                        id: "bite",
                        weight: 25
                    },
                    {
                        id: "fire_breath",
                        weight: 35
                    },
                    {
                        id: "roar",
                        weight: 40
                    }
                ]
            }
        ],
        rewards: {
            asset: 15,
            fame: 5,
            combat: 5,
            weaponMastery: 7,
            hp: 30,
            traitsAdd: "안쟈나프의 소재를 보유"
        },
        factionRewards: [
            {
                faction: "hunter_guild",
                condition: "member",
                effect: "promote"
            }
        ]
    },
    ro_strum: {
        id: "ro_strum",
        name: "로 스트룸 : 변이",
        bgm: "assets/bgm/rostrum.mp3",
        maxHp: 172,
        intro: "로 스트룸의 강력한 변이 개체가 나타나자 막대한 현상금이 걸렸다. 당신은 무기를 빼들고 로 스트룸의 서식지를 찾아갔다.\n" +
            "        \n" +
            "[조류형 마물 로 스트룸의 변이 개체. 사냥에 있어 더 날렵하고 정확해졌기에 회피하려는 시도보다는 정면으로 방어하는 편이 적절할 것이다.]",
        weaponAffinity: {
            ranged: 1.6,
            blunt: 0.7
        },
        attackDamage: 7,
        weakAttackDamage: 20,
        attackDifficulty: 10,
        defendDifficulty: 13,
        dodgeDifficulty: 20,
        weakAttackDifficulty: 0,
        phases: [
            {
                hpThreshold: 100,
                patterns: [
                    {
                        id: "peck",
                        weight: 15
                    },
                    {
                        id: "claw",
                        weight: 15
                    },
                    {
                        id: "roar",
                        weight: 20
                    },
                    {
                        id: "hit",
                        weight: 10
                    },
                    {
                        id: "check",
                        weight: 40
                    }
                ]
            },
            {
                hpThreshold: 50,
                patterns: [
                    {
                        id: "peck",
                        weight: 25
                    },
                    {
                        id: "claw",
                        weight: 15
                    },
                    {
                        id: "hit",
                        weight: 10
                    },
                    {
                        id: "check",
                        weight: 50
                    }
                ]
            }
        ],
        rewards: {
            asset: 12,
            fame: 3,
            combat: 4,
            weaponMastery: 6,
            hp: 30
        }
    },
    snake: {
        id: "snake",
        name: "갑각뱀 바실리스크",
        bgm: "assets/bgm/snake.mp3",
        maxHp: 194,
        intro: "당신은 숲을 탐사하던 중 지형이 꿈틀거리는 것을 발견했다. 이윽고 그것은 잠들어있던 거대한 뱀이 깨어난 것이었다는 것을 알아챘다. 두꺼운 비늘로 무장한 " +
            "거대한 뱀이 당신을 노려오자 당신은 무기를 꺼내들었다.\n" +
            "        \n" +
            "[갑각과도 같은 비늘을 두른 거대한 뱀. 그 덩치로 천천히 찍어누르는 공격은 정면에서 받아내기보다 흘려내는 것이 적절하다.]",
        weaponAffinity: {
            blunt: 1.5,
            polearm: 1.5,
            sword: 0.8,
            ranged: 0.8
        },
        attackDamage: 1,
        weakAttackDamage: 26,
        attackDifficulty: 9,
        defendDifficulty: 16,
        dodgeDifficulty: 14,
        weakAttackDifficulty: 0,
        phases: [
            {
                hpThreshold: 100,
                patterns: [
                    {
                        id: "bite",
                        weight: 20
                    },
                    {
                        id: "slam",
                        weight: 20
                    },
                    {
                        id: "opening",
                        weight: 10
                    },
                    {
                        id: "check",
                        weight: 50
                    }
                ]
            },
            {
                hpThreshold: 50,
                patterns: [
                    {
                        id: "check",
                        weight: 30
                    },
                    {
                        id: "opening",
                        weight: 10
                    },
                    {
                        id: "slam",
                        weight: 30
                    },
                    {
                        id: "constrict",
                        weight: 30
                    }
                ]
            }
        ],
        rewards: {
            asset: 12,
            fame: 3,
            combat: 4,
            weaponMastery: 6,
            hp: 30
        }
    },
    trapper: {
        id: "trapper",
        name: "덫사냥꾼",
        bgm: "assets/bgm/trapper.mp3",
        maxHp: 216,
        intro: "콧노래를 흥얼거리며 가죽을 벗기는 사내와 마주했다. 자세히 보니, 벗기고 있는 것은 사람 가죽이었다.\n" +
            "\n" +
            "그는 미소지으며 자리에서 일어나 당신에게 걸어온다.\n" +
            "        \n" +
            "\"너의 가죽도 상등품이 되겠구만.\"\n" +
            "\n" +
            "[사람과 짐승을 가리지 않고 가죽을 벗기는 사냥꾼. 그의 가죽 코트 소재는 관통형 공격을 효과적으로 막아준다.]",
        weaponAffinity: {
            sword: 1.4,
            ranged: 0.7,
            polearm: 0.7
        },
        attackDamage: 4,
        weakAttackDamage: 18,
        attackDifficulty: 20,
        defendDifficulty: 30,
        dodgeDifficulty: 34,
        weakAttackDifficulty: 0,
        phases: [
            {
                hpThreshold: 100,
                patterns: [
                    {
                        id: "crossbow",
                        weight: 15
                    },
                    {
                        id: "trapper_slam",
                        weight: 15
                    },
                    {
                        id: "check",
                        weight: 60
                    },
                    {
                        id: "opening",
                        weight: 10
                    }
                ]
            }
        ],
        rewards: {
            asset: 18,
            fame: 2,
            combat: 4,
            weaponMastery: 8,
            hp: 30
        }
    },
    mephisto: {
        id: "mephisto",
        name: "메피스토",
        bgm: "assets/bgm/mephisto.mp3",
        maxHp: 246,
        intro: "죽여주마 메피스토",
        weaponAffinity: {
            sword: 1.2,
            ranged: 1.2,
            magic: 0.7
        },
        attackDamage: 5,
        weakAttackDamage: 12,
        attackDifficulty: 32,
        defendDifficulty: 40,
        dodgeDifficulty: 40,
        weakAttackDifficulty: 0,
        
        contractPattern: {
            id: "contract",
         every: 5
        },

        phases: [
            {
                hpThreshold: 100,
                patterns: [
                    {
                        id: "mephisto_01",
                        weight: 30
                    },
                    {
                        id: "mephisto_02",
                        weight: 20
                    },
                    {
                        id: "check",
                        weight: 40
                    },
                    {
                        id: "opening",
                        weight: 10
                    }
                ]
            },
            {
                hpThreshold: 66,
                patterns: [
                    {
                        id: "mephisto_01",
                        weight: 25
                    },
                    {
                        id: "mephisto_02",
                        weight: 25
                    },
                    {
                        id: "mephisto_03",
                        weight: 15
                    },
                    {
                        id: "check",
                        weight: 30
                    },
                    {
                        id: "opening",
                        weight: 5
                    }
                ]
            }
        ],
        rewards: {
            asset: 21,
            fame: 3,
            combat: 5,
            weaponMastery: 10,
            hp: 40
        },
        storyEvents: [
    {
        id: "mephisto_encounter",
        trigger: "start",
        category: "보스 조우",
        title: "메피스토",
        text: "\"자, 잠깐! 내가 왜 보스인거야..?!\"",
         choices: [
            {
                text: "죽여주마 메피스토",
                result: "\"에에에엑?!\""
            }
        ]
    },
    {
        id: "mephisto_defeat",
        trigger: "defeat",
        category: "보스 격파",
        title: "메피스토",
        text: "메피스토가 쓰러졌다.",
        choices: [
            {
                text: "동료로 데려간다.",
                resultText: "메피스토를 얻었다.",
                effects: { bondUnlock:"메피스토" }
            },
            {
                text: "죽인다.",
                resultText: "목을 꺾고 사지를 갈가리 찢어 죽였다."
            }
        ]
    }
],
    },
    seregios: {
        id: "seregios",
        name: "변이된 셀레기오스",
        bgm: "assets/bgm/seregios.mp3",
        maxHp: 252,
        intro: "색채 현상을 따라 추적하던 도중 색채에 강력하게 변이된 셀레기오스가 발견됐다고 한다.\n" +
            "\n" +
            "셀레기오스는 기존의 신체조직 일부가 괴사하고 반투명한 결정이 자라난 모습으로 매우 공격적인 모습을 보였다고 보고됐다.\n" +
            "        \n" +
            "길드는 즉시 토벌 퀘스트를 내걸었다.\n" +
            "\n" +
            "[황금빛으로 빛나는 무수한 비늘을 솔방울처럼 곤두세워서 나이프처럼 던지거나 사냥감을 베어 공격해서 천인룡이라고도 불린다.\n" +
            "강인한 악력과 날카로운 발톱을 지닌 다리로 공중에서 사냥감에 달려드는 등 높은 공격력을 가지고 있다.]",
        weaponAffinity: {
            ranged: 1.6,
            blunt: 0.6,
            magic: 1.3
        },
        attackDamage: 4,
        weakAttackDamage: 12,
        attackDifficulty: 28,
        defendDifficulty: 27,
        dodgeDifficulty: 36,
        weakAttackDifficulty: 0,
        phases: [
            {
                hpThreshold: 100,
                patterns: [
                    {
                        id: "claw02",
                        weight: 20
                    },
                    {
                        id: "scales",
                        weight: 20
                    },
                    {
                        id: "check",
                        weight: 50
                    },
                    {
                        id: "opening",
                        weight: 10
                    }
                ]
            },
            {
                hpThreshold: 40,
                patterns: [
                    {
                        id: "claw02",
                        weight: 10
                    },
                    {
                        id: "scales",
                        weight: 35
                    },
                    {
                        id: "check",
                        weight: 40
                    },
                    {
                        id: "opening",
                        weight: 15
                    }
                ]
            }
        ],
        rewards: {
            asset: 15,
            fame: 2,
            combat: 5,
            weaponMastery: 10,
            hp: 30,
            questProgress: {
                "색채 추적": 1
            }
        }
    },
    rathalos: {
        id: "rathalos",
        name: "리오레우스",
        bgm: "assets/bgm/rathalos.mp3",
        maxHp: 276,
        intro: "[왕자 아래의 드넓은 하늘]\n" +
            "\n" +
            "화룡 리오레우스가 갑작스럽게 출현하자 토벌 퀘스트가 지정됐다.\n" +
            "\n" +
            "당신은 무기를 빼들고 나섰다. 이번에도 퀘스트를 성공한다면 당신은 길드에서 진정한 헌터로 인정받을 것이다.\n" +
            "\n" +
            "[하늘의 제왕이자 두려움의 대상으로 불리는 비룡. 자화룡과 함께 둥지를 중심으로 넓은 영역을 형성해 상공에서 감시한다. 침입자가 있으면 뛰어난 비행 능력으로 급강하하여 강력한 독 발톱으로 공격한다. 불을 뿜기 때문에 화룡이라는 별명이 있다.]",
        weaponAffinity: {
            ranged: 1.4,
            blunt: 0.7,
            polearm: 1.2,
            sword: 1.2
        },
        attackDamage: -2,
        weakAttackDamage: 15,
        attackDifficulty: 34,
        defendDifficulty: 27,
        dodgeDifficulty: 36,
        weakAttackDifficulty: 0,
        phases: [
            {
                hpThreshold: 100,
                patterns: [
                    {
                        id: "rathalos_01",
                        weight: 25
                    },
                    {
                        id: "rathalos_02",
                        weight: 25
                    },
                    {
                        id: "rathalos_03",
                        weight: 10
                    },
                    {
                        id: "check",
                        weight: 40
                    }
                ]
            },
            {
                hpThreshold: 50,
                patterns: [
                    {
                        id: "rathalos_01",
                        weight: 10
                    },
                    {
                        id: "rathalos_03",
                        weight: 10
                    },
                    {
                        id: "rathalos_04",
                        weight: 40
                    },
                    {
                        id: "opening",
                        weight: 30
                    },
                    {
                        id: "check",
                        weight: 10
                    }
                ]
            }
        ],
        rewards: {
            asset: 20,
            fame: 3,
            combat: 6,
            weaponMastery: 10,
            traitsAdd: "리오레우스의 소재를 보유",
            hp: 40,
        },
        factionRewards: [
            {
                faction: "hunter_guild",
                condition: "member",
                effect: "promote"
            }
        ]
    },
    rathalos_duo: {
        id: "rathalos_duo",
        name: "리오레우스",
        maxHp: 206,
        intro: " ",
        weaponAffinity: {
            ranged: 1.4,
            blunt: 0.7,
            polearm: 1.2,
            sword: 1.2
        },
        attackDamage: -5,
        weakAttackDamage: 10,
        attackDifficulty: 34,
        defendDifficulty: 27,
        dodgeDifficulty: 36,
        weakAttackDifficulty: 0,
        patternOverrides: {
            rathalos_01: {
                damageBonus: 1,
                defendDifficultyBonus: 16,
                dodgeDifficultyBonus: 17,
            },
            rathalos_02: {
                damageBonus: 2,
                defendDifficultyBonus: 16,
                dodgeDifficultyBonus: 17,
            },
            rathalos_03: {
                damageBonus: 2,
                defendDifficultyBonus: 17,
                dodgeDifficultyBonus: 17,
            },
            rathalos_04: {
                damageBonus: 3,
                defendDifficultyBonus: 18,
                dodgeDifficultyBonus: 20,
            }
        },
        phases: [
            {
                hpThreshold: 100,
                patterns: [
                    {
                        id: "rathalos_01",
                        weight: 25
                    },
                    {
                        id: "rathalos_02",
                        weight: 25
                    },
                    {
                        id: "rathalos_03",
                        weight: 10
                    },
                    {
                        id: "check",
                        weight: 40
                    }
                ]
            },
            {
                hpThreshold: 60,
                patterns: [
                    {
                        id: "rathalos_01",
                        weight: 10
                    },
                    {
                        id: "rathalos_03",
                        weight: 10
                    },
                    {
                        id: "rathalos_04",
                        weight: 40
                    },
                    {
                        id: "opening",
                        weight: 30
                    },
                    {
                        id: "check",
                        weight: 10
                    }
                ]
            }
        ],
        rewards: {
            asset: 14,
            fame: 1,
            combat: 4,
            weaponMastery: 5,
            traitsAdd: "리오레우스의 소재를 보유",
            hp: 20,
        }
    },
    rathian_duo: {
        id: "rathian_duo",
        name: "리오레이아",
        maxHp: 203,
        intro: " ",
        weaponAffinity: {
            ranged: 1.3,
            blunt: 0.8,
            polearm: 1.2,
            sword: 1.2
        },
        attackDamage: -5,
        weakAttackDamage: 10,
        attackDifficulty: 34,
        defendDifficulty: 27,
        dodgeDifficulty: 36,
        weakAttackDifficulty: 0,
        phases: [
            {
                hpThreshold: 100,
                patterns: [
                    {
                        id: "rathian_01",
                        weight: 25
                    },
                    {
                        id: "rathian_02",
                        weight: 25
                    },
                    {
                        id: "rathian_03",
                        weight: 10
                    },
                    {
                        id: "check",
                        weight: 40
                    }
                ]
            },
            {
                hpThreshold: 60,
                patterns: [
                    {
                        id: "rathian_01",
                        weight: 10
                    },
                    {
                        id: "rathian_03",
                        weight: 10
                    },
                    {
                        id: "rathian_04",
                        weight: 40
                    },
                    {
                        id: "opening",
                        weight: 30
                    },
                    {
                        id: "check",
                        weight: 10
                    }
                ]
            }
        ],
        rewards: {
            asset: 14,
            fame: 1,
            combat: 4,
            weaponMastery: 5,
            traitsAdd: "리오레이아의 소재를 보유",
            hp: 20,
        }
    },
    zinogre: {
        id: "zinogre",
        name: "진오우거",
        bgm: "assets/bgm/zinogre.mp3",
        maxHp: 272,
        rageMechanic: {
            triggerPattern: "zinogre_06",

            gauge: 90,

            damageBonus: 2,
            difficultyBonus: 2,

            heavyPatterns: [
                { id: "zinogre_04", weight: 20 },
                { id: "zinogre_03", weight: 20 },
                { id: "zinogre_01", weight: 20 },
                { id: "check", weight: 40 }
            ],

            cooldown: 5,
            openingPattern: "opening"
        },
        intro: "[월하뇌명]\n\n몬스터에 대해 조사하던 도중 갑작스럽게 나타난 진오우거가 발견됐다. 본래의 서식지 밖에서 나타난 진오우거는 인근 마을과 생태의 위협으로 판단되어 긴급 토벌 의뢰가 내려졌다.\n\n[뇌광을 몸에 두른 그 모습 때문에 뇌랑룡이라 불리고 있는 아룡종. 기복이 심한 산림에서 서식하기 때문에 발톱이 날카롭고 사지가 강인하게 발달해있다.]",
        weaponAffinity: {
            ranged: 0.8,
            polearm: 1.2,
            sword: 1.2
        },
        attackDamage: -3,
        weakAttackDamage: 36,
        attackDifficulty: 31,
        defendDifficulty: 27,
        dodgeDifficulty: 36,
        weakAttackDifficulty: 0,
        phases: [
            {
                hpThreshold: 100,
                patterns: [
                    {
                        id: "zinogre_01",
                        weight: 11
                    },
                    {
                        id: "zinogre_02",
                        weight: 11
                    },
                    {
                        id: "zinogre_03",
                        weight: 8
                    },
                    {
                        id: "check",
                        weight: 20
                    },
                    {
                        id: "zinogre_06",
                        weight: 50
                    }
                ]
            }
        ],
        rewards: {
            asset: 20,
            fame: 2,
            combat: 6,
            weaponMastery: 12,
            traitsAdd: "진오우거 아종의 소재를 보유",
            hp: 45
        },
        factionRewards: [
            {
                faction: "hunter_guild",
                condition: "member",
                effect: "promote"
            }
        ]
    },
    nergigante: {
        id: "nergigante",
        name: "네르기간테",
        maxHp: 406,
        intro: "네르기간테의 임시 데이터",
         storyEvents: [
            {
                id: "nergigante_defeat",
                trigger: "defeat",
                category: "보스 격파",
                title: "네르기간테",
                text: "네르기간테가 도망갔다.",
                choices: [
                    {
                        text: "네르기간테를 추적한다.",
                        resultText: "추적하기로 했다.",
                        effects: {questAccept: "인도하는 땅"}
                    },
                    {
                        text: "추적하지 않는다.",
                        resultText: "추적하지 않았다."
                    }
                ]
            }
        ],
        weaponAffinity: {
            ranged: 0.7,
            polearm: 1.2,
            blunt: 1.2,
            sword: 0.8
        },
        attackDamage: -3,
        weakAttackDamage: 12,
        attackDifficulty: 60,
        defendDifficulty: 70,
        dodgeDifficulty: 70,
        weakAttackDifficulty: 0,
        phases: [
            {
                hpThreshold: 100,
                patterns: [
                    {
                        id: "nergigante_00",
                        weight: 50
                    },
                    {
                        id: "check",
                        weight: 50
                    },
                ]
            }
        ],
        rewards: {
            asset: 20,
            fame: 2,
            combat: 6,
            weaponMastery: 12,
            hp: 60
        }
    },
    woltaxerg: {
        id: "woltaxerg",
        name: "흑의 기수 볼타제르크",
        bgm: "assets/bgm/woltaxerg.mp3",
        progressDifficultyBonus: 20,
        progressDifficultyStart: 2,
        maxHp: 444,
        intro: "삶에서는 도망칠 수 있을지언정, 죽음에게서는 도망칠 수 없다.",
        weaponAffinity: {
            sword: 1.1,
            polearm: 1.1,
            blunt: 0.8,
            ranged: 0.8
        },
        attackDamage: -6,
        weakAttackDamage: 12,
        attackDifficulty: 36,
        defendDifficulty: 18,
        dodgeDifficulty: 24,
        weakAttackDifficulty: 0,
        phases: [
            {
                hpThreshold: 100,
                patterns: [
                    {
                        id: "woltaxerg_01",
                        weight: 20
                    },
                    {
                        id: "woltaxerg_02",
                        weight: 15
                    },
                    {
                        id: "woltaxerg_03",
                        weight: 15
                    },
                    {
                        id: "woltaxerg_05",
                        weight: 50
                    }
                ]
            },
            {
                hpThreshold: 50,
                patterns: [
                    {
                        id: "woltaxerg_01",
                        weight: 30
                    },
                    {
                        id: "woltaxerg_04",
                        weight: 30
                    },
                    {
                        id: "woltaxerg_05",
                        weight: 30
                    },
                    {
                        id: "opening",
                        weight: 10
                    }
                ]
            }
        ],
        rewards: {
            asset: 14,
            weaponMastery: 18,
            combat: 6,
            traitsAdd: "죽음살해자"
        }
    },
    death: {
        id: "death",
        name: "사신",
        bgm: "assets/bgm/death.mp3",
        maxHp: 444,
        intro: "삶에서는 도망칠 수 있을지언정, 죽음에게서는 도망칠 수 없다.",
        weaponAffinity: {
            sword: 0.4,
            blunt: 0.4,
            polearm: 0.4,
            ranged: 0.4,
            magic: 0.4
        },
        deathDomain: {
            damageRate: 0.1
        },
        phaseEffects: [
            {
                difficultyBonus: 0,
                deathDomainDamageRate: 0.1
            },
            {
                difficultyBonus: 2,
                deathDomainDamageRate: 0.15
            }
        ],
        attackDamage: 0,
        weakAttackDamage: 12,
        attackDifficulty: 44,
        defendDifficulty: 70,
        dodgeDifficulty: 70,
        weakAttackDifficulty: 0,
        phases: [
            {
                hpThreshold: 100,
                patterns: [
                    {
                        id: "death_01",
                        weight: 20
                    },
                    {
                        id: "death_02",
                        weight: 20
                    },
                    {
                        id: "death_03",
                        weight: 10
                    },
                    {
                        id: "death_05",
                        weight: 50
                    }
                ]
            },
            {
                hpThreshold: 44,
                patterns: [
                    {
                        id: "death_02",
                        weight: 20
                    },
                    {
                        id: "death_03",
                        weight: 20
                    },
                    {
                        id: "death_04",
                        weight: 20
                    },
                    {
                        id: "death_06",
                        weight: 40
                    }
                ]
            }
        ],
        rewards: {
            asset: 44,
            weaponMastery: 20,
            combat: 8,
            traitsAdd: "죽음모독자"
        }
    },
    vorpal_rabbit: {
        id: "vorpal_rabbit",
        name: "보팔 래빗",
        maxHp: 363,
        intro: "개빡친 토끼가 당신에게 달려든다.",
        weaponAffinity: {
            sword: 1.5,
            blunt: 0.7,
            polearm: 0.7
        },
        attackDamage: 10,
        weakAttackDamage: 25,
        attackDifficulty: 20,
        defendDifficulty: 20,
        dodgeDifficulty: 24,
        weakAttackDifficulty: 13,
        phases: [
            {
                hpThreshold: 100,
                patterns: [
                    {
                        id: "bite",
                        weight: 20
                    },
                    {
                        id: "charge",
                        weight: 10
                    },
                    {
                        id: "biting_neck",
                        weight: 30
                    },
                    {
                        id: "check",
                        weight: 40
                    }
                ]
            },
            {
                hpThreshold: 20,
                patterns: [
                    {
                        id: "bite",
                        weight: 10
                    },
                    {
                        id: "charge",
                        weight: 20
                    },
                    {
                        id: "biting_neck",
                        weight: 60
                    },
                    {
                        id: "opening",
                        weight: 10
                    }
                ]
            }
        ],
        rewards: {
            weaponMastery: 8,
            weaponsAdd: "vorpal_sword"
        }
    },
    safijiiva: {
        id: "safijiiva",
        name: "무페토 지바",
        maxHp: 5000,
        intro: "임시 데이터",
        weaponAffinity: {
        },
        attackDamage: 70,
        weakAttackDamage: 500,
        attackDifficulty: 83,
        defendDifficulty: 83,
        dodgeDifficulty: 83,
        weakAttackDifficulty: 0,
        phases: [
            {
                hpThreshold: 100,
                patterns: [
                    {
                        id: "opening",
                        weight: 100
                    }
                ]
            }
        ],
        rewards: {
            weaponMastery: 8
        }
    }
};
