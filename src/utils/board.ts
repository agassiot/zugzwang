import { isBitSet } from './bitboard';
import { BoardState, Color } from '../core/state/board';

export function isOccupied(board: BoardState, sq: number): boolean  {
    return isBitSet(board.allPieces, sq);
}

export function isEnemyOccupied(board: BoardState, sq: number, color: Color): boolean {
    const enemy = color === 'w' ? board.blackPieces : board.whitePieces;
    return isBitSet(enemy, sq);
}
