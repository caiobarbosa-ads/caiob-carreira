variable "zone_id" {
  description = "ID da zona caiob.com.br no Cloudflare."
  type        = string
}

variable "origin_ip" {
  description = "IP do servidor de origem. Fica fora do repositório: o proxy do Cloudflare o mantém oculto."
  type        = string
}
