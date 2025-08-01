import { generatePawnMoves } from '../../src/core/movegen/pawns';
import { createEmptyBoard, BoardState } from '../../src/core/state/board';
import { setBit } from '../../src/utils/bitboard';
import { bb64 } from '../../src/utils/bitwise64';

function placePawn(board: BoardState, color: 'w' | 'b', square: number): void {
    board.bitboards[`${color}P`] = setBit(board.bitboards[`${color}P`],  square);
    if (color === 'w') board.whitePieces = setBit(board.whitePieces, square);
    else board.blackPieces = setBit(board.blackPieces, square);
    board.allPieces = setBit(board.allPieces, square);
}

describe('generatePawnMoves', ()=> {
    test('white pawn single and double push from starting rank', ()=>{
        const board = createEmptyBoard();
        placePawn(board, 'w', 8);  //a2

        const moves = generatePawnMoves(board, 'w');
        const targets = moves.map(m => m.to);

        expect(targets).toContain(16);  //a3
        expect(targets).toContain(24);  //a4
        expect(moves.length).toBe(2);  

    });

    test('white pawn blocked', ()=>{
        const board = createEmptyBoard();
        placePawn(board, 'w', 8);  //a2
        placePawn(board, 'b', 16);  //a3

        const moves = generatePawnMoves(board, 'w');
        expect(moves.length).toBe(0);
    });

    test('white pawn diagonal capture', ()=>{
        const board = createEmptyBoard();
        placePawn(board, 'w', 27);  //d4
        placePawn(board, 'b', 36);  //e5
        placePawn(board, 'b', 34);  //c5
        placePawn(board, 'b', 35);  //d5

        const moves = generatePawnMoves(board, 'w');
        const targets = moves.map(m => m.to);

        expect(targets).toContain(36);  //e5
        expect(targets).toContain(34);  //c5
        expect(moves.length).toBe(2);  
    });
});
