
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

## Part 5: Deploy to Kubernetes
```bash
kubectl create secret generic db-secret --from-literal=DB_USER=warden --from-literal=DB_PASSWORD=<password>
kubectl create configmap db-init --from-file=init.sql=db/init.sql
kubectl apply -f k8s/
kubectl get pods -o wide
NAME                        READY   STATUS    RESTARTS   AGE     IP           NODE              NOMINATED NODE   READINESS GATES
backend-fb8484f8c-lhvbp     1/1     Running   0          2m13s   10.244.2.7   desktop-worker2   <none>           <none>
backend-fb8484f8c-pw9nx     1/1     Running   0          2m20s   10.244.1.4   desktop-worker    <none>           <none>
db-6d8f7c7b9c-6cxmg         1/1     Running   0          16m     10.244.2.5   desktop-worker2   <none>           <none>
frontend-5c4b7cfd97-lfhc8   1/1     Running   0          2m19s   10.244.1.5   desktop-worker    <none>           <none>
frontend-5c4b7cfd97-xkxdq   1/1     Running   0          2m20s   10.244.2.6   desktop-worker2   <none>           <none>
```

## Part 6: Persistence Proof
```bash
kubectl delete pod -l app=db
kubectl get pods -l app=db -o wide
NAME                  READY   STATUS    RESTARTS   AGE   IP           NODE              NOMINATED NODE   READINESS GATES
db-6d8f7c7b9c-57t6w   1/1     Running   0          34s   10.244.2.8   desktop-worker2   <none>           <none>
curl -s http://localhost:8080/api/complaints

```
