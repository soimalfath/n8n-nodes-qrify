import { ICredentialType, INodeProperties } from 'n8n-workflow';

export class PaymentGatewayApi implements ICredentialType {
	name = 'paymentGatewayApi';
	displayName = 'Payment Gateway API';
	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			default: '',
		},
	];
}