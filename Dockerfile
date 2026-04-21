FROM ubuntu:24.04

ARG TERRAFORM_VERSION=1.9.8

ENV DEBIAN_FRONTEND=noninteractive

# Base dependencies
RUN apt-get update -qq && apt-get install -y --no-install-recommends \
    curl unzip gnupg software-properties-common python3 python3-pip \
    && rm -rf /var/lib/apt/lists/*

# Terraform
RUN curl -fsSL "https://releases.hashicorp.com/terraform/${TERRAFORM_VERSION}/terraform_${TERRAFORM_VERSION}_linux_amd64.zip" \
    -o terraform.zip \
    && unzip terraform.zip -d /usr/local/bin \
    && rm terraform.zip

# Ansible + ansible-lint + checkov
RUN pip3 install --no-cache-dir --break-system-packages \
    ansible==11.4.0 \
    ansible-lint==25.1.3 \
    checkov==3.2.342