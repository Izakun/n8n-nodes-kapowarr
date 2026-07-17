import {
	IDataObject,
	IExecuteFunctions,
	IHttpRequestMethods,
	IHttpRequestOptions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
	JsonObject,
	NodeApiError,
	NodeConnectionTypes,
	NodeOperationError,
} from 'n8n-workflow';

export class Kapowarr implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Kapowarr',
		name: 'kapowarr',
		icon: { light: 'file:kapowarr.svg', dark: 'file:kapowarr.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"]}}',
		description: 'Manage your Kapowarr comics library through its API',
		defaults: { name: 'Kapowarr' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'kapowarrApi', required: true }],
		properties: [
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'Get About', value: 'getAbout', action: 'Get the system info' },
					{ name: 'Get Volume', value: 'getVolume', action: 'Get a volume' },
					{ name: 'Get Volumes', value: 'getVolumes', action: 'Get many volumes' },
					{ name: 'Search', value: 'search', action: 'Search for a comic volume' },
				],
				default: 'getVolumes',
			},
			{
				displayName: 'Volume ID',
				name: 'volumeId',
				type: 'number',
				default: 0,
				required: true,
				displayOptions: { show: { operation: ['getVolume'] } },
			},
			{
				displayName: 'Query',
				name: 'query',
				type: 'string',
				default: '',
				required: true,
				displayOptions: { show: { operation: ['search'] } },
			},
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];

		for (let i = 0; i < items.length; i++) {
			try {
				const credentials = await this.getCredentials('kapowarrApi', i);
				const baseURL = (credentials.baseUrl as string).replace(/\/+$/, '');
				const operation = this.getNodeParameter('operation', i) as string;
				const param = <T>(name: string, fallback?: T) =>
					this.getNodeParameter(name, i, fallback as T) as T;

				const request = (url: string, qs?: IDataObject) =>
					this.helpers.httpRequestWithAuthentication.call(this, 'kapowarrApi', {
						method: 'GET' as IHttpRequestMethods,
						baseURL,
						url,
						qs,
						json: true,
					} as IHttpRequestOptions);

				const handlers: Record<string, () => Promise<unknown>> = {
					getAbout: () => request('/api/system/about'),
					getVolumes: () => request('/api/volumes'),
					getVolume: () => request(`/api/volumes/${param<number>('volumeId')}`),
					search: () => request('/api/volumes/search', { query: param<string>('query') }),
				};

				const handler = handlers[operation];
				if (!handler) {
					throw new NodeOperationError(this.getNode(), `Unsupported operation: ${operation}`, {
						itemIndex: i,
					});
				}

				const response = await handler();
				if (Array.isArray(response)) {
					for (const element of response) {
						returnData.push({ json: element as IDataObject, pairedItem: { item: i } });
					}
				} else {
					returnData.push({ json: response as IDataObject, pairedItem: { item: i } });
				}
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({ json: { error: (error as Error).message }, pairedItem: { item: i } });
					continue;
				}
				throw new NodeApiError(this.getNode(), error as JsonObject, { itemIndex: i });
			}
		}

		return [returnData];
	}
}
