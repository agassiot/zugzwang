import { describe, it, expect } from 'vitest';

import {
    bb_Zero,
    bb_Set, 
    bb_IsSet,
    bb_Clear,
    bb_And,
    bb_Or,
} from '../src/utils/bitwise64';

import {
    setBit,
    clearBit,
    isBitSet,
    countBits,
} from '../src/utils/bitboard';

import { createEmptyBoard } from '../src/core/state/board';

describe('Bitboard utils', ()=>  {
    it('sets and clears bits', ()=> {
        let bb = bb_Zero();

        bb = setBit(bb, 10);
        expect(isBitSet(bb, 10)).toBe(true);

        bb = clearBit(bb, 10);
        expect(isBitSet(bb, 10)).toBe(false);
    });

    it('combines bitboards with AND/OR', ()=>  {
        let a = setBit(bb_Zero(), 5);
        let b = setBit(bb_Zero(), 5);
        let c = setBit(bb_Zero(), 10);

        expect(countBits(bb_And(a, b))).toBe(1);
        expect(countBits(bb_And(a, c))).toBe(0);
        expect(countBits(bb_Or(a, c))).toBe(2);
    });

    it('counts bits', ()=>  {
        let bb = bb_Zero();
        bb = setBit(bb, 1);
        bb = setBit(bb, 33);
        bb = setBit(bb, 63);

        expect(countBits(bb)).toBe(3);
    });
});

describe('BoardState', ()=>  {
    it('initializes with 12 empty bitboards', ()=>  {
        const board = createEmptyBoard();

        for (const key in board.bitboards)  {
            const bb = board.bitboards[key as keyof typeof board.bitboards];
            expect(countBits(bb)).toBe(0);
        }

        expect(board.sideToMove).toBe('w');
        expect(board.enPassantTarget).toBe(null);
        expect(board.castlingRights.wK).toBe(false);
        expect(board.fullmoveNumber).toBe(1);
    });
});

