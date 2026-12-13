import { mongodbAdapter } from "@better-auth/mongo-adapter"
import { betterAuth } from "better-auth"
import { nextCookies } from "better-auth/next-js"
import { MongoClient } from "mongodb"

const globalForMongo = globalThis as unknown as {
  mongoClient?: MongoClient
}

function createMongoClient() {
  const url = process.env.BETTER_AUTH_DB_URL

  if (!url) {
    throw new Error(
      "Missing BETTER_AUTH_DB_URL. Add your MongoDB connection string to .env."
    )
  }

  return new MongoClient(url, { serverSelectionTimeoutMS: 8000 })
}

// Reuse the same connection across hot reloads in development.
const mongoClient = globalForMongo.mongoClient ?? createMongoClient()

if (process.env.NODE_ENV !== "production") {
  globalForMongo.mongoClient = mongoClient
}

const db = mongoClient.db("tutorpointdb")

const googleClientId = process.env.GOOGLE_CLIENT_ID
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET

const socialProviders =
  googleClientId && googleClientSecret
    ? {
        google: {
          clientId: googleClientId,
          clientSecret: googleClientSecret,
        },
      }
    : undefined

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  database: mongodbAdapter(db, { client: mongoClient }),

  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
    minPasswordLength: 8,
  },

  user: {
    additionalFields: {
      role: {
        type: ["student", "tutor", "admin"],
        required: true,
        defaultValue: "student",
        input: true,
      },
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const role = user.role

          // Public signup may only create students or tutors. Admin accounts
          // are assigned directly in the database until an admin flow exists.
          return {
            data: {
              ...user,
              role: role === "tutor" ? "tutor" : "student",
            },
          }
        },
      },
    },
  },
  socialProviders,
  plugins: [nextCookies()],
})
