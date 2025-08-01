import { isBitSet } from './bitboard';
import { BoardState, Color, Piece } from '../core/state/board';
import { Move } from '../core/movegen/types';

export const DIRS = {
    N: 8,
    E: 1,
    S: -8,
    W: -1,
    NE: 9,
    NW: 7,
    SE: -7,
    SW: -9,
};

export function raycast(
    from: number,
    board: BoardState,
    color: Color,
    deltas: number[]
): Move[] {
    const moves: Move[] = [];

    const friendly = color === 'w' ? board.whitePieces : board.blackPieces;
    const enemy = color === 'w' ? board.blackPieces : board.whitePieces;

    for (const delta of deltas) {
        let sq = from;
        while (true) {
            const next = sq + delta;
            if (next < 0 || next >= 64 || crossedEdge(sq, next, delta)) break;

            if (isBitSet(friendly, next)) break;

            if (isBitSet(enemy, next)) {
            moves.push({ from, to: next, piece: `${color}?` as Piece });
            break;
            }
            
            moves.push({ from, to: next, piece: `${color}?` as Piece });
            sq = next;
        }
    }

    return moves;
}

function crossedEdge(from: number, to: number, delta: number): boolean {
    const fileDiff = Math.abs((from % 8) - (to % 8));
    return fileDiff > 2;
}
