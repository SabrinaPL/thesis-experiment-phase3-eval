FROM ubuntu:24.04

ARG TERRAFORM_VERSION=1.9.8

ENV DEBIAN_FRONTEND=noninteractive

# Base dependencies
# Should we also include ca-certificates? It is often needed for curl to work properly, especially when fetching from HTTPS sources.
# And git, which is often needed for ansible to fetch roles and collections from git repositories.
# And openssh-client, which is often needed for ansible to connect to remote hosts via SSH? 
RUN apt-get update -qq && apt-get install -y --no-install-recommends \
    ca-certificates \
    curl \
    unzip \
    gnupg \
    software-properties-common \
    python3 \
    python3-pip \
    nodejs \
    git \
    openssh-client \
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

# Verify installations?
# RUN terraform --version && \
#     ansible --version && \
#     ansible-lint --version && \
#     checkov --version