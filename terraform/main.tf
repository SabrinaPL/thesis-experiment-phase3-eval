terraform {
  required_version = ">= 1.3.0"

  required_providers {
    openstack = {
      source  = "terraform-provider-openstack/openstack"
      version = "~> 1.54"
    }
  }
}

provider "openstack" {
  auth_url    = "https://openstack.example.com:5000/v3"
  tenant_name = "test-project"
  user_name   = "test-user"
  password    = "test-password"
  region      = "RegionOne"
}

# ── Network ───────────────────────────────────────────────────────────────────

resource "openstack_networking_network_v2" "test_network" {
  name           = "test-network"
  admin_state_up = true
}

resource "openstack_networking_subnet_v2" "test_subnet" {
  name            = "test-subnet"
  network_id      = openstack_networking_network_v2.test_network.id
  cidr            = "192.168.100.0/24"
  ip_version      = 4
  dns_nameservers = ["8.8.8.8", "8.8.4.4"]
}

# ── Security group ────────────────────────────────────────────────────────────

resource "openstack_networking_secgroup_v2" "test_sg" {
  name        = "test-sg"
  description = "Allow SSH and HTTP for test instance"
}

resource "openstack_networking_secgroup_rule_v2" "allow_ssh" {
  direction         = "ingress"
  ethertype         = "IPv4"
  protocol          = "tcp"
  port_range_min    = 22
  port_range_max    = 22
  remote_ip_prefix  = "0.0.0.0/0"
  security_group_id = openstack_networking_secgroup_v2.test_sg.id
}

resource "openstack_networking_secgroup_rule_v2" "allow_http" {
  direction         = "ingress"
  ethertype         = "IPv4"
  protocol          = "tcp"
  port_range_min    = 80
  port_range_max    = 80
  remote_ip_prefix  = "0.0.0.0/0"
  security_group_id = openstack_networking_secgroup_v2.test_sg.id
}

# ── Compute instance ──────────────────────────────────────────────────────────

resource "openstack_compute_instance_v2" "test_vm" {
  name            = "test-vm"
  image_name      = "Ubuntu 22.04"
  flavor_name     = "m1.small"
  key_pair        = "test-keypair"
  security_groups = [openstack_networking_secgroup_v2.test_sg.name]

  network {
    uuid = openstack_networking_network_v2.test_network.id
  }

  metadata = {
    environment = "test"
  }
}
