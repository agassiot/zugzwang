import {
    bb64,
    bb_Zero,
    bb_Clone, 
    bb_Set, 
    bb_Clear,
    bb_IsSet
} from './bitwise64';

// create empty bitboard
export function empty(): bb64 {
    return bb_Zero();
}

export function setBit(bb: bb64, index: number): bb64 {
    return bb_Set(bb, index);
}

export function clearBit(bb: bb64, index: number): bb64 {
    return bb_Clear(bb, index);
}

export function isBitSet(bb: bb64, index: number): boolean {
    return bb_IsSet(bb, index);
}

// population count
export function countBits(bb: bb64): number {
    return pop32(bb.lo) + pop32(bb.hi);
}

// pop least significant bit; returns [index, remaining board]
export function popLSB(bb: bb64): [number, bb64] {
    const clone = bb_Clone(bb);
    for (let i=0; i<64; i++) {
        if (bb_IsSet(clone, i)) {
            const next = bb_Clear(clone, i);
            return [i, next];
        }
    }

    return [-1, clone];  //no set bits
}

////////////
function pop32(n: number): number {
    n = n >>> 0;
    let count = 0;
    while (n) {
        count++;
        n &= n - 1;
    }

    return count
}
