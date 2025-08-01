import { generateBishopMoves } from '../../src/core/movegen/bishops';
import { createEmptyBoard, BoardState } from '../../src/core/state/board';
import { setBit } from '../../src/utils/bitboard';

function placeBishop(board: BoardState, color: 'w' | 'b', square: number): void {
    board.bitboards[`${color}B`] = setBit(board.bitboards[`${color}B`],  square);
    if (color === 'w') board.whitePieces = setBit(board.whitePieces, square);
    else board.blackPieces = setBit(board.blackPieces, square);
    board.allPieces = setBit(board.allPieces, square);
}


describe('generateBishopMoves', ()=> {
    test('white Bishop on d4', ()=>{
        const board = createEmptyBoard();
        placeBishop(board, 'w', 27);  //d4

        const moves = generateBishopMoves(board, 'w');
        const targets = moves.map(m => m.to);

        expect(targets.sort()).toEqual([0, 9, 18, 36, 45, 54, 63, 34, 41, 48, 20, 13, 6].sort());
        expect(moves.length).toBe(13);  
    });

    test('bishop blocked by friendly pieces', ()=>{
        const board = createEmptyBoard();
        placeBishop(board, 'w', 27);  //d4
        board.whitePieces = setBit(board.whitePieces, 36)
        board.allPieces = setBit(board.allPieces, 36)

        const moves = generateBishopMoves(board, 'w');
        const targets = moves.map(m => m.to);

        expect(targets.sort()).toEqual([0, 9, 18, 34, 41, 48, 20, 13, 6].sort());
        expect(moves.length).toBe(9);  
    });

    test('bishop blocked by targets', ()=>{
        const board = createEmptyBoard();
        placeBishop(board, 'w', 27);  //d4
        board.blackPieces = setBit(setBit(setBit(setBit(board.blackPieces, 36), 34), 20), 18);
        board.allPieces = setBit(setBit(setBit(setBit(board.allPieces, 36), 34), 20), 18);

        const moves = generateBishopMoves(board, 'w');
        const targets = moves.map(m => m.to);

        expect(targets.sort()).toEqual([18, 20, 34, 36].sort());
        expect(moves.length).toBe(4);  
    });
});
