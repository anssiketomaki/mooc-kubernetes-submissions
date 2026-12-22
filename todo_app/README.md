## Deploy a Kubernetes cluster with todo app
1) Have k3d and docker desktop installed to your system
2) Have a Kubernetes cluster running, that you created with the command:
```
k3d cluster create -a 2
```
3) Deploy the todo-app to the cluster with command:
```
kubectl apply -f manifests/deployment.yaml
```
4) verify it running in the cluster:
```
kubectl get pods -l app=todo-app
kubectl logs -f <todo-app-containername>
```
(testing the todo-app working in the cluster requires port-forwarding)

---
5) If you had a manually deployed "todo-app" running in the cluster, delete it with
```
kubectl delete deployment todo-app
```
