# n8n-nodes-kapowarr

[![npm version](https://img.shields.io/npm/v/n8n-nodes-kapowarr.svg)](https://www.npmjs.com/package/n8n-nodes-kapowarr)

n8n community node for Kapowarr (comics library manager) via its API

Install via **Settings -> Community Nodes -> Install** -> `n8n-nodes-kapowarr`.

## Usage example

List comic volumes:

1. Add the node after a trigger (e.g. *When clicking 'Test workflow'*).
2. Select your credential.
3. **Get Volumes**.
4. Execute the node — example output:

```json
{ "id": 1, "title": "Saga", "volume_number": 1, "issue_count": 66, "monitored": true }
```

## Disclaimer
Not affiliated with or endorsed by the respective project.
