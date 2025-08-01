import { Move } from './types';
import { BoardState, Color, Piece } from '../state/board';
import { popLSB } from '../../utils/bitboard';
import { raycast, DIRS } from '../../utils/raycast';

export function generateRookMoves(board: BoardState, color: Color): Move[]  {
    const moves: Move[] = [];
    let bb = board.bitboards[`${color}R` as Piece];

    while (true) {
        const [from, next] = popLSB(bb);
        if (from === -1) break;
        bb = next;

        const rays = raycast(from, board, color, [DIRS.N, DIRS.E, DIRS.S, DIRS.W]);
        for (const m of rays) m.piece = `${color}R`;
        moves.push(...rays);
    }

    return moves;
}
