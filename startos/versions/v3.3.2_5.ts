import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const notes = `BTCB2 prices come from NonKYC again.

NonKYC renamed the coin's ticker from BTCB2 to XBT on 2026-12-01, and its BTCB2/USDT market stopped answering, so on the BLAKE2b chain Mempool's BTCB2 prices came from CoinCodex alone and the price history got no new hours. It now reads NonKYC's XBT/USDT market, and only while NonKYC names that market Bitcoin Blake2B, so a ticker later given to another coin is never read as this one. NonKYC kept the market's history under the new name, so hours missed since the rename are filled in.

On the SHA256 chain nothing changes. Nothing you have set changes, and no reindex is needed.`

export const v_3_3_2_5 = VersionInfo.of({
  version: '3.3.2:5',
  releaseNotes: {
    en_US: notes,
    es_ES: notes,
    de_DE: notes,
    pl_PL: notes,
    fr_FR: notes,
  },
  migrations: {
    // Nothing to migrate: only the backend image changed.
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
