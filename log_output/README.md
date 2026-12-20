## Deploy a Kubernetes cluster with logger
1) Have k3d and docker desktop installed to your system
2) Create your very own Kubernetes cluster with k3d on terminal:
```
k3d cluster create -a 2
```
3) Deploy logger to the cluster with a command:
```
kubectl create deployment logger --image=anssiketomaki/logger
```
