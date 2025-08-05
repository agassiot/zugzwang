import { generateQueenMoves } from '../../src/core/movegen/queens';
import { createEmptyBoard, BoardState } from '../../src/core/state/board';
import { setBit } from '../../src/utils/bitboard';

function placeQueen(board: BoardState, color: 'w' | 'b', square: number): void {
    board.bitboards[`${color}Q`] = setBit(board.bitboards[`${color}Q`],  square);
    if (color === 'w') board.whitePieces = setBit(board.whitePieces, square);
    else board.blackPieces = setBit(board.blackPieces, square);
    board.allPieces = setBit(board.allPieces, square);
}


describe('generateQueenMoves', ()=> {
    test('white Queen on d4', ()=>{
        const board = createEmptyBoard();
        placeQueen(board, 'w', 27);  //d4

        const moves = generateQueenMoves(board, 'w');
        const targets = moves.map(m => m.to);

        expect(targets.sort()).toEqual([35, 43, 51, 59, 19, 11, 3, 24, 25, 26, 28, 29, 30, 31, 0, 9, 18, 36, 45, 54, 63, 34, 41, 48, 20, 13, 6].sort());
        expect(moves.length).toBe(27);  
    });

    test('queen blocked by friendly pieces', ()=>{
        const board = createEmptyBoard();
        placeQueen(board, 'w', 27);  //d4
        board.whitePieces = setBit(board.whitePieces, 35)
        board.allPieces = setBit(board.allPieces, 35)

        const moves = generateQueenMoves(board, 'w');
        const targets = moves.map(m => m.to);

        expect(targets.sort()).toEqual([19, 11, 3, 24, 25, 26, 28, 29, 30, 31, 0, 9, 18, 36, 45, 54, 63, 34, 41, 48, 20, 13, 6].sort());
        expect(moves.length).toBe(23);  
    });

    test('queen blocked by targets', ()=>{
        const board = createEmptyBoard();
        placeQueen(board, 'w', 27);  //d4
        board.blackPieces = setBit(setBit(setBit(setBit(board.blackPieces, 26), 28), 19), 35);
        board.allPieces = setBit(setBit(setBit(setBit(board.allPieces, 26), 28), 19), 35);

        const moves = generateQueenMoves(board, 'w');
        const targets = moves.map(m => m.to);

        expect(targets.sort()).toEqual([26, 28, 19, 35, 0, 9, 18, 36, 45, 54, 63, 34, 41, 48, 20, 13, 6].sort());
        expect(moves.length).toBe(17);  
    });
});
