"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QRifyApi = void 0;
class QRifyApi {
    constructor() {
        this.name = 'qrifyApi';
        this.displayName = 'QRify API';
        this.properties = [
            {
                displayName: 'API Key',
                name: 'apiKey',
                type: 'string',
                default: '',
            },
        ];
    }
}
exports.QRifyApi = QRifyApi;
//# sourceMappingURL=QRifyApi.credentials.js.map