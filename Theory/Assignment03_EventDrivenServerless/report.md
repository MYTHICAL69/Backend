# Assignment 03 — Event-Driven Serverless Architecture (SQS, SNS & EventBridge)

**Student:** Dhruv Puravia (SAP ID: `590018681`) · **Partner:** Ayush Yadav (`590015937`) · **Course:** Backend Development (`CSFS3008P`, Unit V) · **Batch:** 05 (Core)

## 1. Aim
To analyze event-driven serverless backend architectures using AWS Lambda trigger models (synchronous, asynchronous, and poll-based), compare **Amazon SQS**, **SNS**, and **EventBridge**, and design reliable integration and failure-handling patterns (idempotency, partial batch responses, DLQs).

## 2. Connections & Architecture
- **Event Flow (`OrderPlaced`):** Producer → **Amazon EventBridge** (content-based routing rules) → **Amazon SQS** (burst buffering queue) → **AWS Lambda** (poll-based batch consumer).
- **Messaging Comparisons:**
  - **SQS:** Point-to-point queue with consumer pull and one consumer group per message.
  - **SNS:** Pub/Sub topic pushing fan-out broadcasts to multiple subscribers.
  - **EventBridge:** Event bus with schema/content rules routing events to matching targets.
- **Reliability Patterns:** Conditional idempotent writes, `ReportBatchItemFailures` for partial batch responses, visibility timeout >= 6x Lambda timeout, and Dead-Letter Queues (DLQ) for failed/expired events.
- **Case Study:** KnowBe4 event-driven migration around Amazon EventBridge (22 billion events in 2024, event replay recovery).
- **Artifacts:** [`BackendAssignment03Event-DrivenServerless.pptx`](../BackendAssignment03Event-DrivenServerless.pptx) and web report [`index.html`](./index.html).

## 3. Installation & How to Run
This is a conceptual architecture and system design assignment (no local server setup required).
1. Open the interactive web report at [`index.html`](./index.html) (or via GitHub Pages).
2. Download or open [`BackendAssignment03Event-DrivenServerless.pptx`](../BackendAssignment03Event-DrivenServerless.pptx) in Microsoft PowerPoint / LibreOffice Impress to view the original presentation slides.
