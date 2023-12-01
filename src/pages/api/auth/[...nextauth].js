import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export default NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {},
      authorize: async (credentials, req) => {
        console.log("here");
        const res = await fetch("http://localhost:7000/auth/check-session", {
          credentials: "include",
          headers: {
            Cookie: req.headers.cookie || "",
          },
        });

        if (!res.ok) {
          console.log("error from backend");
          throw new Error("Authentication failed");
        }
        console.log(res, "data error");
        const user = await res.json();

        // Assuming your backend returns a user object on successful authentication
        if (user) {
          return user; // Return user object
        } else {
          return null; // Return null if authentication fails
        }
      },
    }),
  ],
  callbacks: {
    async session({ session, user }) {
      console.log("hereee");
      if (user) {
        session.user = user;
      }
      return session;
    },
  },
  // Add additional NextAuth configuration as needed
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
