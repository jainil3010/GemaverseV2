import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import { connectToDatabase } from '../../../utils/mongodb';

export default NextAuth({
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        }),
    ],
    callbacks: {
        async signIn(data) {
            const { db } = await connectToDatabase();
            // Save user data to MongoDB
            await db.collection('users').updateOne(
                {
                    email: data.user.email,
                },
                {
                    $set: {
                        email: data.user.email,
                        name: data.user.name,
                        image: data.user.image,
                        acesstoken: data.account.access_token
                    }
                },
                { upsert: true }

            );
            return true;
        },
    },
    secret: process.env.JWT_TOKEN,
    session: {
        // Set the maximum age of the session to null for infinite session
        maxAge: 12 * 30 * 24 * 60 * 60,
    },
});
