import { generateKingMoves } from '../../src/core/movegen/kings';
import { createEmptyBoard, BoardState } from '../../src/core/state/board';
import { setBit } from '../../src/utils/bitboard';

function placeKing(board: BoardState, color: 'w' | 'b', square: number): void {
    board.bitboards[`${color}K`] = setBit(board.bitboards[`${color}K`],  square);
    if (color === 'w') board.whitePieces = setBit(board.whitePieces, square);
    else board.blackPieces = setBit(board.blackPieces, square);
    board.allPieces = setBit(board.allPieces, square);
}


describe('generateKingMoves', ()=> {
    test('white king, center of the board (d4)', ()=>{
        const board = createEmptyBoard();
        placeKing(board, 'w', 27);  //d4

        const moves = generateKingMoves(board, 'w');
        const targets = moves.map(m => m.to);

        expect(targets.sort()).toEqual([18, 19, 20, 26, 28, 34, 35, 36].sort());
        expect(moves.length).toBe(8);  
    });

    test('black king in the corner (a8)', ()=>{
        const board = createEmptyBoard();
        placeKing(board, 'b', 56);  //a8

        const moves = generateKingMoves(board, 'b');
        const targets = moves.map(m => m.to);

        expect(targets.sort()).toEqual([48, 49, 57].sort());
        expect(moves.length).toBe(3);  
    });

    test('king cannot move to blocked squares', ()=>{
        const board = createEmptyBoard();
        placeKing(board, 'w', 27);  //d4
        board.whitePieces = setBit(board.whitePieces, 28);
        board.allPieces = setBit(board.allPieces, 28);

        const moves = generateKingMoves(board, 'w');
        const targets = moves.map(m => m.to);

        expect(targets).not.toContain(28);  
        expect(moves.length).toBe(7);  
    });
});
