# AWS ECR demo

## Create ECR

```bash
aws ecr create-repository --repository-name <repo_name> --region <region_name>
```

## Validate ECR

```bash
ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <repo_url>
```

## Build Docker

```bash
docker build -t demo-repo .
```

## Tag image

```bash
docker tag demo-repo:<version_name> <repo_url>:<version_name>
```

### Push Image To ECR

```bash
docker push <repo_url>/<version_name>
```
