import { bb64, bb_Zero } from '../../utils/bitwise64';
export type PieceType = 'P' | 'N' |'B' |'R' |'Q' |'K';
export type Color = 'w' |'b';
export type Side = 'w' |'b';
export type Piece = `${Color}${PieceType}`;

export interface BoardState {
    bitboards: Record<Piece, bb64>;

    whitePieces: bb64;
    blackPieces: bb64;
    allPieces: bb64;

    sideToMove: Side;

    castlingRights: {
        wK: boolean;
        wQ: boolean;
        bK: boolean;
        bQ: boolean;
    };

    enPassantTarget: number | null;

    halfmoveClock: number;
    fullmoveNumber: number;
}

export function createEmptyBoard(): BoardState {
    const empty = bb_Zero();

    const pieceTypes: Piece[] = [
        'wP', 'wN','wB','wR','wQ', 'wK',
        'bP', 'bN','bB','bR','bQ', 'bK',
    ];

    const bitboards: Record<Piece, bb64> = Object.fromEntries(
        pieceTypes.map(p => [p, bb_Zero()])
    ) as Record<Piece, bb64>;

    return {
        bitboards, 

        whitePieces: empty,
        blackPieces: empty,
        allPieces: empty,

        sideToMove: 'w',

        castlingRights:  {
        wK: false,
        wQ: false,
        bK: false,
        bQ: false,
        },

        enPassantTarget: null,

        halfmoveClock: 0,
        fullmoveNumber: 1,
    };
}
