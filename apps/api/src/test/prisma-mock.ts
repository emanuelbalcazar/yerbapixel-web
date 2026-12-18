import { vi } from 'vitest';

/** Prisma parcial para unit tests: solo los delegates que usan las entidades. */
export function createPrismaMock() {
    return {
        game: {
            create: vi.fn(),
            count: vi.fn(),
            findMany: vi.fn(),
            findFirst: vi.fn(),
            findUnique: vi.fn(),
            update: vi.fn(),
            delete: vi.fn(),
        },
        post: {
            create: vi.fn(),
            count: vi.fn(),
            findMany: vi.fn(),
            findFirst: vi.fn(),
            findUnique: vi.fn(),
            update: vi.fn(),
            delete: vi.fn(),
        },
        siteSetting: {
            create: vi.fn(),
            findMany: vi.fn(),
            findUnique: vi.fn(),
            upsert: vi.fn(),
            update: vi.fn(),
            delete: vi.fn(),
        },
        experienceItem: {
            create: vi.fn(),
            findMany: vi.fn(),
            findUnique: vi.fn(),
            upsert: vi.fn(),
            update: vi.fn(),
            delete: vi.fn(),
            deleteMany: vi.fn(),
        },
        profile: {
            create: vi.fn(),
            count: vi.fn(),
            findMany: vi.fn(),
            findUnique: vi.fn(),
            update: vi.fn(),
            delete: vi.fn(),
        },
        gameView: {
            count: vi.fn(),
            groupBy: vi.fn(),
        },
        $queryRaw: vi.fn(),
    };
}

export type PrismaMock = ReturnType<typeof createPrismaMock>;
