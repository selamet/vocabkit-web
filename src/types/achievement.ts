export type AchievementTier = 'bronze' | 'silver' | 'gold' | 'platinum'

export interface Achievement {
  id: string
  title: string
  description: string
  icon: string            // emoji
  tier: AchievementTier
  xpReward: number
  unlockedAt?: string     // ISO date — undefined = locked
  condition: string       // human-readable unlock condition
}
