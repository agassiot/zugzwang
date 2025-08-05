import { generateAllNonSlidingMoves } from '../../src/core/movegen/nonSliders';
import { createEmptyBoard } from '../../src/core/state/board';
import { setBit } from '../../src/utils/bitboard';

function placePiece (board, piece: string, square: number) {
    board.bitboards[piece] = setBit(board.bitboards[piece], square);
    if (piece[0] === 'w') board.whitePieces = setBit(board.whitePieces, square);
    else board.blackPieces = setBit(board.blackPieces, square);
    board.allPieces = setBit(board.allPieces, square);
}


describe('generateAllNonSlidingMoves', ()=> {
    test('aggregates rook, bishop, and queen moves (white pieces)', ()=>{
        const board = createEmptyBoard();
        placePiece(board, 'wN', 10);  // c2
        placePiece(board, 'wK', 4); // e1  
        placePiece(board, 'wP', 8); // a2

        const moves = generateAllNonSlidingMoves(board, 'w');
        const sources = moves.map(m => m.from);

        expect(sources).toContain(10);
        expect(sources).toContain(4);
        expect(sources).toContain(8);
    });
});
