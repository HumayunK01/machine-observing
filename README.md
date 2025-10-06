# Machine Observing - Node.js Monitoring Stack

## Author Information
**Author:** Khan Humayun
**Roll No:** 232860

## Project Overview

Machine Observing is a comprehensive monitoring and observability stack for Node.js applications. This project demonstrates the implementation of a complete monitoring solution using industry-standard tools including Prometheus for metrics collection and Grafana for visualization.

## Purpose

This project serves as a practical implementation of application monitoring and observability concepts, showcasing how to:

- Instrument Node.js applications with Prometheus metrics
- Set up a complete monitoring stack using Docker containers
- Collect and visualize application and system metrics
- Implement proper observability practices for production applications

## Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Node.js App   │───▶│   Prometheus     │───▶│    Grafana      │
│   (Port 3000)   │    │   (Port 9090)    │    │   (Port 3001)   │
└─────────────────┘    └──────────────────┘    └─────────────────┘
        │                        │                        │
        │                        │                        │
        └─────── Metrics ───────┘                        │
                 Flow                                   │
                                                        │
┌────────────────────────────────────────────────────────┘
│              Docker Containers
└────────────────────────────────────────────────────────
```

## Technology Stack

- **Runtime:** Node.js 18
- **Web Framework:** Express.js
- **Monitoring:** Prometheus & prom-client
- **Visualization:** Grafana
- **Containerization:** Docker & Docker Compose
- **Configuration:** YAML/JSON

## Features

### Application Monitoring
- **System Metrics:** CPU usage, memory consumption, garbage collection, event loop lag
- **Custom Metrics:** HTTP request counting with labels (method, route, status code)
- **Real-time Monitoring:** Live metrics collection every 5 seconds

### Containerization
- **Multi-container Setup:** Isolated services for scalability
- **Easy Deployment:** Single command deployment with Docker Compose
- **Development Ready:** Optimized for both development and production environments

## File Structure

```
machine-observing/
├── server.js              # Main Node.js application with Prometheus instrumentation
├── docker-compose.yml     # Docker Compose configuration for the monitoring stack
├── DockerFile           # Docker configuration for Node.js application
├── prometheus.yml       # Prometheus server configuration
├── package.json         # Node.js project dependencies
└── README.md           # Project documentation
```

## Prerequisites

- Docker and Docker Compose installed on your system
- Node.js 18+ (for local development)
- Basic understanding of containerization concepts

## Installation & Setup

### Option 1: Using Docker Compose (Recommended)

1. **Clone or download the project files**

2. **Start the complete monitoring stack:**
   ```bash
   docker-compose up -d
   ```

3. **Verify all services are running:**
   ```bash
   docker-compose ps
   ```

### Option 2: Local Development Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the Node.js application:**
   ```bash
   node server.js
   ```

3. **Start Prometheus (in another terminal):**
   ```bash
   docker run -d --name prometheus \
     -p 9090:9090 \
     -v $(pwd)/prometheus.yml:/etc/prometheus/prometheus.yml \
     prom/prometheus
   ```

4. **Start Grafana (in another terminal):**
   ```bash
   docker run -d --name grafana \
     -p 3001:3000 \
     -e "GF_SECURITY_ADMIN_USER=admin" \
     -e "GF_SECURITY_ADMIN_PASSWORD=admin" \
     grafana/grafana
   ```

## Accessing the Services

Once the stack is running, you can access:

- **Node.js Application:** http://localhost:3000
- **Prometheus Dashboard:** http://localhost:9090
- **Grafana Dashboard:** http://localhost:3001
  - Username: `admin`
  - Password: `admin`

## Usage

### Testing the Application

1. **Access the main application:**
   - Open http://localhost:3000 in your browser
   - You should see "Hello, Node.js Monitoring!" message

2. **View metrics:**
   - Open http://localhost:3000/metrics to see raw Prometheus metrics
   - Open http://localhost:9090 to access Prometheus web interface

3. **Explore in Grafana:**
   - Open http://localhost:3001
   - Add Prometheus as a data source (URL: http://prometheus:9090)
   - Create dashboards to visualize metrics

### Available Metrics

The application exposes several key metrics:

- **System Metrics:**
  - `nodejs_heap_size_used_bytes` - Node.js heap usage
  - `nodejs_heap_size_total_bytes` - Total heap available
  - `process_cpu_user_seconds_total` - CPU usage
  - `nodejs_eventloop_lag_seconds` - Event loop lag

- **Custom Application Metrics:**
  - `http_requests_total` - Total HTTP requests with labels for method, route, and status

## Monitoring Dashboard Setup

To create a basic monitoring dashboard in Grafana:

1. **Add Prometheus as Data Source:**
   - Go to Configuration → Data Sources
   - Add new data source, select Prometheus
   - Set URL: `http://prometheus:9090`

2. **Create Dashboard:**
   - Go to Dashboards → New Dashboard
   - Add panels for key metrics like CPU usage, memory usage, and request count

## Troubleshooting

### Common Issues

1. **Port conflicts:**
   - Ensure ports 3000, 3001, and 9090 are available
   - Check if other services are using these ports

2. **Container networking:**
   - Ensure Docker network is properly configured
   - Check container logs: `docker-compose logs [service-name]`

3. **Metrics not appearing:**
   - Verify Prometheus can reach the Node.js application
   - Check Prometheus targets: http://localhost:9090/targets

### Useful Commands

```bash
# View logs
docker-compose logs

# View specific service logs
docker-compose logs node-app
docker-compose logs prometheus

# Stop all services
docker-compose down

# Rebuild and restart
docker-compose up --build

# Check service status
docker-compose ps
```

## Learning Outcomes

This project demonstrates:

- **Application Instrumentation:** How to add monitoring to Node.js applications
- **Container Orchestration:** Managing multiple services with Docker Compose
- **Metrics Collection:** Setting up Prometheus for data collection
- **Data Visualization:** Using Grafana for metrics visualization
- **DevOps Practices:** Containerization and service management

## Future Enhancements

- Add more custom business metrics
- Implement alerting rules in Prometheus
- Add service discovery for dynamic environments
- Include distributed tracing with Jaeger
- Add log aggregation with ELK stack

## License

This project is created for educational purposes as part of practical coursework.

---

**Note:** This monitoring stack provides a solid foundation for implementing observability in production Node.js applications, following industry best practices for application monitoring and alerting.