import * as fs from 'fs';

export interface ImageDimensions {
    w: number;
    h: number;
}

/**
 * Read PNG/JPEG dimensions from file headers without external image libraries.
 */
export async function readImageDimensions(imagePath: string): Promise<ImageDimensions> {
    try {
        const buf = await fs.promises.readFile(imagePath);

        // PNG: width/height are stored in the IHDR chunk at offsets 16 and 20.
        if (buf.length >= 24 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
            return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
        }

        // JPEG: scan segment markers until we hit a Start Of Frame block.
        if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
            let i = 2;
            while (i < buf.length - 8) {
                if (buf[i] !== 0xff) {
                    i++;
                    continue;
                }

                const marker = buf[i + 1];

                // Standalone markers without payload.
                if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd9)) {
                    i += 2;
                    continue;
                }

                if (i + 3 >= buf.length) {
                    break;
                }

                const segLen = buf.readUInt16BE(i + 2);
                if (segLen < 2 || i + 1 + segLen >= buf.length) {
                    break;
                }

                if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2 || marker === 0xc3 || marker === 0xc5 || marker === 0xc6 || marker === 0xc7 || marker === 0xc9 || marker === 0xca || marker === 0xcb || marker === 0xcd || marker === 0xce || marker === 0xcf) {
                    return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
                }

                i += 2 + segLen;
            }
        }
    } catch {
        // Fall through to the zero-size result.
    }

    return { w: 0, h: 0 };
}