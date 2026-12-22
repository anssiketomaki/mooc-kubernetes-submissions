## Deploy a Kubernetes cluster with logger
1) Have k3d and docker desktop installed to your system
2) Have a Kubernetes cluster running with k3d on terminal:
```
k3d cluster create -a 2
```
3) Deploy logger-dep to the cluster with command:
```
kubectl apply -f manifests/deployment.yaml
```
4) You can check the manifest rollout with
```
kubectl rollout status deployment/logger-dep
```

5) If you had a manually deployed "logger" running in the cluster, delete it with
```
kubectl delete deployment logger
```

---
#### View log output:
Find logger-dep pod name and find logs with it, e.g.:
```
kubectl get pods
kubectl logs -f logger-dep-XXXXXXX-XXXX
```
