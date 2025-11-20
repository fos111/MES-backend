

##  **API Endpoints**

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Service info and available endpoints |
| `GET` | `/telemetry/health` | Health check |
| `GET` | `/telemetry/latest` | Latest telemetry for all machines |
| `GET` | `/telemetry/latest/:machineId` | Latest telemetry for specific machine |
| `GET` | `/telemetry/history/:machineId` | Telemetry history with pagination |
| `GET` | `/telemetry/stats/:machineId` | Telemetry statistics |

## 🔧 **Installation & Usage**

```bash
# 1. Install dependencies
npm install

# 2. Start the service
npm run dev

# 3. Test the API
curl http://localhost:3001/telemetry/health
curl http://localhost:3001/telemetry/latest
curl http://localhost:3001/telemetry/latest/M2
curl http://localhost:3001/telemetry/history/M2?limit=10
```

