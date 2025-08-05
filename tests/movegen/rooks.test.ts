import { generateRookMoves } from '../../src/core/movegen/rooks';
import { createEmptyBoard, BoardState } from '../../src/core/state/board';
import { setBit } from '../../src/utils/bitboard';

function placeRook(board: BoardState, color: 'w' | 'b', square: number): void {
    board.bitboards[`${color}R`] = setBit(board.bitboards[`${color}R`],  square);
    if (color === 'w') board.whitePieces = setBit(board.whitePieces, square);
    else board.blackPieces = setBit(board.blackPieces, square);
    board.allPieces = setBit(board.allPieces, square);
}


describe('generateRookMoves', ()=> {
    test('white Rook on d4', ()=>{
        const board = createEmptyBoard();
        placeRook(board, 'w', 27);  //d4

        const moves = generateRookMoves(board, 'w');
        const targets = moves.map(m => m.to);

        expect(targets.sort()).toEqual([35, 43, 51, 59, 19, 11, 3, 24, 25, 26, 28, 29, 30, 31].sort());
        expect(moves.length).toBe(14);  
    });

    test('rook blocked by friendly pieces', ()=>{
        const board = createEmptyBoard();
        placeRook(board, 'w', 27);  //d4
        board.whitePieces = setBit(board.whitePieces, 35)
        board.allPieces = setBit(board.allPieces, 35)

        const moves = generateRookMoves(board, 'w');
        const targets = moves.map(m => m.to);

        expect(targets.sort()).toEqual([19, 11, 3, 24, 25, 26, 28, 29, 30, 31].sort());
        expect(moves.length).toBe(10);  
    });

    test('rook blocked by targets', ()=>{
        const board = createEmptyBoard();
        placeRook(board, 'w', 27);  //d4
        board.blackPieces = setBit(setBit(setBit(setBit(board.blackPieces, 26), 28), 19), 35);
        board.allPieces = setBit(setBit(setBit(setBit(board.allPieces, 26), 28), 19), 35);

        const moves = generateRookMoves(board, 'w');
        const targets = moves.map(m => m.to);

        expect(targets.sort()).toEqual([26, 28, 19, 35].sort());
        expect(moves.length).toBe(4);  
    });
});
