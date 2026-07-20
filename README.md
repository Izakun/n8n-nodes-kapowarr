<img src="nodes/Kapowarr/kapowarr.svg" width="90" align="right" alt="Kapowarr" />

# n8n-nodes-kapowarr

[![npm version](https://img.shields.io/npm/v/n8n-nodes-kapowarr.svg)](https://www.npmjs.com/package/n8n-nodes-kapowarr)
[![npm downloads](https://img.shields.io/npm/dm/n8n-nodes-kapowarr.svg)](https://www.npmjs.com/package/n8n-nodes-kapowarr)
[![License: MIT](https://img.shields.io/npm/l/n8n-nodes-kapowarr.svg)](./LICENSE)
[![n8n verified](https://img.shields.io/badge/n8n-verified%20community%20node-EA4B71)](https://docs.n8n.io/integrations/community-nodes/installation/verified-install/)

Community node for **n8n** to interact with **Kapowarr**. It lets you automate
Kapowarr directly from your n8n workflows using a secure stored credential.

> ✅ **Verified community node** — installable directly from the n8n node panel
> (self-hosted **and** n8n Cloud).

## Installation

This is a **verified** community node: in n8n click **+ (Add node)**, search for
**Kapowarr**, and add it — no manual install needed.

<details>
<summary>Manual install (older n8n, or as an unverified package)</summary>

Go to **Settings → Community Nodes → Install** and enter `n8n-nodes-kapowarr`.
</details>

## Operations

| Operation | Description |
|---|---|
| **Get About** | Get the system info |
| **Get Volume** | Get a volume |
| **Get Volumes** | Get many volumes |
| **Search** | Search for a comic volume |

## Authentication

This node uses the **Kapowarr API** credential. In n8n, go to **Credentials → New**, pick
**Kapowarr API**, and fill in:

- **Base URL** — the address of your instance, e.g. `http://kapowarr:5656` (no trailing slash).
- **API Key** — your service API key.

No extra authentication headers are required.

**Where to find it:** See the service documentation: https://casvt.github.io/Kapowarr/

The credential's **Test** button verifies the connection before you save.

## Usage

1. Add the **Kapowarr** node to a workflow (after a trigger such as *When clicking 'Test workflow'* or a Schedule Trigger).
2. Select your **Kapowarr API** credential.
3. Pick an **Operation** and run the workflow — the response is returned as JSON for the next node.

## Compatibility

Requires n8n **1.0** or newer. Built and linted with the official `@n8n/node-cli`, and
published to npm with a build-provenance attestation.

## Resources

- [Kapowarr](https://casvt.github.io/Kapowarr/)
- [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)

## License

[MIT](./LICENSE)
