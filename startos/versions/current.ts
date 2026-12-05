import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const notes = `On a pruned Bitcoin Knots (BLAKE2b) node, indexing past blocks no longer stops at the first pruned block after the chain split. Those blocks have a longer header, which the block reader did not expect. Reported by dskudi.

The difficulty adjustment and its timing are now read from block headers, which your node keeps for every block, rather than from whole blocks. On a pruned node that saves fetching two old blocks from peers at every start and one more with every new block. Suggested by dskudi.

The transaction tool that fills in a PSBT's parent transactions now refuses malformed input and PSBTs with more than 100 inputs, from upstream Mempool. On a pruned node each input could otherwise mean a block fetched from peers.

Backend libraries updated: express 4.22.3, bitcoinjs-lib 6.1.10, ws 8.23.1.

Nothing you have set changes, and no reindex is needed.`

export const current = VersionInfo.of({
  version: '3.3.2:6',
  releaseNotes: {
    en_US: notes,
    es_ES: notes,
    de_DE: notes,
    pl_PL: notes,
    fr_FR: notes,
  },
  migrations: {
    // Nothing to migrate: only the images changed.
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
