# Knowledge Base & RAG

AutoX includes a built-in knowledge base with Retrieval-Augmented Generation (RAG), all running locally.

## How RAG Works in AutoX

Pipeline: Document Upload → Chunk Split → Local Embedding → Vector Store (SQLite) → User Query → Semantic Search → Relevant Chunks → LLM Generation → Answer

## Embedding Model
AutoX uses `all-MiniLM-L6-v2` by default:
| Property | Value |
|----------|-------|
| **Model** | sentence-transformers/all-MiniLM-L6-v2 |
| **Dimensions** | 384 |
| **Max Tokens** | 256 |
| **Size on Disk** | ~90MB |
| **Language** | English |

## Supported Formats
| Format | Extension | Notes |
|--------|-----------|-------|
| Markdown | `.md` | Full support |
| Plain Text | `.txt` | Full support |
| PDF | `.pdf` | Text extraction |
| CSV | `.csv` | Tabular data |
| JSON | `.json` | Structured data |
| HTML | `.html` | Text extraction |

## Creating a Knowledge Base

### Via UI
1. Navigate to **Knowledge Base**
2. Click **New Collection**
3. Name your collection (e.g., "Project Docs")
4. Upload documents or link a directory
5. Wait for indexing to complete

### Via API
```http
POST /api/knowledge/collections
{ "name": "project-docs", "description": "Project documentation" }

POST /api/knowledge/collections/{id}/documents
Content-Type: multipart/form-data
```

## Using Knowledge Base with Agents
1. User sends a query
2. AutoX searches the knowledge base for relevant chunks
3. Relevant chunks are injected into the agent's context
4. Agent generates a response informed by the documents

## Performance
| Operation | Time |
|-----------|------|
| Embed 1 document (10 pages) | ~2-5 seconds |
| Embed 100 documents | ~2-5 minutes |
| Semantic search (10K docs) | <100ms |

## Storage
All embeddings stored locally in SQLite:
| Platform | Path |
|----------|------|
| Windows | `%APPDATA%\AutoX\data\embeddings.db` |
| macOS | `~/Library/Application Support/AutoX/data/embeddings.db` |
| Linux | `~/.config/AutoX/data/embeddings.db` |
