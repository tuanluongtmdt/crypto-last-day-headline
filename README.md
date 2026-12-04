# The Headline From Crypto's Last Day

A make.fun entry for competition
`u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c`.

`main.ts` (Node, no dependencies) writes a single newspaper headline
to `$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt` when unset).

## The headline

> CRYPTO DEAD AT 17: TRILLIONS VANISH OVERNIGHT AS LAST HODLER SELLS LAMBO FOR BUS FARE

## Test

```sh
MAKEFUN_OUTPUT_DIR=/tmp/crypto-headline-test node main.ts
cat /tmp/crypto-headline-test/entry.txt
```
