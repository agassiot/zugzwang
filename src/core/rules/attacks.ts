import { BoardState, Color, Piece } from '../state/board';
import { isBitSet } from '../../utils/bitboard';
import { DIRS, raycast, crossedEdge } from '../../utils/raycast';
import { knightAttackTable } from '../movegen/knights';
import { kingAttackTable } from '../movegen/kings';
import { bb_And, bb_IsZero } from '../../utils/bitwise64';

export function isAttacked(sq: number, byColor: Color, board: BoardState): boolean {
    return (
        attackedByPawn(sq, byColor, board) ||
        attackedByKnight(sq, byColor, board) ||
        attackedByKing(sq, byColor, board) ||
        attackedBySlider(sq, byColor, board) ||
    );
}


function attackedByKnight(sq: number, byColor: Color, board: BoardState): boolean {
    const attackers = board.bitboards[`${byColor}N` as Piece];
    const attackMask = knightAttackTable[sq];
    return isBitSet(attackMask, 0) || isBitSet(attackMask, 1) || !bb_IsZero(bb_And(attackMask, attackers));
}

function attackedByKing(sq: number, byColor: Color, board: BoardState): boolean {
    const attackers = board.bitboards[`${byColor}K` as Piece];
    const attackMask = kingAttackTable[sq];
    return !bb_IsZero(bb_And(attackMask, attackers));
}

function attackedByPawn(sq: number, byColor: Color, board: BoardState): boolean {
    const pawnBB = board.bitboards[`${byColor}P` as Piece];
    const rank = Math.floor(sq / 8);
    const file = sq % 8;

    const offsets = byColor === 'w' ? [-9, -7] : [+9, +7]
    const candidates = [];

    if (file > 0) condidates.push(sq + offsets[0]);
    if (file < 7) condidates.push(sq + offsets[1]);

    for (const target of candidates) {
        if (target >= 0 && target < 64 && isBitSet(pawnBB, target)) {
            return true;
        }
    }

    return false;
}
 
 
function attackedBySlider(sq: number, byColor: Color, board: BoardState): boolean {
    const enemyR = board.bitboards[`${byColor}R` as Piece];
    const enemyB = board.bitboards[`${byColor}B` as Piece];
    const enemyQ = board.bitboards[`${byColor}Q` as Piece];

    const directions = [DIRS.N, DIRS.E, DIRS.S, DIRS.W, 
                        DIRS.NE, DIRS.NW, DIRS.SE, DIRS.SW ];

    for (const dir of directions) {
        let i = sq;
        while (true) {
            const next = i + dir;
            if (next < 0 || next >= 64 || crossedEdge(i, next dir)) break;

            if (isBitSet(board.whitePieces, next) || isBitSet(board.blackPieces, next)) {
                const bb = (byColor === 'w') ? board.bitboards : board.bitboards;

                const isRookRay = Math.abs(dir) === 1 || Math.abs(dir) === 8;
                const isBishopRay = Math.abs(dir) === 7 || Math.abs(dir) === 9;

                if (
                    (isRookRay && isBitSet(enemyR, next)) ||
                    (isBishopRay && isBitSet(enemyB, next)) ||
                    isBitSet(enemyQ, next)
                ) return true;

                break; //blocked by wrong piece or friendly
            }

            i = next;
        }
    }

    return false;
}
 
