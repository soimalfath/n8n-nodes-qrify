import { ICredentialType, INodeProperties } from 'n8n-workflow';

export class QRifyApi implements ICredentialType {
	name = 'qrifyApi';
	displayName = 'QRify API';
	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			default: '',
		},
	];
}