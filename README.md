# 🛡️ SmartLogGuard — Real-time Log Anomaly Detection Platform

> A production-inspired log monitoring platform that ingests application logs via Apache Kafka, detects anomalies using Machine Learning (Isolation Forest), and delivers real-time alerts to engineers through a live WebSocket dashboard — before users even notice a problem.

---

---

## 💡 What Problem Does It Solve?

Traditional log monitoring systems are **reactive** — engineers find out about problems **after** users are already impacted. SmartLogGuard solves this by:

| Problem | Solution |
|---|---|
| Too many logs to monitor manually | Kafka streams logs in real-time, ML auto-detects anomalies |
| Rule-based alerts miss unknown failures | Isolation Forest detects novel patterns without labeled data |
| Dashboards require manual refresh | WebSocket pushes alerts instantly — zero polling |
| Single server log processor bottleneck | Kafka decouples producers/consumers, scales horizontally |
| Slow incident response (minutes to hours) | Anomaly detected and alerted within seconds |

---

## 🏗️ System Architecture

```
Log Simulator (Python)
        ↓
POST /api/logs/send
        ↓
Spring Boot (LogProducer)
        ↓
Apache Kafka [raw-logs topic]
        ↓
Spring Boot (LogConsumer)
        ↓         ↓
   MySQL DB    HTTP POST → Python FastAPI (/predict)
   (save log)        ↓
               Isolation Forest ML Model
                      ↓
               Anomaly Score (0.0 - 1.0)
                      ↓
              if score > 0.7 → ANOMALY!
                      ↓
              Save Alert → MySQL
              Cache Stats → Redis
              Push Alert → WebSocket
                      ↓
              React Dashboard (live update)
```

---

## 🧰 Tech Stack

### Backend — Spring Boot (Java)
| Technology | Purpose |
|---|---|
| Spring Boot 3.x | Core backend framework |
| Apache Kafka | Real-time log streaming (producer + consumer) |
| Spring WebSocket (STOMP) | Push live alerts to React dashboard |
| Spring Data JPA | MySQL ORM |
| Spring Data Redis | Cache recent logs and alerts |
| Spring Security | CORS configuration |
| WebFlux (WebClient) | HTTP calls to Python ML service |
| Lombok | Boilerplate reduction |
| SLF4J | Logging throughout pipeline |

### ML Service — Python
| Technology | Purpose |
|---|---|
| FastAPI | REST API framework (exposes /predict endpoint) |
| Isolation Forest (scikit-learn) | Unsupervised anomaly detection ML model |
| Pydantic | Request/response data validation |
| NumPy | Feature array preparation |
| joblib | Save and load trained ML model |
| kafka-python | Optional direct Kafka consumer |
| Uvicorn | ASGI server to run FastAPI |

### Frontend — React
| Technology | Purpose |
|---|---|
| React + Vite | Frontend framework |
| Tailwind CSS | Styling |
| Redux Toolkit | Global state management |
| @stomp/stompjs + SockJS | WebSocket client for live alerts |
| Axios | HTTP calls to Spring Boot REST API |
| Recharts | Anomaly score timeline chart |
| Roboto + Roboto Mono | Typography |

### Infrastructure
| Technology | Purpose |
|---|---|
| Docker + Docker Compose | Containerize Kafka, Zookeeper, Redis |
| MySQL | Persistent storage for logs and alerts |
| Redis | Cache frequently accessed data (10min TTL) |
| Apache Kafka + Zookeeper | Message broker for log streaming |

---

## 🔍 How It Works — Step by Step

**Step 1 — Log Generation**
A Python simulator generates realistic log events (85% normal, 15% anomalous) and sends them via HTTP POST to Spring Boot every 0.5–1.5 seconds.

**Step 2 — Kafka Streaming**
Spring Boot's `LogProducer` publishes each log as a JSON message to the `raw-logs` Kafka topic. Kafka acts as a durable, ordered queue — decoupling log producers from consumers.

**Step 3 — Log Consumption**
`LogConsumer` (annotated with `@KafkaListener`) automatically picks up each message the moment it arrives — no polling needed.

**Step 4 — Persistence**
`LogService` saves each log entry to MySQL via JPA (`log_entries` table) for audit trail and historical queries.

**Step 5 — ML Scoring**
`MLClientService` sends extracted features (error rate, response time, error count, warn count, log volume) via HTTP POST to the Python FastAPI `/predict` endpoint using `WebClient`.

**Step 6 — Isolation Forest Prediction**
The pre-trained Isolation Forest model scores the features:
- Score > 0.7 → **Anomaly detected**
- Score ≤ 0.7 → Normal log

Isolation Forest is unsupervised — no labeled data needed. It learns what "normal" looks like and flags deviations automatically.

**Step 7 — Alert Creation**
If anomaly detected:
- Score ≥ 0.85 → **HIGH** severity
- Score 0.7–0.84 → **MEDIUM** severity
- Alert saved to MySQL (`anomaly_alerts` table)
- Recent alerts cache evicted from Redis
- Alert pushed to React via WebSocket

**Step 8 — Live Dashboard Update**
React's `useWebSocket` hook (STOMP over SockJS) receives the alert instantly. Dashboard updates with no refresh — live log stream, anomaly alerts panel, and score timeline chart all update in real time.

---

## 🤖 Why Isolation Forest?

| Aspect | Detail |
|---|---|
| Type | Unsupervised ML — no labeled data needed |
| How it works | Anomalies are isolated in fewer tree splits than normal points |
| Features used | error_rate, avg_response_time, error_count, warn_count, log_volume |
| Training data | 900 synthetic normal samples + 100 anomalous samples |
| Contamination | 0.1 (expects ~10% anomalies) |
| Output | Score 0.0–1.0 (higher = more anomalous) |
| Threshold | Score > 0.7 triggers alert |

---

## 📁 Project Structure

```
smartlogguard/
├── src/main/java/com/smartlogguard/
│   ├── config/
│   │   ├── KafkaConfig.java
│   │   ├── RedisConfig.java
│   │   ├── SecurityConfig.java
│   │   └── WebSocketConfig.java
│   ├── controller/
│   │   ├── AlertController.java
│   │   ├── AlertWebSocketController.java
│   │   └── LogController.java
│   ├── dto/
│   │   ├── AnomalyAlertDTO.java
│   │   ├── LogEntryDTO.java
│   │   ├── MLPredictRequest.java
│   │   └── MLPredictResponse.java
│   ├── kafka/
│   │   ├── LogConsumer.java
│   │   └── LogProducer.java
│   ├── model/
│   │   ├── AnomalyAlert.java
│   │   └── LogEntry.java
│   ├── repository/
│   │   ├── AnomalyAlertRepository.java
│   │   └── LogEntryRepository.java
│   ├── service/
│   │   ├── AlertService.java
│   │   ├── LogService.java
│   │   └── MLClientService.java
│   └── SmartlogguardApplication.java
├── src/main/resources/
│   └── application.properties
├── docker-compose.yml
└── Dockerfile

ml-service/
├── main.py
├── model.py
├── schemas.py
├── kafka_consumer.py
├── requirements.txt
└── Dockerfile

frontend/
├── src/
│   ├── api/axiosInstance.js
│   ├── components/
│   │   ├── AnomalyAlertPanel.jsx
│   │   ├── AnomalyChart.jsx
│   │   └── LiveLogStream.jsx
│   ├── hooks/useWebSocket.js
│   ├── pages/Dashboard.jsx
│   └── store/
│       ├── alertSlice.js
│       ├── logSlice.js
│       └── store.js
└── package.json

log-simulator/
└── simulator.py
```

---

## ⚙️ Local Setup

### Prerequisites
- Java 17+
- Maven
- Python 3.11+
- Node.js 18+
- Docker Desktop
- MySQL

### Step 1 — Start Infrastructure
```bash
docker-compose up -d
```
Starts: Kafka + Zookeeper + Redis

### Step 2 — Create MySQL Database
```sql
CREATE DATABASE smartlogguard;
```

### Step 3 — Configure application.properties
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/smartlogguard?useSSL=false&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
ml.service.url=http://localhost:8000
app.websocket.allowed-origins=http://localhost:5173
```

### Step 4 — Run Spring Boot
```bash
cd smartlogguard
mvn spring-boot:run
```

### Step 5 — Run Python ML Service
```bash
cd ml-service
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### Step 6 — Run React Frontend
```bash
cd frontend
npm install
npm run dev
```

### Step 7 — Run Log Simulator
```bash
cd log-simulator
pip install requests
python simulator.py
```

### Step 8 — Open Dashboard
```
http://localhost:5173
```

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/logs/send` | Send log to Kafka |
| GET | `/api/logs/recent` | Fetch last 50 logs |
| GET | `/api/logs/service/{name}` | Logs by service name |
| GET | `/api/alerts/recent` | Fetch last 20 alerts |
| GET | `/api/alerts/service/{name}` | Alerts by service |
| GET | `/api/alerts/stats` | High severity count |
| WS | `/ws` → `/topic/alerts` | Live alert WebSocket |
| GET | `http://localhost:8000/docs` | Python Swagger UI |
| POST | `http://localhost:8000/predict` | ML prediction endpoint |

---

## 📊 Dashboard Features

- **Live Log Stream** — Scrolling feed of incoming logs with service name, log level badges (INFO/WARN/ERROR), timestamp, message
- **Live Anomaly Alerts** — Real-time alert panel with severity badge, anomaly score progress bar, description
- **Anomaly Score Timeline** — Recharts line graph showing score over time with 0.7 threshold reference line
- **Stats Cards** — Total logs, anomalies detected, high severity count, active services

---


| Decision | Reason |
|---|---|
| Kafka over REST for log ingestion | Decouples producers/consumers, handles backpressure, scales horizontally |
| Isolation Forest over threshold rules | Catches unknown failure patterns without labeled data |
| WebSocket over polling | Zero latency alerts — push instead of pull |
| Python FastAPI for ML | Best ML ecosystem (scikit-learn), clean REST interface |
| WebClient over RestTemplate | Non-blocking, modern Spring Boot 3.x recommendation |
| Redis caching | Reduces MySQL load for frequently accessed recent logs/alerts |

---

 Resume Summary

> Built SmartLogGuard, a real-time log anomaly detection platform inspired by Zoho Log360. Ingests application logs via Apache Kafka, scores them using an Isolation Forest ML model (Python FastAPI), and pushes live alerts to a React dashboard via WebSocket/STOMP. Full stack: Spring Boot + Kafka + Python ML + WebSocket + React + MySQL + Redis + Docker.

---
 Author

**Shunmuga** — ECE 2025 Graduate  
GitHub: [@Shunmuga-2003](https://github.com/Shunmuga-2003)

---

## 📄 License

MIT License
