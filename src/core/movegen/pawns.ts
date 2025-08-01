import { bb64, bb_Zero } from '../../utils/bitwise64';
import { setBit, isBitSet, popLSB } from '../../utils/bitboard';
import { Square } from '../../constants/squares';
import { BoardState, Color, Piece } from '../state/board';
import { Move } from './types';
import { isOccupied, isEnemyOccupied } from '../../utils/board';


export function generatePawnMoves(board: BoardState, color: Color): Move[] {
    const moves: Move[] = [];
    const bb = board.bitboards[`${color}P` as Piece];

    const dir = color === 'w' ? 8 : -8;
    const startRank = color === 'w' ? 1 : 6;
    const enPassant = board.enPassantTarget;

    let working = bb;
    while (true) {
        const [from, next] = popLSB(working);
        if (from === -1) break;
        working = next;

        const rank = Math.floor(from / 8);
        const file = from % 8;

        const forward = from + dir;
        if (forward >= 0 && forward < 64) {
            if (!isOccupied(board, forward)) {
                moves.push({ from, to: forward, piece: `${color}P` });

                // double push
                if (rank === startRank) {
                    const doubleForward = from + 2 * dir;
                    if (!isOccupied(board, doubleForward)) {
                        moves.push({ from, to: doubleForward, piece: `${color}P` });
                    }
                }
            }
        }

    // diagonal capture
        if (file > 0)  {
            const left = from + (color === 'w' ? 7 : -9);
            if (left >= 0 && left < 64 && (isEnemyOccupied(board, left, color) || left == enPassant)) {
                moves.push({ from, to:left, piece:`${color}P` });
            }
        }

        if (file < 7)  {
            const right = from + (color === 'w' ? 9 : -7);
            if (right >= 0 && right < 64 && (isEnemyOccupied(board, right, color) || right == enPassant)) {
                moves.push({ from, to:right, piece:`${color}P` });
            }
        }
    }

    return moves;
}
