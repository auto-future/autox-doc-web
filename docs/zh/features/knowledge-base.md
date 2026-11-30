---
title: 知识库与 RAG
description: AutoX 内置知识库与检索增强生成（RAG），全部在本地运行，保护数据隐私。
---

# 📚 知识库与 RAG

AutoX 包含内置的知识库和检索增强生成（RAG）功能，全部在本地运行。

## AutoX 中 RAG 的工作流程

流程：文档上传 → 分块切割 → 本地嵌入 → 向量存储（SQLite）→ 用户查询 → 语义搜索 → 相关片段 → LLM 生成 → 回答

## 嵌入模型
AutoX 默认使用 `all-MiniLM-L6-v2`：
| 属性 | 值 |
|------|-----|
| **模型** | sentence-transformers/all-MiniLM-L6-v2 |
| **维度** | 384 |
| **最大 Token** | 256 |
| **磁盘大小** | ~90MB |
| **语言** | 英语（支持多语言） |

## 支持格式
| 格式 | 扩展名 | 说明 |
|------|--------|------|
| Markdown | `.md` | 完全支持 |
| 纯文本 | `.txt` | 完全支持 |
| PDF | `.pdf` | 文本提取 |
| CSV | `.csv` | 表格数据 |
| JSON | `.json` | 结构化数据 |
| HTML | `.html` | 文本提取 |

## 创建知识库

### 通过界面
1. 导航到**知识库**
2. 点击**新建集合**
3. 命名你的集合（例如"项目文档"）
4. 上传文档或关联目录
5. 等待索引完成

### 通过 API
```http
POST /api/knowledge/collections
{ "name": "project-docs", "description": "项目文档" }

POST /api/knowledge/collections/{id}/documents
Content-Type: multipart/form-data
```

## 与 Agent 配合使用
1. 用户发送查询
2. AutoX 在知识库中搜索相关片段
3. 相关片段被注入到 Agent 的上下文中
4. Agent 根据文档信息生成回答

## 性能
| 操作 | 耗时 |
|------|------|
| 嵌入 1 个文档（10页） | ~2-5 秒 |
| 嵌入 100 个文档 | ~2-5 分钟 |
| 语义搜索（1万文档） | <100ms |

## 存储
所有嵌入向量存储在本地 SQLite：
| 平台 | 路径 |
|------|------|
| Windows | `%APPDATA%\AutoX\data\embeddings.db` |
| macOS | `~/Library/Application Support/AutoX/data/embeddings.db` |
| Linux | `~/.config/AutoX/data/embeddings.db` |
