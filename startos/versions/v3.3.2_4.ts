import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const notes = `BTCB2 prices come from NonKYC.

The Neoxa exchange was breached and has closed. On the BLAKE2b chain, Mempool read BTCB2's fiat price and its price history from Neoxa, so it had no new BTCB2 prices. It now reads NonKYC's BTCB2/USDT market (USDT taken as a dollar), with CoinCodex's price standing in while NonKYC can't be read. Hours missing from the price history are filled in from NonKYC's hourly prices; prices already recorded are kept.

On the SHA256 chain nothing changes. Nothing you have set changes, and no reindex is needed.`

export const v_3_3_2_4 = VersionInfo.of({
  version: '3.3.2:4',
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
