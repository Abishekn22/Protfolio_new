export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
    ogImage: string;
    schemaType: "BlogPosting" | "TechArticle";
  };
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "langgraph-multi-agent-orchestration",
    title: "Building Production-Grade Multi-Agent Workflows with LangGraph",
    excerpt: "Learn how to design, coordinate, and orchestrate complex multi-agent systems with state-graphs, conditional routing, and human-in-the-loop verification.",
    date: "June 18, 2026",
    readTime: "8 min read",
    category: "Agentic AI",
    author: {
      name: "Abishek Nookathoti",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150",
      role: "AI Full Stack Engineer"
    },
    seo: {
      title: "Orchestrating Multi-Agent Systems in Production with LangGraph",
      description: "A comprehensive developer guide to building autonomous multi-agent systems using LangGraph, featuring conditional edges, state preservation, and human feedback loops.",
      keywords: ["LangGraph", "Multi-Agent Systems", "AI Agents", "LangChain", "Autonomous Agents", "Python", "State Graph"],
      ogImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80",
      schemaType: "TechArticle"
    },
    content: `
Multi-agent systems represent a paradigm shift in how we build LLM-powered applications. Instead of relying on a single, monolithic agent to handle multiple tools and tasks, we break the system down into **discrete, specialized agents**. Each agent acts as a specialist with its own prompt, system instructions, and toolsets. 

In this guide, we will look at how to orchestrate these agents using **LangGraph**, a framework designed to build stateful, multi-actor applications with LLMs.

## Why LangGraph?

Traditional agent frameworks (like LangChain AgentExecutor or AutoGPT) utilize a simple loop: decide action $\\rightarrow$ execute tool $\\rightarrow$ observe result $\\rightarrow$ repeat. However, this lack of control makes them prone to loops, hallucination, and unpredictable behavior in production.

LangGraph solves this by allowing developers to define workflows as **graphs**:
*   **State:** The shared context/memory that agents can read and write to.
*   **Nodes:** The operations or agents themselves.
*   **Edges:** Define the routing logic (e.g. normal edges or conditional edges).

---

## Defining the State Graph

A state graph begins with a schema of the shared data. Here is how we define a multi-agent system state in Python:

\`\`\`python
from typing import TypedDict, Annotated, Sequence
from langchain_core.messages import BaseMessage
from langgraph.graph.message import add_messages

class AgentState(TypedDict):
    # add_messages accumulates new messages into a list
    messages: Annotated[Sequence[BaseMessage], add_messages]
    current_agent: str
    needs_review: bool
\`\`\`

---

## Constructing the Agents (Nodes)

Each node in LangGraph is a simple Python function that receives the current state and returns an update. Let's construct a Writer Agent and an Editor Agent:

\`\`\`python
from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate

llm = ChatOpenAI(model="gpt-4o")

def writer_agent(state: AgentState):
    messages = state["messages"]
    prompt = ChatPromptTemplate.from_template(
        "You are an expert tech writer. Write a blog draft about the history of AI based on this context: {context}"
    )
    # Get context from state, invoke model...
    response = llm.invoke(prompt.format(context=messages[-1].content))
    return {"messages": [response], "current_agent": "editor"}

def editor_agent(state: AgentState):
    messages = state["messages"]
    # Editorial review logic...
    if "looks good" in messages[-1].content.lower():
        return {"needs_review": False}
    return {"messages": ["Draft needs revision."], "needs_review": True}
\`\`\`

---

## Wiring it Together with Conditional Edges

We connect our agents by building the graph and adding edges:

\`\`\`python
from langgraph.graph import StateGraph, END

workflow = StateGraph(AgentState)

# Add Nodes
workflow.add_node("writer", writer_agent)
workflow.add_node("editor", editor_agent)

# Set Entry Point
workflow.set_entry_point("writer")

# Define Routing Edges
def route_after_edit(state: AgentState):
    if state["needs_review"]:
        return "writer"  # Go back to writer for revision
    return END

workflow.add_conditional_edges(
    "editor",
    route_after_edit,
    {
        "writer": "writer",
        END: END
    }
)

app = workflow.compile()
\`\`\`

## Bringing Human-in-the-Loop Validation

In production systems, autonomous agent loops can run wild. Adding a human-in-the-loop checkpoint is critical before sensitive actions like publishing or sending emails.

LangGraph supports this out-of-the-box using the \`interrupt_before\` parameter:
\`\`\`python
# Compile the graph with a memory saver and an interrupt
from langgraph.checkpoint.memory import MemorySaver

memory = MemorySaver()
app = workflow.compile(
    checkpointer=memory,
    interrupt_before=["editor"]  # Pause execution before editor runs
)
\`\`\`

When compiled with an interrupt, LangGraph will execute the workflow up to the writer's completion, persist the state in memory, and pause. A human operator can review the generated text and resume execution when approved.

## Key Design Patterns for Production

When scaling multi-agent systems, keep these principles in mind:
1.  **Strict State Isolation:** Prevent agents from writing arbitrary variables. Keep a clean state schema.
2.  **Define Clear Transitions:** Avoid letting LLMs dynamically decide which agent to run next unless constrained by conditional routing functions.
3.  **Strict Token Budgets:** Implement maximum loop checks in conditional edges to prevent infinite loops from draining your API token limits.
    `
  },
  {
    id: "production-rag-retrieval-architecture",
    title: "Mastering RAG: Advanced Retrieval Architectures for Production",
    excerpt: "Go beyond simple vector search. Discover the architecture required to build high-accuracy retrieval systems using hybrid search, rerankers, and chunk metadata.",
    date: "June 12, 2026",
    readTime: "7 min read",
    category: "AI Engineering",
    author: {
      name: "Abishek Nookathoti",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150",
      role: "AI Full Stack Engineer"
    },
    seo: {
      title: "Advanced RAG Retrieval Architectures for Production LLM Apps",
      description: "How to build production-grade Retrieval-Augmented Generation (RAG) systems. Learn about hybrid search, semantic chunking, and Cohere reranking.",
      keywords: ["RAG", "Vector Search", "Hybrid Search", "Pinecone", "Cohere Rerank", "LLM Retrieval", "Semantic Chunking"],
      ogImage: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=1200&auto=format&fit=crop&q=80",
      schemaType: "TechArticle"
    },
    content: `
Most developers start building Retrieval-Augmented Generation (RAG) applications using a simple setup: load document $\\rightarrow$ split into 500-character chunks $\\rightarrow$ embed using OpenAI's \`text-embedding-3-small\` $\\rightarrow$ perform vector search.

While this approach works for basic demos, it quickly falls apart in production. Users ask complex questions, queries contain domain-specific acronyms, and vector retrieval returns irrelevant context, leading to LLM hallucinations.

To achieve production-grade retrieval accuracy, we must implement an **advanced RAG architecture**.

---

## 1. Hybrid Search: Vector + Keyword

Dense vector search is great at capturing semantic meaning, but poor at matching exact keywords, product IDs, or spelling variations. Keyword search (like BM25) excels at exact matches but misses synonyms.

Production systems combine both using **Reciprocal Rank Fusion (RRF)**:

\`\`\`python
def reciprocal_rank_fusion(vector_results, keyword_results, k=60):
    rrf_score = {}
    
    # Process vector matches
    for rank, item in enumerate(vector_results):
        rrf_score[item.id] = rrf_score.get(item.id, 0) + 1.0 / (k + rank)
        
    # Process keyword matches
    for rank, item in enumerate(keyword_results):
        rrf_score[item.id] = rrf_score.get(item.id, 0) + 1.0 / (k + rank)
        
    # Sort documents by score
    sorted_docs = sorted(rrf_score.items(), key=lambda x: x[1], reverse=True)
    return sorted_docs
\`\`\`

---

## 2. Parent-Document Retrieval (Semantic Chunking)

When we chunk a document, we often lose the surrounding context. If we retrieve a small chunk containing a single metric, the LLM might miss the section title explaining *which* year that metric refers to.

**Parent-Document Retrieval** solves this:
1.  Split documents into large "Parent" chunks (e.g. 2000 tokens) and small "Child" chunks (e.g. 200 tokens).
2.  Embed and index only the Child chunks in the vector database.
3.  When a query matches a Child chunk, retrieve the entire Parent chunk and feed it to the LLM.

This delivers the precision of small-chunk search combined with the rich context of large-chunk reading.

---

## 3. Reranking (The Silver Bullet)

Retrieving the top 20 documents via vector search is fast and cheap, but many retrieved items might be noise. Feeding 20 documents to an LLM increases latency, costs, and risks the LLM missing the answer due to the "lost in the middle" phenomenon.

Reranking is the solution:
1.  Retrieve the top 25 documents using hybrid search.
2.  Pass the query and the documents to a **Cross-Encoder Model** (like Cohere Rerank or BGE-Reranker).
3.  The reranker computes a highly accurate relevance score for each document.
4.  Feed only the top 3-5 reranked documents to the LLM.

\`\`\`python
import cohere

co = cohere.Client("API_KEY")

results = co.rerank(
    model="rerank-english-v3.0",
    query="How does the vector DB cache queries?",
    documents=retrieved_docs,
    top_n=3
)
\`\`\`

## Advanced RAG Pipeline Architecture

Here is how the complete request pipeline looks in a production system:

\`\`\`
[User Query] ──> [Query Rewriter] ──┬──> [Vector Search (Pinecone)] ──┐
                                     └──> [Sparse BM25 Search] ───────┼──> [RRF Fusion] ──> [Cohere Rerank] ──> [LLM Prompt]
\`\`\`

Implementing hybrid search, parent retrieval, and cross-encoder reranking shifts RAG applications from simple QA systems into robust, search-grade business assets.
    `
  },
  {
    id: "agentic-vs-chatbots-future-of-ai",
    title: "Beyond Chatbots: The Architecture of Agentic AI Applications",
    excerpt: "An architectural review of the transition from simple chat interfaces to autonomous agents that plan, reason, and act independently.",
    date: "June 05, 2026",
    readTime: "6 min read",
    category: "AI Architecture",
    author: {
      name: "Abishek Nookathoti",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150",
      role: "AI Full Stack Engineer"
    },
    seo: {
      title: "Agentic AI System Architecture: Beyond Chatbots",
      description: "How to build agentic AI systems that reason and execute workflows autonomously, detailing planning modules, tools, and execution trees.",
      keywords: ["Agentic AI", "AI Architecture", "LangChain", "Autonomous Agents", "LLM Planning", "Function Calling"],
      ogImage: "https://images.unsplash.com/photo-1675557009875-436f09780264?w=1200&auto=format&fit=crop&q=80",
      schemaType: "BlogPosting"
    },
    content: `
For the past few years, LLM-powered applications have been dominated by the **chatbot paradigm**. A user asks a question, the LLM processes it and returns a response. While useful, this is a passive, synchronous interaction.

The future belongs to **Agentic AI**—applications where LLMs don't just chat, but actively **plan, make decisions, execute tools, and correct their own errors** to achieve a defined goal.

In this article, we outline the foundational modules required to transition from a chat application to an autonomous agentic system.

---

## The Four Pillars of Agentic AI

An autonomous agent is composed of four core modules:
1.  **Planning:** Breaking down a complex goal into smaller steps.
2.  **Memory:** Tracking state, conversations, and past outcomes.
3.  **Tools:** Interacting with external systems (databases, APIs, web browsers).
4.  **Action/Execution:** The runtime execution loop that coordinates the system.

---

## 1. The Planning Module

For complex tasks (e.g. "conduct market research on competitor X"), an agent cannot output the final answer immediately. It needs a plan.
*   **ReAct (Reason + Action):** The agent writes a thought, takes an action, observes the result, and repeats.
*   **Plan-and-Solve:** The agent plans the entire sequence of steps first, then executes them sequentially, revising the plan if tool outputs present new parameters.
*   **Self-Reflection:** Analyzing its own output, identifying errors (e.g., failed API calls, syntax errors in generated code), and correcting them before responding to the user.

---

## 2. The Tool Execution Bridge

An LLM on its own is locked in its weights. Tools are its window to the world. We define tools using schema declarations that the LLM reads via **function calling**:

\`\`\`javascript
// Schema declaration for a custom DB search tool
const searchDatabaseTool = {
  name: "search_db",
  description: "Search corporate databases for active customer contracts.",
  parameters: {
    type: "object",
    properties: {
      customerName: { type: "string", description: "The name of the company" }
    },
    required: ["customerName"]
  }
};
\`\`\`

When the LLM decides to search the database, it outputs a structured JSON object:
\`\`\`json
{
  "name": "search_db",
  "arguments": {
    "customerName": "Acme Corp"
  }
}
\`\`\`

The execution bridge intercepts this JSON, executes the database query, and sends the raw result back to the LLM as a tool message.

---

## 3. Stateful Memory Architectures

Agents require two types of memory:
*   **Short-term Memory:** The in-flight message history of the current goal execution.
*   **Long-term Memory (Episodic):** Storing lessons, user preferences, and results of past runs in a vector database.

By retrieving past execution memories, agents learn. If an agent previously encountered an error calling a specific API endpoint, it can recall that error from its episodic memory and adjust the argument payload on its next attempt.

## The Agent Loop

At its core, the agent runtime runs an autonomous event loop:

\`\`\`javascript
async function agentLoop(userGoal) {
  let state = { goal: userGoal, steps: [], feedback: [] };
  
  while (true) {
    const decision = await llm.decide(state);
    
    if (decision.type === "finish") {
      return decision.finalOutput;
    }
    
    if (decision.type === "tool_call") {
      const observation = await executeTool(decision.tool, decision.args);
      state.steps.push({ tool: decision.tool, observation });
    }
    
    if (decision.type === "self_correct") {
      state.feedback.push(decision.errorDetails);
    }
  }
}
\`\`\`

This runtime loop enables autonomous agents to perform complex, multi-step actions on behalf of the user, unlocking a new class of proactive AI software.
    `
  }
];
