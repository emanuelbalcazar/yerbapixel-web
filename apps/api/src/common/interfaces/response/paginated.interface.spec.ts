import { describe, expect, it } from 'vitest';
import { toPaginated } from './paginated.interface.js';

describe('toPaginated', () => {
    it('arma la página con totalPages', () => {
        expect(toPaginated(['a', 'b'], 20, 2, 10)).toEqual({
            items: ['a', 'b'],
            page: 2,
            limit: 10,
            total: 20,
            totalPages: 2,
        });
    });

    it('totalPages es 0 si no hay filas', () => {
        expect(toPaginated([], 0, 1, 9)).toEqual({
            items: [],
            page: 1,
            limit: 9,
            total: 0,
            totalPages: 0,
        });
    });
});
