"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentGatewayApi = void 0;
class PaymentGatewayApi {
    constructor() {
        this.name = 'paymentGatewayApi';
        this.displayName = 'Payment Gateway API';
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
exports.PaymentGatewayApi = PaymentGatewayApi;
//# sourceMappingURL=PaymentGatewayApi.credentials.js.map