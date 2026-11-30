
## Part 2: Dockerfiles
```bash
docker build -t teju431/hostel-backend:v1 ./backend
docker build -t teju431/hostel-frontend:v1 ./frontend
```

## Part 3: Docker Compose
```bash
docker compose up -d --build
docker compose ps
NAME                           IMAGE                        COMMAND                  SERVICE    CREATED         STATUS                   PORTS
hostel-complaints-backend-1    hostel-complaints-backend    "docker-entrypoint.s…"   backend    8 minutes ago   Up 8 minutes             5002/tcp
hostel-complaints-db-1         postgres:17-alpine           "docker-entrypoint.s…"   db         8 minutes ago   Up 8 minutes (healthy)   5432/tcp
hostel-complaints-frontend-1   hostel-complaints-frontend   "/docker-entrypoint.…"   frontend   8 minutes ago   Up 8 minutes             0.0.0.0:8080->80/tcp, [::]:8080->80/tcp
docker compose down
```

## Part 4: Docker Hub
Images pushed (public):
- realuser/hostel-backend:v1
- realuser/hostel-frontend:v1

```bash
docker push realuser/hostel-backend:v1
docker push realuser/hostel-frontend:v1
```
