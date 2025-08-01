import { Move } from './types';
import { BoardState, Color, Piece } from '../state/board';
import { popLSB } from '../../utils/bitboard';
import { raycast, DIRS } from '../../utils/raycast';

export function generateBishopMoves(board: BoardState, color: Color): Move[]  {
    const moves: Move[] = [];
    let bb = board.bitboards[`${color}B` as Piece];

    while (true) {
        const [from, next] = popLSB(bb);
        if (from === -1) break;
        bb = next;

        const rays = raycast(from, board, color, [DIRS.NE, DIRS.NW, DIRS.SE, DIRS.SW]);
        for (const m of rays) m.piece = `${color}B`;
        moves.push(...rays);
    }

    return moves;
}
