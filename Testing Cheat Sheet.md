# 🧪 Assignment 2 — Testing Cheat Sheet

## 🚀 Start the system

Open **Command Prompt (CMD)** in the `/docker` folder:

```cmd
docker-compose build && docker-compose up -d
```

---

## 🔍 Confirm containers are running

```cmd
docker container list
```

You should see:

* `server-web` (Apache + PHP)
* `server-node` (Node auth service)
* `server-postgres` (database)

---

## 🌐 Open the application

In a browser:

```
http://localhost:3000
```

You should see the Mail App login page.

---

# 🔐 Test Node Authentication (Login)

## CMD command

```cmd
curl -X POST http://localhost:3000/node/login -H "Content-Type: application/json" -d "{\"username\":\"user1\",\"password\":\"12345\"}"
```

### Expected result

A JSON object containing a token:

```json
{ "token": "eyJhbGciOi..." }
```

✔ If you get a token → Node + Apache proxy are working

---

# 📬 Test Mail API (GET)

Copy the token from the login step.

```cmd
curl http://localhost:3000/api/mail/ -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Expected result

* JSON array of mail
* Regular users → only their mail
* Admin → all mail

---

# ✉️ Test Mail Creation (POST)

```cmd
curl -X POST http://localhost:3000/api/mail/ -H "Content-Type: application/json" -H "Authorization: Bearer YOUR_TOKEN_HERE" -d "{\"name\":\"Test\",\"message\":\"Hello world\"}"
```

Then run the GET again to confirm it was saved.

---

# 🖥️ Test Through the UI (Important)

## Login tests

| Account       | Expected behavior                    |
| ------------- | ------------------------------------ |
| user1 / 12345 | Login succeeds, sees only their mail |
| user2 / 34567 | Sees only their mail                 |
| admin1 / 333  | Sees ALL mail                        |

---

## Create Mail

After login:

1. Enter Name and Message
2. Click Send

Expected:

* Mail appears in list
* Persists after logout/login
* Visible according to RBAC rules

---

# 🧹 Stop the system

```cmd
docker-compose down
```

---

# 🧯 Student Troubleshooting Guide

## ❌ Login returns no token

**Possible causes**

* Wrong credentials
* users.txt format incorrect
* Node container not running

**Fix**

* Check users.txt format:
  `username,password,userId,role`
* Restart containers

---

## ❌ 401 Unauthorized when calling /api/mail/

**Most common issue**

JWT secret mismatch between Node and PHP.

**Fix**

Make sure the secret string is identical in:

* `/node/index.js`
* `/classes/Application/Verifier.class.php`

---

## ❌ Login works but Mail API fails

Likely causes:

* Authorization header not sent
* Apache not forwarding header
* Token missing “Bearer ” prefix

Correct header format:

```
Authorization: Bearer <token>
```

---

## ❌ “Could not connect to server”

You forgot the port.

Use:

```
http://localhost:3000
```

NOT just `localhost`.

---

## ❌ Refresh logs you out

This is normal.

The React client stores the token in memory only, not in localStorage.

---

## ❌ Changes don’t take effect

Docker containers may need rebuilding.

Run:

```cmd
docker-compose build && docker-compose up -d
```

---

## ❌ Curl commands don’t work in PowerShell

Use **Command Prompt (CMD)** instead.