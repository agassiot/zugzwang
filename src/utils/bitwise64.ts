export type bb64 = {
    lo: number
    hi: number
};

export function bb_Zero(): bb64 {
    return { lo: 0, hi: 0 };
}

export function bb_Clone(bb: bb64): bb64 {
    return { lo: bb.lo >>> 0, hi: bb.hi >>> 0 };
}

export function bb_And(a: bb64, b: bb64): bb64 {
    return { lo: a.lo & b.lo, hi: a.hi & b.hi };
}

export function bb_Or(a: bb64, b: bb64): bb64 {
    return { lo: a.lo | b.lo, hi: a.hi | b.hi };
}

export function bb_Xor(a: bb64, b: bb64): bb64 {
    return { lo: a.lo ^ b.lo, hi: a.hi ^ b.hi };
}

export function bb_Not(a: bb64): bb64 {
    return { lo: ~a.lo >>> 0, hi: ~a.hi >>> 0 };
}

export function bb_Shl(a: bb64, n: number): bb64 {
    if (n === 0) return bb_clone(a);
    if (n >= 64) return bb_Zero();
    if (n >= 32) return { lo: 0, hi: (a.lo << (n - 32)) >>> 0 };

    return {
        lo: (a.lo << n) >>> 0,
        hi: ((a.hi << n) | (a.lo >>> (32 - n))) >>> 0,
    };
}


export function bb_Shr(a: bb64, n: number): bb64 {
    if (n === 0) return bb_clone(a);
    if (n >= 64) return bb_Zero();
    if (n >= 32) return { lo: (a.hi >>> (n - 32)) >>> 0, hi: 0 }

    return {
        lo: ((a.lo >>> n) | (a.hi << (32 - n))) >>> 0,
        hi: (a.hi >>> n) >>> 0,
    };
}

export function bb_IsSet(a: bb64, bitIndex: number): boolean {
    return bitIndex < 32 
        ? (a.lo & (1 << bitIndex)) !== 0 
        : (a.hi & (1 << (bitIndex - 32))) !== 0;
        
}

export function bb_IsZero(bb: bb64): boolean {
    return bb.lo === 0 && bb.hi === 0;
}

export function bb_Set(a: bb64, bitIndex: number): bb64 {
    return bitIndex < 32 
        ? { lo: a.lo | (1 << bitIndex), hi: a.hi }
        : { lo: a.lo, hi: a.hi | (1 << (bitIndex - 32)) };
}

export function bb_Clear(a: bb64, bitIndex: number): bb64 {
    return bitIndex < 32 
        ? { lo: a.lo & ~(1 << bitIndex), hi: a.hi }
        : { lo: a.lo, hi: a.hi & ~(1 << (bitIndex - 32)) };
}
