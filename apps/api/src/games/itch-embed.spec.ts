import { describe, expect, it } from 'vitest';
import { itchEmbedUrl, itchGamePageUrl, parseItchUploadId } from './itch-embed.js';

describe('itch-embed', () => {
    it('arma la página pública con usuario y slug', () => {
        expect(itchGamePageUrl('emanuelbalcazar', 'el-ultimo-juramento')).toBe(
            'https://emanuelbalcazar.itch.io/el-ultimo-juramento',
        );
    });

    it('lee el upload del iframe html.itch.zone', () => {
        const html =
            'src="https://html-classic.itch.zone/html/21693809-2799620/index.html?v=1"';
        expect(parseItchUploadId(html)).toBe('21693809');
    });

    it('devuelve null si la página no trae el iframe del juego', () => {
        expect(parseItchUploadId('<html><body>sin juego</body></html>')).toBeNull();
    });

    it('conserva el color del embed actual', () => {
        expect(itchEmbedUrl('21693809', 'https://itch.io/embed-upload/1?color=112233')).toBe(
            'https://itch.io/embed-upload/21693809?color=112233',
        );
    });
});
