/** Página de resultados para listados. */
export type Paginated<T> = {
    items: T[];
    page: number;
    limit: number;
    total: number;
    totalPages: number;
};

export function toPaginated<T>(
    items: T[],
    total: number,
    page: number,
    limit: number,
): Paginated<T> {
    return {
        items,
        page,
        limit,
        total,
        totalPages: total === 0 ? 0 : Math.ceil(total / limit),
    };
}
