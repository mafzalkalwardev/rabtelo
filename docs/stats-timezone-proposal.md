# Call reporting timezone note

User-facing call timestamps and the overview's “calls today” calculation use `America/New_York`, as implemented in `lib/shop-timezone.ts` and the current overview UI. This is the shop timezone inherited from the source deployment.

Review the “talk today” aggregate before deployment: the admin stats API may still bucket by the runtime host's timezone. If it differs from the shop date, pass an explicit configured timezone through the stats calculation and cover midnight-boundary cases with tests. Do not silently change existing call timestamps or database values.
