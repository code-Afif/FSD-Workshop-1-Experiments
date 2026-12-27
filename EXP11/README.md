# Experiment 11: Dockerizing a Node.js and MongoDB Application

## Build Docker Image
```powershell
docker build -t fsd-student-api .
```

## Run Container (Passing Environment Variables at Runtime)
For local MongoDB running on the host machine (Windows/macOS Docker Desktop):
```powershell
docker run -d --name student-api -p 3000:3000 -e PORT=3000 -e MONGODB_URI="mongodb://host.docker.internal:27017/studentDB" fsd-student-api
```
*(Or pass your MongoDB Atlas URI in `-e MONGODB_URI="..."`.)*

## Verify Container & Logs
```powershell
docker ps
docker logs student-api
```
Open `http://localhost:3000/` (displays `Student API is running`) and test `http://localhost:3000/students`.

## Stop and Remove Container
```powershell
docker stop student-api
docker rm student-api
```
