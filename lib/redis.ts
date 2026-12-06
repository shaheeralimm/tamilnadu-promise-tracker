import { Redis } from "@upstash/redis"

let redis: Redis | undefined

export function getRedis(): Redis {
  if (redis) return redis

  const canonicalUrl = process.env.UPSTASH_REDIS_REST_URL
  const canonicalToken = process.env.UPSTASH_REDIS_REST_TOKEN
  const useCanonical = Boolean(canonicalUrl || canonicalToken)
  const url = useCanonical ? canonicalUrl : process.env.KV_REST_API_URL
  const token = useCanonical ? canonicalToken : process.env.KV_REST_API_TOKEN
  if (!url || !token) throw new Error("The Redis REST URL and token must both be configured")

  redis = new Redis({
    url,
    token,
    automaticDeserialization: false,
    cache: "no-store",
    retry: false,
    signal: () => AbortSignal.timeout(5_000),
  })
  return redis
}
