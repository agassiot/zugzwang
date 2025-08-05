import { generateAllSlidingMoves } from '../../src/core/movegen/sliders';
import { createEmptyBoard } from '../../src/core/state/board';
import { setBit } from '../../src/utils/bitboard';

function placePiece (board, piece: string, square: number) {
    board.bitboards[piece] = setBit(board.bitboards[piece], square);
    if (piece[0] === 'w') board.whitePieces = setBit(board.whitePieces, square);
    else board.blackPieces = setBit(board.blackPieces, square);
    board.allPieces = setBit(board.allPieces, square);
}


describe('generateAllSlidingMoves', ()=> {
    test('aggregates rook, bishop, and queen moves (white pieces)', ()=>{
        const board = createEmptyBoard();
        placePiece(board, 'wR', 0);  //a1
        placePiece(board, 'wB', 27); //d4  
        placePiece(board, 'wQ', 63); //h8

        const moves = generateAllSlidingMoves(board, 'w');
        const sources = moves.map(m => m.from);

        expect(sources).toContain(0);
        expect(sources).toContain(27);
        expect(sources).toContain(63);
    });
});
