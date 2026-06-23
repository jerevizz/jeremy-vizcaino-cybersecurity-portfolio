---
title: "Enterprise SOC Home Lab"
description: "An enterprise-inspired home lab combining segmented network infrastructure, Active Directory, endpoint telemetry, network IDS, centralized monitoring, and security automation."
date: 2026-06-20
featured: true
tags: ["Wazuh", "OPNsense", "Suricata", "Sysmon", "Active Directory"]
---

## Executive Summary

I built the Enterprise SOC Home Lab to develop cybersecurity and Network Engineering skills on infrastructure I configure, monitor, test, and troubleshoot directly. The environment combines physical networking equipment, Proxmox virtualization, segmented VLANs, Active Directory, Windows and Linux systems, endpoint telemetry, network intrusion detection, and centralized security monitoring.

Wazuh is the primary SIEM/XDR platform. Sysmon provides detailed Windows endpoint telemetry, while Suricata runs on OPNsense for network intrusion detection. Both telemetry paths are integrated into Wazuh for centralized monitoring and analysis. A dedicated Kali Linux environment supports controlled attack simulation within an isolated VLAN.

## Architecture Overview

<figure class="architecture-figure">
  <img src="/images/projects/soc-home-lab-executive-architecture.png" alt="Executive SOC home lab architecture showing the Internet and modem feeding OPNsense, UniFi switching, Proxmox workloads, wireless infrastructure, Cisco lab switching, and Sysmon and Suricata telemetry flowing into Wazuh." width="2343" height="1426" loading="lazy" decoding="async" />
  <figcaption>Executive view of the currently deployed network, compute, and security telemetry paths.</figcaption>
</figure>

## Technical Architecture

<figure class="architecture-figure">
  <img src="/images/projects/soc-home-lab-technical-deep-dive.png" alt="Technical SOC home lab architecture showing the Core Switch reaching the Upstairs Switch over a MoCA uplink, with the Dell PowerEdge T440, iDRAC, U6+ access point, and Cisco Catalyst CCNA practice switch connected upstairs, alongside VLANs, Wazuh telemetry, detection validation, and future technologies marked as not deployed." width="2026" height="1337" loading="lazy" decoding="async" />
  <figcaption>Technical view of management addressing, VLAN segmentation, workloads, physical network paths, telemetry flow, and the not-yet-deployed roadmap.</figcaption>
</figure>

## Objectives

- Develop practical experience with enterprise-inspired network segmentation and firewall policy.
- Operate Active Directory, Windows Server, Windows 11, and Linux systems in a controlled environment.
- Centralize Sysmon endpoint telemetry and Suricata network alerts in Wazuh.
- Monitor network activity with Suricata on OPNsense.
- Practice controlled attack simulation from an isolated Kali Linux environment.
- Explore repeatable Security Operations and automation with n8n.

## Hardware Overview

- **Dell PowerEdge T440:** primary compute platform for virtualized lab workloads.
- **Intel N100 firewall appliance:** dedicated OPNsense routing and security platform.
- **UniFi Switch Lite infrastructure:** switching and VLAN connectivity.
- **Cisco Catalyst switching:** physical platform used for CCNA studies and practical networking exercises including switching, VLANs, trunking, spanning tree, EtherChannel, routing concepts, and network troubleshooting.
- **UniFi U6 Mesh and U6+:** wireless infrastructure for segmented network access.

## Virtualization Architecture

Proxmox hosts the lab's virtual systems, including Windows Server, Windows 11, Kali Linux, and security workloads. Active Directory provides the lab's Windows identity and domain environment. OPNsense remains on dedicated hardware so routing, firewall policy, and Suricata monitoring are separated from the primary virtualization host.

This design lets me work across server administration, identity, networking, endpoint monitoring, and network security without presenting the environment as a production enterprise deployment.

## VLAN Architecture

| VLAN | Purpose      | Subnet          |
| ---- | ------------ | --------------- |
| 10   | Management   | `10.10.10.0/24` |
| 20   | Servers      | `10.10.20.0/24` |
| 30   | Workstations | `10.10.30.0/24` |
| 40   | Attack       | `10.10.40.0/24` |
| 50   | Home         | `10.10.50.0/24` |
| 60   | Guest        | `10.10.60.0/24` |
| 70   | IoT          | `10.10.70.0/24` |

OPNsense handles inter-VLAN routing and firewall administration. The design separates management, server, workstation, attack, household, guest, and IoT traffic so access policies and troubleshooting can be approached by trust boundary and use case. DHCP, DNS, switching, and wireless connectivity are part of the lab's networking practice.

## Security Tooling

- **Wazuh:** primary SIEM/XDR platform for centralized security monitoring.
- **Sysmon:** deployed on Windows endpoints, with its detailed process and system telemetry integrated into Wazuh.
- **Suricata:** running on OPNsense, with network IDS alerts integrated into Wazuh.
- **Action1:** endpoint management within the lab environment.
- **n8n:** used for security automation initiatives and workflow development.
- **Active Directory:** identity and Windows domain services for administration and security testing.

## Detection & Monitoring Capabilities

Windows endpoints send Sysmon telemetry to Wazuh, and Suricata sends network IDS alerts from OPNsense to the same centralized monitoring platform. The collected data supports investigation of authentication activity, process creation, PowerShell execution, service installation events, broader endpoint activity, and network IDS alerts.

Controlled testing originates from the Kali system on the dedicated attack VLAN. I use that activity to validate detections, identify visibility gaps, and develop Threat Hunting skills by comparing endpoint and network evidence in Wazuh. This is a controlled learning environment rather than enterprise-scale monitoring coverage.

## Attack Simulation Environment

Kali Linux provides the attack simulation platform on VLAN 40. Keeping attack infrastructure on a dedicated VLAN supports controlled testing and reinforces segmentation, routing, firewall, and monitoring concepts. Testing remains limited to systems I own and administer inside the lab.

## Lessons Learned

- VLAN tagging mistakes can prevent clients from reaching the intended DHCP scope, making switch-port configuration an essential part of troubleshooting apparent addressing failures.
- Trunk and access port mismatches require validating the full path between endpoints, switch uplinks, access points, and OPNsense rather than troubleshooting each device in isolation.
- Migrating from Netgear switching to UniFi switching required revalidating VLAN assignments, tagged uplinks, and access-port behavior instead of assuming configurations would translate directly between platforms.
- Running Suricata on OPNsense reduced the need to maintain a separate sensor VM and kept network inspection alongside the firewall and routing configuration.
- Segmentation improves isolation but introduces operational dependencies across VLAN tagging, DHCP, DNS, routing, and firewall policy that must be documented and tested together.
- Combining Sysmon endpoint telemetry with Suricata network alerts provides more investigative context than relying on either telemetry source alone.

## Operational Evidence

The screenshots below document the currently deployed virtualization, network segmentation, switching, intrusion detection, and server hardware. Select an image to open the full-resolution view.

The Wazuh SOC Overview and Network Security dashboards were built from Wazuh alert indexes containing Windows and Sysmon endpoint events, OPNsense firewall events, and Suricata network IDS telemetry. They provide focused views for reviewing alert volume, endpoint activity, network signatures, and the systems generating security events.

<div class="evidence-grid">
  <figure class="evidence-card">
    <a href="/images/soc-home-lab/evidence/proxmox-inventory.png" target="_blank" rel="noopener" aria-label="Open the full-resolution Proxmox virtualization inventory screenshot">
      <img src="/images/soc-home-lab/evidence/proxmox-inventory.png" alt="Proxmox VE inventory showing the T440 node and Active Directory, Windows workstation, SIEM, and Kali virtual machines." width="2551" height="1269" loading="lazy" decoding="async" />
    </a>
    <figcaption>
      <strong>Proxmox Virtualization Inventory</strong>
      <span>Proxmox VE hosting lab workloads including Active Directory, Windows workstation, Kali attack simulation, and Wazuh monitoring systems.</span>
    </figcaption>
  </figure>

  <figure class="evidence-card">
    <a href="/images/soc-home-lab/evidence/opnsense-suricata-alerts.png" target="_blank" rel="noopener" aria-label="Open the full-resolution OPNsense Suricata IDS alerts screenshot">
      <img src="/images/soc-home-lab/evidence/opnsense-suricata-alerts.png" alt="OPNsense Suricata alerts table showing network scan and suspicious DNS alerts on monitored interfaces." width="2556" height="1368" loading="lazy" decoding="async" />
    </a>
    <figcaption>
      <strong>OPNsense Suricata IDS Alerts</strong>
      <span>Suricata running on OPNsense generating IDS alerts from monitored network traffic, including scan and suspicious DNS activity.</span>
    </figcaption>
  </figure>

  <figure class="evidence-card">
    <a href="/images/soc-home-lab/evidence/overview_wazuh_dashboard.png" target="_blank" rel="noopener" aria-label="Open the full-resolution Wazuh SOC Overview dashboard screenshot">
      <img src="/images/soc-home-lab/evidence/overview_wazuh_dashboard.png" alt="Wazuh SOC Overview dashboard displaying alert totals, alerts over time, rule level distribution, top rule descriptions, and top alerting agents." width="2557" height="1348" loading="lazy" decoding="async" />
    </a>
    <figcaption>
      <strong>Wazuh SOC Overview Dashboard</strong>
      <span>Wazuh SOC Overview dashboard showing alert totals, alert timeline, rule level distribution, top rule descriptions, and top alerting agents.</span>
    </figcaption>
  </figure>

  <figure class="evidence-card">
    <a href="/images/soc-home-lab/evidence/suricata_wazuh_dashboard.png" target="_blank" rel="noopener" aria-label="Open the full-resolution Wazuh Network Security dashboard screenshot">
      <img src="/images/soc-home-lab/evidence/suricata_wazuh_dashboard.png" alt="Wazuh Network Security dashboard displaying Suricata alert trends, signatures, source and destination IP addresses, destination ports, severity, and alert categories." width="2554" height="1345" loading="lazy" decoding="async" />
    </a>
    <figcaption>
      <strong>Wazuh Network Security Dashboard</strong>
      <span>Wazuh Network Security dashboard showing Suricata alert trends, top signatures, source/destination IPs, destination ports, severity, and alert categories.</span>
    </figcaption>
  </figure>

  <figure class="evidence-card">
    <a href="/images/soc-home-lab/evidence/unifi-networks-vlans.png" target="_blank" rel="noopener" aria-label="Open the full-resolution UniFi VLAN and wireless segmentation screenshot">
      <img src="/images/soc-home-lab/evidence/unifi-networks-vlans.png" alt="UniFi Network settings showing wireless networks and VLAN mappings for management, home, guest, IoT, workstation, and server networks." width="2551" height="1279" loading="lazy" decoding="async" />
    </a>
    <figcaption>
      <strong>UniFi VLAN and Wireless Segmentation</strong>
      <span>UniFi Network configuration showing segmented wireless and network mappings for management, home, guest, IoT, workstation, and server VLANs.</span>
    </figcaption>
  </figure>

  <figure class="evidence-card">
    <a href="/images/soc-home-lab/evidence/unifi-device-inventory.png" target="_blank" rel="noopener" aria-label="Open the full-resolution UniFi managed device inventory screenshot">
      <img src="/images/soc-home-lab/evidence/unifi-device-inventory.png" alt="UniFi managed device inventory listing two switches, two wireless access points, and a Cloud Key." width="2554" height="1270" loading="lazy" decoding="async" />
    </a>
    <figcaption>
      <strong>UniFi Managed Device Inventory</strong>
      <span>Managed UniFi switching, wireless access points, and Cloud Key infrastructure used for centralized network administration.</span>
    </figcaption>
  </figure>

  <figure class="evidence-card">
    <a href="/images/soc-home-lab/evidence/unifi-core-switch-ports.png" target="_blank" rel="noopener" aria-label="Open the full-resolution UniFi core switch port mapping screenshot">
      <img src="/images/soc-home-lab/evidence/unifi-core-switch-ports.png" alt="UniFi core switch port map showing the upstairs switch uplink, U6 Mesh access point, MagicJack, Cloud Key, and OPNsense uplink." width="2556" height="1347" loading="lazy" decoding="async" />
    </a>
    <figcaption>
      <strong>UniFi Core Switch Port Mapping</strong>
      <span>Core switch port view showing uplinks, PoE devices, Cloud Key connectivity, MagicJack, and OPNsense firewall uplink.</span>
    </figcaption>
  </figure>

  <figure class="evidence-card">
    <a href="/images/soc-home-lab/evidence/unifi-upstairs-switch-ports.png" target="_blank" rel="noopener" aria-label="Open the full-resolution UniFi upstairs switch port mapping screenshot">
      <img src="/images/soc-home-lab/evidence/unifi-upstairs-switch-ports.png" alt="UniFi upstairs switch port map showing Cisco Catalyst, T440 server, U6+ access point, SPAN test port, iDRAC, and MoCA uplink connections." width="2556" height="1353" loading="lazy" decoding="async" />
    </a>
    <figcaption>
      <strong>UniFi Upstairs Switch Port Mapping</strong>
      <span>Upstairs switch port view showing Cisco Catalyst lab switch, Dell PowerEdge T440 server, U6+ access point, iDRAC management, MoCA uplink, and SPAN testing port.</span>
    </figcaption>
  </figure>

  <figure class="evidence-card">
    <a href="/images/soc-home-lab/evidence/idrac-hardware-memory.png" target="_blank" rel="noopener" aria-label="Open the full-resolution Dell iDRAC hardware overview screenshot">
      <img src="/images/soc-home-lab/evidence/idrac-hardware-memory.png" alt="Dell iDRAC memory overview for the PowerEdge T440 showing installed memory capacity and DIMM details." width="2559" height="1266" loading="lazy" decoding="async" />
    </a>
    <figcaption>
      <strong>Dell iDRAC Hardware Overview</strong>
      <span>Dell iDRAC hardware management view showing the PowerEdge T440 platform used as the primary Proxmox compute host.</span>
    </figcaption>
  </figure>
</div>

## Future Improvements

- Add Zeek as a network visibility enhancement.
- Evaluate OpenCTI and MISP for threat intelligence workflows.
- Continue developing n8n security automation workflows.
- Explore Microsoft Sentinel and additional Entra ID and hybrid identity projects.
- Develop Splunk familiarity as an area of future interest.
- Expand documented Detection Engineering and Threat Hunting exercises as the lab evolves.
- Build Active Directory attack-and-defend scenarios.
- Develop Sigma-based detections and validation exercises.
- Publish documented Threat Hunting case studies.
- Add additional automation workflows through n8n.
