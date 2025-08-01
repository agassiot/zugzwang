import { generateKnightMoves } from '../../src/core/movegen/knights';
import { createEmptyBoard, BoardState } from '../../src/core/state/board';
import { setBit } from '../../src/utils/bitboard';

function placeKnight(board: BoardState, color: 'w' | 'b', square: number): void {
    board.bitboards[`${color}N`] = setBit(board.bitboards[`${color}N`],  square);
    if (color === 'w') board.whitePieces = setBit(board.whitePieces, square);
    else board.blackPieces = setBit(board.blackPieces, square);
    board.allPieces = setBit(board.allPieces, square);
}


describe('generateKnightMoves', ()=> {
    test('white knight, center of the board (d4)', ()=>{
        const board = createEmptyBoard();
        placeKnight(board, 'w', 27);  //d4

        const moves = generateKnightMoves(board, 'w');
        const targets = moves.map(m => m.to);

        expect(targets.sort()).toEqual([10, 12, 17, 21, 33, 37, 42, 44].sort());
        expect(moves.length).toBe(8);  
    });

    test('black knight on the edge (a8)', ()=>{
        const board = createEmptyBoard();
        placeKnight(board, 'b', 56);  //a8

        const moves = generateKnightMoves(board, 'b');
        const targets = moves.map(m => m.to);

        expect(targets.sort()).toEqual([41,50].sort());
        expect(moves.length).toBe(2);  
    });

    test('knight cannot move to blocked squares', ()=>{
        const board = createEmptyBoard();
        placeKnight(board, 'w', 27);  //d4
        board.whitePieces = setBit(board.whitePieces, 33);
        board.allPieces = setBit(board.allPieces, 33);

        const moves = generateKnightMoves(board, 'w');
        const targets = moves.map(m => m.to);

        expect(targets).not.toContain(33);  
        expect(moves.length).toBe(7);  
    });
});
