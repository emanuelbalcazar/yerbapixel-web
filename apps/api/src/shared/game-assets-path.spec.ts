import { describe, expect, it } from 'vitest';
import {
    gameAssetPathFromPublicUrl,
    gameAssetPathsFromUrls,
} from './game-assets-path.js';

describe('gameAssetPathFromPublicUrl', () => {
    it('extrae path de URL pública de Supabase', () => {
        const url =
            'https://abc.supabase.co/storage/v1/object/public/game-assets/posts/1-x.webp';
        expect(gameAssetPathFromPublicUrl(url)).toBe('posts/1-x.webp');
    });

    it('ignora URLs externas u otros buckets', () => {
        expect(gameAssetPathFromPublicUrl('https://cdn.example/img.png')).toBeNull();
        expect(
            gameAssetPathFromPublicUrl(
                'https://abc.supabase.co/storage/v1/object/public/avatars/u/a.png',
            ),
        ).toBeNull();
    });
});

describe('gameAssetPathsFromUrls', () => {
    it('deduplica y filtra', () => {
        const a =
            'https://abc.supabase.co/storage/v1/object/public/game-assets/posts/a.webp';
        expect(
            gameAssetPathsFromUrls([a, a, null, 'https://other.example/x.png']),
        ).toEqual(['posts/a.webp']);
    });
});
