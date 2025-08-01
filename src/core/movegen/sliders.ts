import { Piece } from '../state/board'
import { Move } from './types';
import { generateRookMoves } from './rooks';
import { generateBishopMoves } from './bishops';
import { generateQueenMoves } from './queens';
import { BoardState, Color, Piece } from '../state/board';

export function generateAllSlidingMoves(board: BoardState, color: Color): Move[] {
    const rooks = generateRookMoves(board, color);    
    const bishops = generateBishopMoves(board, color);    
    const queens = generateQueenMoves(board, color);    
    return rooks.concat(bishops, queens);
}
