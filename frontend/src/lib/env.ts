const env = {
  appName: process.env.NEXT_PUBLIC_APP_NAME ?? "Rent Management System",
  apiUrl: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000",
} as const;

export default env;
