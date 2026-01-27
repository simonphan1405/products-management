# 🐳 Docker Guide for Python FastAPI Application

This guide explains different Dockerfile options and when to use each.

## 📋 Available Dockerfiles

### 1. **Dockerfile** (Simple - Already in your project)
✅ Best for: Learning and development  
✅ Features: Basic, easy to understand  
✅ Use when: You're starting out

```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000", "--reload"]
```

### 2. **Dockerfile-explained** (Educational)
✅ Best for: Understanding Docker concepts  
✅ Features: Every line explained with comments  
✅ Use when: You want to learn what each instruction does

### 3. **Dockerfile-production** (Production-Ready)
✅ Best for: Deploying to production  
✅ Features: Security, health checks, non-root user  
✅ Use when: Deploying to real servers

### 4. **Dockerfile-multistage** (Optimized)
✅ Best for: Minimizing image size  
✅ Features: Two-stage build, smallest final image  
✅ Use when: Image size matters (cloud deployments)

---

## 🎯 Quick Comparison

| Feature | Simple | Production | Multi-Stage |
|---------|--------|------------|-------------|
| Easy to understand | ✅ | ⚠️ | ❌ |
| Development ready | ✅ | ❌ | ❌ |
| Production ready | ❌ | ✅ | ✅ |
| Secure | ⚠️ | ✅ | ✅ |
| Small image size | ⚠️ | ⚠️ | ✅ |
| Auto-reload | ✅ | ❌ | ❌ |

---

## 📚 Understanding Dockerfile Instructions

### FROM - Choose Base Image
```dockerfile
FROM python:3.11-slim
```
- Starts from an existing image
- `python:3.11-slim` = Python 3.11, minimal size
- Other options: `python:3.11-alpine` (even smaller)

### WORKDIR - Set Working Directory
```dockerfile
WORKDIR /app
```
- All commands run in this directory
- Like `cd /app` in terminal

### COPY - Copy Files
```dockerfile
COPY requirements.txt .
COPY . .
```
- First: Copy requirements (for caching)
- Then: Copy all code

### RUN - Execute Commands During Build
```dockerfile
RUN pip install -r requirements.txt
```
- Runs when building image
- Each RUN creates a new layer

### EXPOSE - Document Port
```dockerfile
EXPOSE 8000
```
- Documentation only
- Still need `-p 8000:8000` to map port

### CMD - Default Command
```dockerfile
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```
- Runs when container starts
- Can be overridden

### ENV - Set Environment Variables
```dockerfile
ENV PYTHONUNBUFFERED=1
```
- Sets environment variables
- Available at runtime

### USER - Switch User
```dockerfile
USER appuser
```
- Run as non-root (security)
- Production best practice

---

## 🔧 Building and Running

### Build Image
```bash
# Simple version
docker build -t my-fastapi-app .

# Using specific Dockerfile
docker build -f Dockerfile-production -t my-fastapi-app .

# With build arguments
docker build --build-arg PORT=8000 -t my-fastapi-app .
```

### Run Container
```bash
# Basic run
docker run -p 8000:8000 my-fastapi-app

# With environment variables
docker run -p 8000:8000 \
  -e DATABASE_URL=postgresql://user:pass@host/db \
  my-fastapi-app

# With volume (for development)
docker run -p 8000:8000 \
  -v $(pwd):/app \
  my-fastapi-app

# Run in background
docker run -d -p 8000:8000 my-fastapi-app

# With name
docker run -d --name my-api -p 8000:8000 my-fastapi-app
```

### Useful Commands
```bash
# List running containers
docker ps

# View logs
docker logs my-api

# Stop container
docker stop my-api

# Remove container
docker rm my-api

# Remove image
docker rmi my-fastapi-app

# Shell into container
docker exec -it my-api bash
```

---

## 🚀 Best Practices

### 1. Layer Optimization
```dockerfile
# ❌ Bad - Creates many layers
RUN apt-get update
RUN apt-get install -y git
RUN apt-get clean

# ✅ Good - Single layer
RUN apt-get update && \
    apt-get install -y git && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/*
```

### 2. Use .dockerignore
Create `.dockerignore` file:
```
__pycache__
*.pyc
.git
.env
venv/
```

### 3. Copy Dependencies First
```dockerfile
# ✅ Good - Leverage cache
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .

# ❌ Bad - No cache benefit
COPY . .
RUN pip install -r requirements.txt
```

### 4. Use Specific Tags
```dockerfile
# ❌ Bad - Changes over time
FROM python:3

# ✅ Good - Reproducible
FROM python:3.11-slim
```

### 5. Run as Non-Root
```dockerfile
# Production security
RUN useradd -m appuser
USER appuser
```

---

## 🐛 Common Issues

### Issue: "Cannot connect to database"
**Solution**: Use host `postgres` not `localhost` in DATABASE_URL
```python
DATABASE_URL = "postgresql://user:pass@postgres:5432/db"
```

### Issue: "Port already in use"
**Solution**: Stop container or use different port
```bash
docker stop $(docker ps -q)
# or
docker run -p 8001:8000 my-fastapi-app
```

### Issue: "Permission denied"
**Solution**: Check file ownership or run as root temporarily
```dockerfile
COPY --chown=appuser:appuser . .
```

### Issue: "Module not found"
**Solution**: Rebuild image
```bash
docker-compose up --build
```

---

## 📈 Production Checklist

Before deploying:

- [ ] Remove `--reload` flag
- [ ] Use non-root user
- [ ] Add health check
- [ ] Set proper environment variables
- [ ] Use secrets for sensitive data
- [ ] Enable logging
- [ ] Set resource limits
- [ ] Use specific image tags
- [ ] Scan for vulnerabilities

```dockerfile
# Production example
FROM python:3.11-slim

ENV PYTHONUNBUFFERED=1

RUN useradd -m appuser
WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY --chown=appuser:appuser . .
USER appuser

HEALTHCHECK --interval=30s CMD python -c "import requests; requests.get('http://localhost:8000/')"

EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000", "--workers", "4"]
```

---

## 🎓 Learning Path

### Beginner
1. Use the simple `Dockerfile`
2. Understand each instruction
3. Build and run manually
4. Experiment with changes

### Intermediate
1. Use `Dockerfile-production`
2. Add health checks
3. Implement security practices
4. Use docker-compose

### Advanced
1. Use `Dockerfile-multistage`
2. Optimize image size
3. Implement CI/CD
4. Deploy to cloud

---

## 📚 Additional Resources

- **Official Docs**: https://docs.docker.com/engine/reference/builder/
- **Best Practices**: https://docs.docker.com/develop/dev-best-practices/
- **FastAPI Docker**: https://fastapi.tiangolo.com/deployment/docker/

---

**Questions?** Try building each Dockerfile and comparing the results!

```bash
# Compare image sizes
docker images | grep fastapi
```
