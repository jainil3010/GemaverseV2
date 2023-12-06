// pages/api/auth/nextauth.ts
import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";

export default NextAuth({
  providers: [
    GoogleProvider({
      clientId:
        "128827144197-6t1mjm9l5hale3pim7elntvgc6h21dhp.apps.googleusercontent.com",
      clientSecret: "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",
    }),
    // Add other providers as needed
  ],
  secret: process.env.SECRET,
  // Optional: Add custom configurations
});

// import NextAuth from "next-auth";
// import GoogleProvider from "next-auth/providers/google";
// import { connectToDatabase } from "../../../utils/mongodb";

// const CustomGoogleProvider = (options) => {
//   const provider = GoogleProvider(options);

//   provider.profile = async (profile) => {
//     return {
//       id: profile.sub,
//       name: profile.name,
//       email: profile.email,
//       image: profile.picture,
//       access_token: profile.accessToken, // Include access_token in the profile
//     };
//   };

//   return provider;
// };

// export default NextAuth({
//   providers: [
//     CustomGoogleProvider({
//       clientId: process.env.GOOGLE_CLIENT_ID,
//       clientSecret: process.env.GOOGLE_CLIENT_SECRET,
//     }),
//   ],
//   callbacks: {
//     async signIn(data) {
//       const { db } = await connectToDatabase();
//       // Save user data to MongoDB
//       await db.collection("users").updateOne(
//         {
//           email: data.user.email,
//         },
//         {
//           $set: {
//             email: data.user.email,
//             name: data.user.name,
//             image: data.user.image,
//             acesstoken: data.account.access_token,
//           },
//           $setOnInsert: {
//             tokens: 0, // This will only be set for new users
//           },
//         },
//         { upsert: true }
//       );
//       return true;
//     },
//   },
//   secret: process.env.JWT_TOKEN,
//   session: {
//     // Set the maximum age of the session to null for infinite session
//     maxAge: 12 * 30 * 24 * 60 * 60,
//   },
// });
