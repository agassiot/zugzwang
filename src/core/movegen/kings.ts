import { bb64, bb_Zero } from '../../utils/bitwise64';
import { setBit, isBitSet, popLSB } from '../../utils/bitboard';
import { Square } from '../../constants/squares';
import { BoardState, Color, Piece } from '../state/board';
import { Move } from './types';

export const kingAttackTable: bb64[] = Array(64).fill(null).map(()=> bb_Zero());

(function initKingAttacks() {
    for (let sq=0; sq<64; sq++) {
        const rank = Math.floor(sq / 8);
        const file = sq % 8;

        const deltas = [
            [+1, 0], [-1, 0], [0, +1], [0, -1], 
            [+1, +1], [+1, -1], [-1, +1], [-1, -1], 
        ];

        for (const [dr, df] of deltas) {
            const r = rank + dr;
            const f = file + df;
            if (r >= 0 && r < 8 && f >=0 && f < 8) {
                const target = r * 8 + f;
                kingAttackTable[sq] = setBit(kingAttackTable[sq], target);
            }
        }
    }
})();

export function generateKingMoves(board: BoardState, color: Color): Move[] {
    const moves: Move[] = [];
    const bb = board.bitboards[`${color}K` as Piece];

    let working = bb;
    while (true) {
        const [from, next] = popLSB(working);
        if (from === -1) break;
        working = next;

        const attacks = kingAttackTable[from];
        for (let to=0; to<64; to++) {
            if (!isBitSet(attacks, to)) continue;

            const friendly = color === 'w' ? board.whitePieces : board.blackPieces;
            if (isBitSet(friendly, to)) continue;

            moves.push({
                from,
                to,
                piece: `${color}K`,
            });
        }
    }

    return moves;
}

