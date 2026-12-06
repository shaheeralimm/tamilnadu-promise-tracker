import { getRedis } from "./redis.ts"

// Existing values are stored as JSON strings.
export async function kvGet<T>(key: string): Promise<T | null> {
  const result = await getRedis().get<string | T>(key)
  if (!result) return null
  return typeof result === "string" ? JSON.parse(result) : result
}

export async function kvExists(key: string): Promise<boolean> {
  const result = await getRedis().exists(key)
  if (result !== 0 && result !== 1) {
    throw new Error("Unexpected Redis existence check response")
  }
  return result === 1
}

export async function kvSet(key: string, value: unknown): Promise<void> {
  await getRedis().set(key, JSON.stringify(value))
}
