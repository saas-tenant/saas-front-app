import NextAuth from "next-auth";
import Zitadel from "next-auth/providers/zitadel";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Zitadel({
      clientId: process.env.ZITADEL_CLIENT_ID!,
      issuer: process.env.ZITADEL_ISSUER!,
      clientSecret: "", // Leave empty for PKCE public client
      authorization: {
        params: {
          scope:
            "openid profile email urn:zitadel:iam:org:project:id:zitadel:aud",
        },
      },
    }),
  ],
  callbacks: {
    async jwt({ token, account }) {
      if (account) {
        token.accessToken = account.access_token;
      }
      return token;
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken as string;
      return session;
    },
  },
});
