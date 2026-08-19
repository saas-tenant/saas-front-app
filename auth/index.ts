import NextAuth from "next-auth";
import Zitadel from "next-auth/providers/zitadel";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Zitadel({
      issuer: process.env.ZITADEL_ISSUER,
      clientId: process.env.ZITADEL_CLIENT_ID!,
      // Only set this if you configured a CONFIDENTIAL web app in Zitadel.
      // Your .env only has a client id, which means you're likely using a
      // public client (PKCE) — leave this undefined in that case.
      clientSecret: process.env.ZITADEL_CLIENT_SECRET!,
      // Public client (no secret): tell the token endpoint not to expect one,
      // and rely on PKCE + state for security instead.
      ...(!process.env.ZITADEL_CLIENT_SECRET && {
        client: { token_endpoint_auth_method: "none" as const },
      }),
      checks: ["pkce", "state"],
      authorization: {
        params: { scope: "openid email profile offline_access" },
      },
    }),
  ],

  session: { strategy: "jwt" },

  pages: {
    signIn: "/login",
  },

  callbacks: {
    async jwt({ token, account }) {
      // Initial login
      if (account) {
        return {
          ...token,
          accessToken: account.access_token,
          refreshToken: account.refresh_token,
          accessTokenExpires: Date.now() + account.expires_in! * 1000,
        };
      }

      // Access token still valid
      if (Date.now() < (token.accessTokenExpires as number)) {
        return token;
      }

      // Access token expired → refresh
      return refreshAccessToken(token);
    },

    async session({ session, token }) {
      session.accessToken = token.accessToken as string;
      return session;
    },
  },
});

async function refreshAccessToken(token: any) {
  const response = await fetch(`${process.env.ZITADEL_ISSUER}/oauth/v2/token`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      client_id: process.env.ZITADEL_CLIENT_ID!,
      refresh_token: token.refreshToken,
    }),
  });

  const refreshed = await response.json();

  if (!response.ok) {
    throw new Error("Failed to refresh access token");
  }

  return {
    ...token,
    accessToken: refreshed.access_token,
    accessTokenExpires: Date.now() + refreshed.expires_in * 1000,

    // ZITADEL may rotate the refresh token
    refreshToken: refreshed.refresh_token ?? token.refreshToken,
  };
}
