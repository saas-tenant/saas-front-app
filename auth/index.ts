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
    // Persist the OIDC tokens on the JWT right after sign-in.
    async jwt({ token, account }) {
      if (account) {
        token.accessToken = account.access_token;
        token.idToken = account.id_token;
        token.refreshToken = account.refresh_token;
        token.expiresAt = account.expires_at;
      }
      return token;
    },

    // Expose only what the client actually needs.
    async session({ session, token }) {
      session.accessToken = token.accessToken as string | undefined;
      session.error = token.error as string | undefined;
      return session;
    },
  },
});
