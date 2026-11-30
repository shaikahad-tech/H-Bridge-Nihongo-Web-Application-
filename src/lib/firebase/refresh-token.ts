export async function exchangeRefreshToken(refreshToken: string) {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!apiKey) throw new Error("Firebase API key is not configured");
  const response = await fetch(`https://securetoken.googleapis.com/v1/token?key=${encodeURIComponent(apiKey)}`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: refreshToken }),
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Firebase refresh token was rejected");
  const result = await response.json() as { id_token?: string; refresh_token?: string };
  if (!result.id_token || !result.refresh_token) throw new Error("Firebase refresh response was incomplete");
  return { idToken: result.id_token, refreshToken: result.refresh_token };
}
