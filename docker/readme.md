## ⚠ Use Command Prompt (CMD), NOT PowerShell

All commands in this project are written for **Windows Command Prompt (CMD)**.
PowerShell uses different quoting rules and may cause errors.

# ✅ Windows CMD Instructions — Docker Project

## Start the project

Open **Command Prompt (CMD)** in the `/docker` folder and run:

```cmd
docker-compose build && docker-compose up -d
```

---

## Stop and remove the containers

```cmd
docker-compose down
```

---

## Enter the PHP server interactive terminal

```cmd
docker exec -it docker-server-web-1 /bin/bash
```

---

## Exit the interactive terminal

```cmd
exit
```

---

## List all containers (running or stopped)

```cmd
docker container list -a
```

---

## View logs for a container

Replace `<container_id>` with the container ID from the list command above.

```cmd
docker logs <container_id>
```

---

## Test a GET request to the Node service

(from inside the PHP container terminal)

```cmd
curl http://localhost/node
```

---

## Test a POST login request to the Node service

(from inside the PHP container terminal)

```cmd
curl -X POST http://localhost/node/login ^
 -H "Content-Type: application/json" ^
 -d "{\"username\":\"user1\",\"password\":\"12345\"}"
```

---

## View the React application in your browser

Open:

```
http://localhost:3000
```




