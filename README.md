# Corsair GitHub Agent

An AI-powered GitHub assistant built with **Corsair**, **OpenAI Agents SDK**, and **OpenRouter**. The agent can interact with GitHub repositories using natural language by leveraging the Corsair GitHub plugin.

## Features

* Connects GitHub APIs through Corsair.
* Uses the OpenAI Agents SDK for tool calling and orchestration.
* Supports OpenRouter models such as DeepSeek.
* Discovers available APIs automatically with `list_operations`.
* Inspects endpoint schemas with `get_schema`.
* Executes GitHub operations dynamically through `run_script`.
* Retrieves repositories, issues, pull requests, and other GitHub data using plain English.

## Tech Stack

* Node.js
* Corsair
* OpenAI Agents SDK
* OpenRouter
* DeepSeek
* Better SQLite3
* GitHub Plugin

## Example Queries

* List my GitHub repositories sorted by open issues.
* Show repositories with the most stars.
* Display open pull requests waiting for review.
* Find inactive repositories.
* Summarize recent commits.
* Show all open issues assigned to me.

## Project Structure

```text
.
├── agent.js
├── src/
│   └── server/
│       └── corsair.js
├── corsair.db
├── migration.sql
├── package.json
└── .env
```

## Setup

```bash
pnpm install
pnpm migrate
node agent.js
```

## Example

Input:

```text
Use Corsair. List my GitHub repos with the most open issues.
```

Output:

```text
1. hiremyroomcom - 1 open issue
2. abd-demo - 0 open issues
3. ...
```

## Purpose

This project demonstrates how to build an extensible AI agent capable of interacting with external services through Corsair plugins, enabling natural-language access to GitHub operations without manually writing API calls.
