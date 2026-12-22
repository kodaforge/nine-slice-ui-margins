#!/usr/bin/env node
import assert from 'node:assert/strict';

export function sliceFloor(width, height, [top, right, bottom, left]) {
  const fixedW = left + right;
  const fixedH = top + bottom;
  return {
    fixedW, fixedH,
    nativeCenterW: width - fixedW,
    nativeCenterH: height - fixedH,
    zeroCenterSize: [fixedW, fixedH],
    minOnePxCenterSize: [fixedW + 1, fixedH + 1]
  };
}

const large = sliceFloor(390, 260, [23, 26, 31, 26]);
assert.deepEqual(large.zeroCenterSize, [52, 54]);
assert.deepEqual(large.minOnePxCenterSize, [53, 55]);
console.log('Verified 9-slice zero-center floor:', large);
