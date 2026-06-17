import axios from "axios";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const res = await axios.get(
      "https://api.steampowered.com/IPlayerService/GetRecentlyPlayedGames/v0001/",
      {
        params: {
          key: process.env.STEAM_KEY,
          steamid: "76561198359424792",
          format: "json",
        },
      }
    );

    const recentGames = res.data.response.games;

    const games = await Promise.all(
      recentGames.map(async (recentGame: {appid: number; name: string; playtime_forever: number }) => {
        const res = await axios.get(
          `https://store.steampowered.com/api/appdetails?appids=${recentGame.appid}&filters=basic,genres`
        );

        const game = res.data[recentGame.appid];

        if (!game?.success) return null;

        const hasSexualContent = game.data.genres?.some(
          (g: { description: string }) => g.description === "Sexual Content"
        ) || game.data.name.includes("18+");

        if (hasSexualContent) return null;

        return {
          ...recentGame,
          ...game.data,
        };
      })
    );

    return NextResponse.json(
      games.filter(game => game !== null)
    );
  } catch (err) {
    console.error("Failed to fetch recently played games:", err);
    return NextResponse.json({ error: "Failed to fetch games", data: err }, { status: 500 });
  }
}
