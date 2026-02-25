import { SIMULATED_DELAY_MS } from '@/lib/constants'
import { getFromStorage, saveToStorage } from '@/lib/storage'

export async function mockDelay(ms: number = SIMULATED_DELAY_MS): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export { getFromStorage, saveToStorage }
