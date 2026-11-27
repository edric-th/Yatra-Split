export const APP_NAME = "Yatra Split"

export const CATEGORIES = ["Food", "Stay", "Transport", "Permits", "Gear", "Other"]

export const money = (n) => `Rs. ${Number(n || 0).toLocaleString("en-IN")}`

export const formatDate = (d) =>
  d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : ""
