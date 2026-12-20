## Deploy a Kubernetes cluster with logger
1) Have k3d and docker desktop installed to your system
2) Create our very own Kubernetes cluster with k3d by single command:
```
k3d cluster create -a 2
```
3) Deploy logger to the cluster with commands:
```
kubectl create deployment logger --image=anssiketomaki/logger
```
