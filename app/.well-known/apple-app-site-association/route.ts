export function GET() {
  const body = {
    applinks: {
      apps: [],
      details: [
        {
          appID: "REPLACE_WITH_TEAM_ID.com.tribeo.app",
          paths: ["/invite/*"],
        },
      ],
    },
  };
  return new Response(JSON.stringify(body, null, 2), {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
