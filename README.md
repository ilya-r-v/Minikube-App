# Minikube App

Проект для изучения оркестрации контейнеров с помощью Kubernetes и Minikube.

Приложение — Node.js/Express-сервер, который показывает имя пода, обслуживающего запрос. При нескольких репликах hostname меняется при каждом обновлении страницы — так наглядно видна балансировка нагрузки.

---

## Структура проекта

```
minikube-project/
├── app/
│   ├── server.js
│   └── package.json
├── k8s/
│   ├── deployment.yaml
│   ├── deployment-v2.yaml
│   ├── service.yaml
│   └── ingress.yaml
├── Dockerfile
└── README.md
```

---

## 1. Запуск

### 1. Запустить Minikube

```bash
minikube start --driver=docker
```

Проверить, что кластер работает:

```bash
minikube status
kubectl get nodes
```

---

### 2. Переключить Docker на реестр Minikube

```bash
# Linux / macOS
eval $(minikube docker-env)
```

---

### 3. Собрать Docker-образ

```bash
docker build -t demo-app:v1 .
```

---

### 4. Задеплоить в Kubernetes

```bash
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
---

### 5. Открыть приложение в браузере

```bash
minikube service demo-app-service --url
```

```bash
minikube service demo-app-service
```

---

## 3. Проверка балансировки нагрузки

Запускать несколько раз подряд — в поле `pod` будут меняться имена:

```bash
# Через curl (10 запросов)
for i in $(seq 1 10); do curl -s $(minikube service demo-app-service --url)/api | python3 -m json.tool; done
```

---

## 4. Масштабирование

```bash
# Увеличить до 5 реплик
kubectl scale deployment demo-app --replicas=5

# Уменьшить до 1
kubectl scale deployment demo-app --replicas=1

# Посмотреть текущее состояние
kubectl get pods
kubectl get deployment demo-app
```

Подробная информация о деплойменте:

```bash
kubectl describe deployment demo-app
```

---

## 5. Обновление (Rolling Update) и откат

### Собрать образ v2

```bash
# Убедиться, что Docker-env Minikube активен
eval $(minikube docker-env)
```

### Применить новый деплоймент

```bash
kubectl apply -f k8s/deployment-v2.yaml
```

Следить за процессом rolling update:

```bash
kubectl rollout status deployment demo-app
```

### Откатить на предыдущую версию

```bash
kubectl rollout undo deployment demo-app
```

Посмотреть историю деплоев:

```bash
kubectl rollout history deployment demo-app
```

Откатить на конкретную ревизию:

```bash
kubectl rollout history deployment demo-app --revision=1
kubectl rollout undo deployment demo-app --to-revision=1
```

---

## 6. Остановка

```bash
# Остановить кластер (сохраняет состояние)
minikube stop

# Полностью удалить кластер
minikube delete
```
