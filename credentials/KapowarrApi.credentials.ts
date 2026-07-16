import {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class KapowarrApi implements ICredentialType {
	name = 'kapowarrApi';

	displayName = 'Kapowarr API';

	icon = 'file:kapowarrApi.svg' as const;

	documentationUrl = 'https://casvt.github.io/Kapowarr/';

	properties: INodeProperties[] = [
		{
			displayName: 'Base URL',
			name: 'baseUrl',
			type: 'string',
			default: 'http://kapowarr:5656',
			required: true,
			description: 'Base URL of the Kapowarr instance (e.g. http://kapowarr:5656). No trailing slash.',
		},
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description: 'Kapowarr API key (Settings → General → API key)',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			qs: {
				api_key: '={{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: '={{$credentials.baseUrl}}',
			url: '/api/system/about',
		},
	};
}
