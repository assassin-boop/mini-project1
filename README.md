# 🚀 End-to-End DevOps Deployment and Monitoring

## 📌 Project Overview

This project demonstrates an end-to-end DevOps workflow by deploying a personal portfolio website on AWS EC2, containerizing the application using Docker, and implementing server monitoring using Prometheus and Grafana.

The project involves two EC2 instances:
- **Portfolio Server:** Hosts the portfolio website using Nginx and Docker.
- **Monitoring Server:** Runs Prometheus and Grafana to monitor server performance and resource utilization.

The main objective is to understand application deployment, containerization, cloud infrastructure, and monitoring in a real-world DevOps environment.

## 🛠️ Technologies Used

- AWS EC2
- Ubuntu Linux
- Nginx
- Docker & Docker Hub
- Prometheus
- Grafana
- Node Exporter
- Git & GitHub
- HTML, CSS and JavaScript

## 🏗️ Project Architecture

The project follows this workflow:

1. Deploy the portfolio website on an AWS EC2 instance using Nginx.
2. Create a Dockerfile and build a Docker image.
3. Push the image to Docker Hub.
4. Run the portfolio application inside a Docker container.
5. Create a separate EC2 instance for monitoring.
6. Install and configure Prometheus and Grafana.
7. Install Node Exporter on the portfolio server.
8. Configure Prometheus to collect server metrics.
9. Connect Prometheus to Grafana.
10. Import a monitoring dashboard to visualize system performance.

## ☁️ AWS EC2 Instances

| Instance | Public IP | Purpose |
|---|---|---|
| Portfolio Server | `3.108.63.20` | Hosts the portfolio application |
| Monitoring Server | `13.203.208.15` | Runs Prometheus and Grafana |

## 🐳 Docker Hub Image

**Docker Image:** `shinaeeeyoo/portfolio:v1`

The portfolio website was containerized using Docker and the image was pushed to Docker Hub for storage and deployment.

Docker Hub Repository: https://hub.docker.com/r/shinaeeeyoo/portfolio

## 📊 Monitoring Setup

The monitoring server was configured with:

- **Prometheus:** Collects and stores system metrics.
- **Node Exporter:** Exposes hardware and operating system metrics from the portfolio server.
- **Grafana:** Visualizes collected metrics through dashboards.

The Node Exporter Full dashboard (Dashboard ID: `1860`) was imported into Grafana.

The following system metrics were monitored:

- CPU utilization
- Memory usage
- Disk and filesystem utilization
- Network traffic

## 🔌 Important Ports

| Port | Service | Purpose |
|---|---|---|
| 22 | SSH | Remote server access |
| 80 | Nginx | Web server access |
| 8000 | Docker | Portfolio application |
| 9100 | Node Exporter | System metrics |
| 9090 | Prometheus | Metrics collection |
| 3000 | Grafana | Monitoring dashboard |

## 🚀 Accessing the Project

**Portfolio Website:**

http://3.108.63.20:8000

**Prometheus:**

http://13.203.208.15:9090

**Grafana:**

http://13.203.208.15:3000

*Note: These URLs require the respective services to be running and the relevant security group rules to permit access. Restrict monitoring interfaces to trusted IP addresses.*

## 📸 Project Screenshots

Add screenshots of your completed work in this section.

Suggested screenshots:

1. AWS EC2 instances.
2. Portfolio website running through Nginx.
3. Docker image build and Docker Hub repository.
4. Running Docker container.
5. Prometheus targets showing the portfolio server as UP.
6. Node Exporter metrics.
7. Grafana dashboard displaying CPU, memory, disk and network metrics.

## 🎯 Key Learnings

Through this project, I gained practical experience in:

- Launching and managing AWS EC2 instances.
- Working with Ubuntu Linux and essential commands.
- Installing and configuring Nginx.
- Creating Dockerfiles and building Docker images.
- Managing Docker containers and pushing images to Docker Hub.
- Setting up Prometheus and Node Exporter.
- Configuring Grafana dashboards.
- Monitoring server performance and resource utilization.
- Understanding cloud deployment and monitoring workflows.

## 👩‍💻 Author

**Asin Shawkathu**

BSc Computer Science Graduate | DevOps Learner

This project was completed as part of my hands-on DevOps learning journey.
