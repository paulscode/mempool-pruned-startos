import { VersionGraph } from '@start9labs/start-sdk'
import { current } from './current'
import { v_3_3_1_16 } from './v3.3.1_16'
import { v_3_3_1_3 } from './v3.3.1_3'
import { v_3_3_1_31 } from './v3.3.1_31'
import { v_3_3_1_33 } from './v3.3.1_33'
import { v_3_3_1_34 } from './v3.3.1_34'
import { v_3_3_1_39 } from './v3.3.1_39'
import { v_3_3_1_40 } from './v3.3.1_40'
import { v_3_3_1_41 } from './v3.3.1_41'
import { v_3_3_1_42 } from './v3.3.1_42'
import { v_3_3_1_44 } from './v3.3.1_44'
import { v_3_3_2_0 } from './v3.3.2_0'
import { v_3_3_2_1 } from './v3.3.2_1'
import { v_3_3_2_2 } from './v3.3.2_2'
import { v_3_3_2_3 } from './v3.3.2_3'
import { v_3_3_2_4 } from './v3.3.2_4'
import { v_3_3_2_5 } from './v3.3.2_5'

export const versionGraph = VersionGraph.of({
  current,
  other: [
    v_3_3_1_3,
    v_3_3_1_16,
    v_3_3_1_31,
    v_3_3_1_33,
    v_3_3_1_34,
    v_3_3_1_39,
    v_3_3_1_40,
    v_3_3_1_41,
    v_3_3_1_42,
    v_3_3_1_44,
    v_3_3_2_0,
    v_3_3_2_1,
    v_3_3_2_2,
    v_3_3_2_3,
    v_3_3_2_4,
    v_3_3_2_5,
  ],
})
