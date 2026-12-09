
export async function onRequestPost({ request, env }) {
    try {
        const baseUrl = env.SUPABASE_URL?.replace(/\/$/, "");
        const secretKey = env.SUPABASE_SECRET_KEY;

        if (!baseUrl || !secretKey) {
            return Response.json(
                { error: "Server configuration is missing" },
                { status: 500 }
            );
        }

        const body = await request.json();

        const {
            boss_id,
            run_id,
            character_name,
            damage
        } = body;

        if (
            typeof boss_id !== "string" || !boss_id.trim() ||
            typeof run_id !== "string" || !run_id.trim() ||
            typeof character_name !== "string" || !character_name.trim() ||
            !Number.isSafeInteger(damage) || damage <= 0
        ) {
            return Response.json(
                { error: "Invalid damage request" },
                { status: 400 }
            );
        }

        const response = await fetch(
            `${baseUrl}/rest/v1/rpc/apply_raid_damage`,
            {
                method: "POST",
                headers: {
                    apikey: secretKey,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    p_boss_id: boss_id,
                    p_run_id: run_id,
                    p_character_name: character_name,
                    p_damage: damage
                })
            }
        );

        if (!response.ok) {
            const detail = await response.text();

            console.error("Raid damage error:", detail);

            return Response.json(
                { error: "Failed to apply raid damage", detail },
                { status: response.status }
            );
        }

        const result = await response.json();

        return Response.json({ success: true, result });

    } catch (error) {
        console.error("Raid damage API error:", error);

        return Response.json(
            { error: "Invalid request or server error" },
            { status: 500 }
        );
    }
}
