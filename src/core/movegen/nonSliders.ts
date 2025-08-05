import { Piece } from '../state/board'
import { Move } from './types';
import { generateKnightMoves } from './knights';
import { generateKingMoves } from './kings';
import { generatePawnMoves } from './pawns';
import { BoardState, Color, Piece } from '../state/board';

export function generateAllNonSlidingMoves(board: BoardState, color: Color): Move[] {
    const knights = generateKnightMoves(board, color);    
    const kings = generateKingMoves(board, color);    
    const pawns = generatePawnMoves(board, color);    
    return knights.concat(kings, pawns);
}
