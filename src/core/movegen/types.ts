import { Piece } from '../state/board';

export interface Move {
    from: number;
    to: number;
    piece: Piece;
    captured?: Piece;
}
