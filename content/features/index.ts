import { pricingFeatures } from './pricing'
import { operationsFeatures } from './operations'
import { channelFeatures } from './channels'
import { teamFeatures } from './teams'
export const evidence = [...pricingFeatures, ...channelFeatures, ...operationsFeatures, ...teamFeatures]
export const features = evidence.map(([group, title, body, path]): [string, string, string, string] => [
  group,
  title,
  body,
  path,
])
