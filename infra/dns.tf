# Registros de DNS do site no Cloudflare. Os demais registros da zona
# ficam fora daqui e o Terraform não mexe neles.

# Site: proxy do Cloudflare ligado, o que esconde o IP de origem.
locals {
  web = {
    raiz     = "caiob.com.br"
    www      = "www.caiob.com.br"
    servicos = "servicos.caiob.com.br"
    links    = "links.caiob.com.br"
  }
}

resource "cloudflare_dns_record" "web" {
  for_each = local.web

  zone_id = var.zone_id
  name    = each.value
  type    = "A"
  content = var.origin_ip
  proxied = true
  ttl     = 1
}

# E-mail de contato (caio@caiob.com.br) pelo Cloudflare Email Routing.
locals {
  mx = {
    route1 = 26
    route2 = 38
    route3 = 25
  }
}

resource "cloudflare_dns_record" "mx" {
  for_each = local.mx

  zone_id  = var.zone_id
  name     = "caiob.com.br"
  type     = "MX"
  content  = "${each.key}.mx.cloudflare.net"
  priority = each.value
  ttl      = 1
}

resource "cloudflare_dns_record" "spf" {
  zone_id = var.zone_id
  name    = "caiob.com.br"
  type    = "TXT"
  content = "\"v=spf1 include:_spf.mx.cloudflare.net ~all\""
  ttl     = 1
}

resource "cloudflare_dns_record" "dkim" {
  zone_id = var.zone_id
  name    = "cf2024-1._domainkey.caiob.com.br"
  type    = "TXT"
  content = "\"v=DKIM1; h=sha256; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAiweykoi+o48IOGuP7GR3X0MOExCUDY/BCRHoWBnh3rChl7WhdyCxW3jgq1daEjPPqoi7sJvdg5hEQVsgVRQP4DcnQDVjGMbASQtrY4WmB1VebF+RPJB2ECPsEDTpeiI5ZyUAwJaVX7r6bznU67g7LvFq35yIo4sdlmtZGV+i0H4cpYH9+3JJ78k\" \"m4KXwaf9xUJCWF6nxeD+qG6Fyruw1Qlbds2r85U9dkNDVAS3gioCvELryh1TxKGiVTkg4wqHTyHfWsp7KD3WQHYJn0RyfJJu6YEmL77zonn7p2SRMvTMP3ZEXibnC9gz3nnhR6wcYL8Q7zXypKTMD58bTixDSJwIDAQAB\""
  ttl     = 1
}

resource "cloudflare_dns_record" "dmarc" {
  zone_id = var.zone_id
  name    = "_dmarc.caiob.com.br"
  type    = "TXT"
  content = "\"v=DMARC1; p=none;\""
  ttl     = 1
}
