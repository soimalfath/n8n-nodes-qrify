"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentGateway = void 0;
class PaymentGateway {
    constructor() {
        this.description = {
            displayName: 'Payment Gateway',
            name: 'paymentGateway',
            group: ['transform'],
            version: 1,
            description: 'Consume Payment Gateway API',
            defaults: {
                name: 'Payment Gateway',
            },
            inputs: ["main" /* NodeConnectionType.Main */],
            outputs: ["main" /* NodeConnectionType.Main */],
            credentials: [
                {
                    name: 'paymentGatewayApi',
                    required: true,
                },
            ],
            properties: [
                {
                    displayName: 'Operation',
                    name: 'operation',
                    type: 'options',
                    noDataExpression: true,
                    options: [
                        {
                            name: 'Generate QR',
                            value: 'generateQr',
                            action: 'Generate a QR code',
                        },
                        {
                            name: 'Check Payment Status',
                            value: 'checkPaymentStatus',
                            action: 'Check a payment status',
                        },
                    ],
                    default: 'generateQr',
                },
                {
                    displayName: 'Amount',
                    name: 'amount',
                    type: 'number',
                    default: 0,
                    required: true,
                    displayOptions: {
                        show: {
                            operation: ['generateQr'],
                        },
                    },
                },
                {
                    displayName: 'QRIS ID',
                    name: 'qrisId',
                    type: 'string',
                    default: '',
                    required: true,
                    displayOptions: {
                        show: {
                            operation: ['generateQr'],
                        },
                    },
                },
                {
                    displayName: 'Output Type',
                    name: 'outputType',
                    type: 'options',
                    options: [
                        {
                            name: 'String',
                            value: 'string',
                        },
                        {
                            name: 'Base64',
                            value: 'base64',
                        },
                        {
                            name: 'Image',
                            value: 'image',
                        },
                    ],
                    default: 'string',
                    required: true,
                    displayOptions: {
                        show: {
                            operation: ['generateQr'],
                        },
                    },
                },
                {
                    displayName: 'Payment ID',
                    name: 'paymentId',
                    type: 'string',
                    default: '',
                    required: true,
                    displayOptions: {
                        show: {
                            operation: ['checkPaymentStatus'],
                        },
                    },
                },
            ],
        };
    }
    async execute() {
        const items = this.getInputData();
        const returnData = [];
        for (let i = 0; i < items.length; i++) {
            const operation = this.getNodeParameter('operation', i);
            const credentials = await this.getCredentials('paymentGatewayApi');
            if (operation === 'generateQr') {
                const amount = this.getNodeParameter('amount', i);
                const qrisId = this.getNodeParameter('qrisId', i);
                const outputType = this.getNodeParameter('outputType', i);
                const options = {
                    method: 'POST',
                    uri: `https://api.qiblat.my.id/api/v1/open-api/generate-qris`,
                    headers: {
                        'X-API-KEY': credentials.apiKey,
                    },
                    body: {
                        amount: amount,
                        qris_id: qrisId,
                        output_type: outputType,
                    },
                    json: true,
                };
                const response = await this.helpers.request(options);
                returnData.push({ json: response });
            }
            else if (operation === 'checkPaymentStatus') {
                const paymentId = this.getNodeParameter('paymentId', i);
                const options = {
                    method: 'GET',
                    uri: `https://api.qiblat.my.id/api/v1/open-api/payment-status/${paymentId}`,
                    headers: {
                        'X-API-KEY': credentials.apiKey,
                    },
                    json: true,
                };
                const response = await this.helpers.request(options);
                returnData.push({ json: response });
            }
        }
        return [returnData];
    }
}
exports.PaymentGateway = PaymentGateway;
//# sourceMappingURL=PaymentGateway.node.js.map