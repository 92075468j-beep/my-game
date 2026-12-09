
export async function onRequestGet({ request, env }) {
    try {
        const url = new URL(request.url);
        const bossId = url.searchParams.get("boss_id");

        if (!bossId) {
            return Response.json(
                { error: "boss_id is required" },
                { status: 400 }
            );
        }

        if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) {
            return Response.json(
                { error: "Server configuration is missing" },
                { status: 500 }
            );
        }

        const headers = {
            apikey: env.SUPABASE_SERVICE_ROLE_KEY,
            Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`
        };

        const baseUrl = env.SUPABASE_URL.replace(/\/$/, "");

        // 보스 정보 조회
        const bossUrl = new URL(
            `${baseUrl}/rest/v1/raid_bosses`
        );
        bossUrl.searchParams.set("id", `eq.${bossId}`);
        bossUrl.searchParams.set("select", "*");

        const bossResponse = await fetch(bossUrl, { headers });

        if (!bossResponse.ok) {
            throw new Error("Failed to fetch raid boss");
        }

        const bosses = await bossResponse.json();

        if (!bosses.length) {
            return Response.json(
                { error: "Raid boss not found" },
                { status: 404 }
            );
        }

        const boss = bosses[0];

        // 현재 레이드 회차의 피해 기록 조회
        const contributionUrl = new URL(
            `${baseUrl}/rest/v1/raid_contributions`
        );

        contributionUrl.searchParams.set(
            "boss_id",
            `eq.${bossId}`
        );
        contributionUrl.searchParams.set(
            "encounter_number",
            `eq.${boss.encounter_number}`
        );
        contributionUrl.searchParams.set(
            "select",
            "run_id,character_name,damage"
        );
        contributionUrl.searchParams.set(
            "order",
            "damage.desc"
        );

        const contributionResponse = await fetch(
            contributionUrl,
            { headers }
        );

        if (!contributionResponse.ok) {
            throw new Error("Failed to fetch contributions");
        }

        const contributions = await contributionResponse.json();

        return Response.json({
            boss,
            contributions
        });

    } catch (error) {
        console.error("Raid state error:", error);

        return Response.json(
            { error: "Failed to load raid state" },
            { status: 500 }
        );
    }
}
