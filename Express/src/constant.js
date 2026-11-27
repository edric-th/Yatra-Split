import "dotenv/config"

export const port = process.env.PORT || 8000
// 127.0.0.1 instead of localhost avoids an IPv6 mismatch with mongod on some Ubuntu setups
export const dbUrl = process.env.DB_URL || "mongodb://127.0.0.1:27017/yatraSplit"
export const clientUrl = process.env.CLIENT_URL || "http://localhost:5173"
export const secretKey = process.env.JWT_SECRET || "dev-secret-change-me"

if (!process.env.JWT_SECRET) {
    console.warn("JWT_SECRET is not set in .env, using an insecure development secret.")
}
