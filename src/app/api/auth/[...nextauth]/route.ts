import NextAuth, { NextAuthOptions } from "next-auth";
import Auth0Provider from "next-auth/providers/auth0";
import { supabaseAdmin } from "@/lib/supabase/server";

export const authOptions: NextAuthOptions = {
    providers: [
        Auth0Provider({
            clientId: process.env.AUTH0_CLIENT_ID!,
            clientSecret: process.env.AUTH0_CLIENT_SECRET!,
            issuer: process.env.AUTH0_ISSUER!,
        }),
    ],
    callbacks: {
        async jwt({ token, account, profile }) {
            // Persist the user ID from Auth0
            if (account && profile) {
                token.sub = profile.sub || token.sub;
                token.email = profile.email;

                // Fetch user role from database on initial sign-in
                if (token.sub) {
                    const { data } = await supabaseAdmin
                        .from("user_roles")
                        .select("role")
                        .eq("user_id", token.sub)
                        .single();

                    token.role = data?.role || null;
                }
            }
            return token;
        },
        async session({ session, token }) {
            // Add user ID and role to session
            if (session.user) {
                session.user.id = token.sub as string;
                session.user.role = token.role as string | undefined;
            }
            return session;
        },
    },
    pages: {
        signIn: "/admin/login",
        error: "/admin/login",
    },
    session: {
        strategy: "jwt",
    },
    secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
