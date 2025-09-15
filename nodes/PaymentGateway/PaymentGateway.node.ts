import {
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
	NodeOperationError,
	NodeConnectionType,
	IHttpRequestMethods,
} from 'n8n-workflow';

export class PaymentGateway implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Payment Gateway',
		name: 'paymentGateway',
		group: ['transform'],
		version: 1,
		description: 'Consume Payment Gateway API',
		defaults: {
			name: 'Payment Gateway',
		},
		inputs: [NodeConnectionType.Main],
		outputs: [NodeConnectionType.Main],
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

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];

		for (let i = 0; i < items.length; i++) {
			const operation = this.getNodeParameter('operation', i) as string;
			const credentials = await this.getCredentials('paymentGatewayApi');

			if (operation === 'generateQr') {
				const amount = this.getNodeParameter('amount', i) as number;
				const qrisId = this.getNodeParameter('qrisId', i) as string;
				const outputType = this.getNodeParameter('outputType', i) as string;
				const options = {
					method: 'POST' as IHttpRequestMethods,
					uri: `https://api.qiblat.my.id/api/v1/open-api/generate-qris`,
					headers: {
						'X-API-KEY': credentials.apiKey as string,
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
			} else if (operation === 'checkPaymentStatus') {
				const paymentId = this.getNodeParameter('paymentId', i) as string;
				const options = {
					method: 'GET' as IHttpRequestMethods,
					uri: `https://api.qiblat.my.id/api/v1/open-api/payment-status/${paymentId}`,
					headers: {
						'X-API-KEY': credentials.apiKey as string,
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