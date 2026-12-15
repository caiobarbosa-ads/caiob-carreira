// Texto do site nos dois idiomas, tirado dos currículos em public/.
// Mudou o currículo? Mude aqui também, para os dois dizerem a mesma coisa.

export type Lang = 'pt' | 'en'

type Job = { role: string; company: string; period: string; place: string; points: string[] }
type Project = { name: string; text: string; repo: string }

export type Content = {
  htmlLang: string
  ogLocale: string
  path: string
  title: string
  description: string
  nav: { experience: string; projects: string; skills: string; education: string; contact: string }
  switchLabel: string
  hero: {
    place: string
    role: string
    focus: string
    summary: string
    resume: string
    resumeFile: string
  }
  experience: { title: string; jobs: Job[]; earlier: string }
  projects: { title: string; intro: string; items: Project[]; open: string }
  skills: { title: string; groups: [string, string[]][] }
  education: {
    title: string
    degree: string
    school: string
    certTitle: string
    cert: string
    certSchool: string
    langTitle: string
    langs: string[]
  }
  contact: { title: string; text: string; email: string }
  footer: { services: string; source: string }
  ogLines: [string, string]
}

const repo = (name: string) => `https://github.com/caiobarbosa-ads/${name}`

export const content: Record<Lang, Content> = {
  pt: {
    htmlLang: 'pt-BR',
    ogLocale: 'pt_BR',
    path: '/',
    title: 'Caio Barbosa | DevOps & Cloud Engineer',
    description:
      'DevOps & Cloud Engineer em Goiânia. Infraestrutura, confiabilidade e automação: servidores Linux em nuvem, containers, CI/CD, backup, monitoramento, segurança e custo.',
    nav: {
      experience: 'Experiência',
      projects: 'Projetos',
      skills: 'Competências',
      education: 'Formação',
      contact: 'Contato',
    },
    switchLabel: 'Idioma',
    hero: {
      place: 'Goiânia, Brasil',
      role: 'DevOps & Cloud Engineer',
      focus: 'Infraestrutura · SRE · Platform Engineering',
      summary:
        'Foco em infraestrutura, confiabilidade e automação. Opero em produção sistemas usados por empresas no dia a dia: servidores Linux em nuvem, containers, pipelines de CI/CD, backup, monitoramento, segurança e custo. Também crio sistemas sob medida para clientes e ferramentas próprias para a operação, cuidando de tudo até a produção.',
      resume: 'Baixar currículo',
      resumeFile: '/caio-barbosa-curriculo.pdf',
    },
    experience: {
      title: 'Experiência',
      jobs: [
        {
          role: 'DevOps Júnior',
          company: 'CP Marketing Digital e Podcast',
          period: 'nov/2025 – atual',
          place: 'Goiânia, GO',
          points: [
            'Responsável pela infraestrutura e pela operação em produção dos sistemas da empresa e de clientes, como plataformas de atendimento com CRM e de ensino on-line.',
            'Administração de servidores Linux em nuvem, com padronização, segurança e atualizações.',
            'Migração de sistemas em produção para uma arquitetura em containers mais simples, estável e econômica, quase sem tempo fora do ar.',
            'Pipelines de CI/CD com testes automatizados e validação antes de cada deploy.',
            'Backup automatizado com verificação de integridade e testes de restauração.',
            'Monitoramento de disponibilidade com alertas e resposta a incidentes com análise de causa raiz.',
            'Segurança de infraestrutura e aplicações (firewall, isolamento de dados, gestão de segredos, controle de acesso), controle de custos em nuvem e documentação da operação.',
          ],
        },
        {
          role: 'Engenheiro de Infraestrutura',
          company: 'Autônomo',
          period: 'jan/2023 – atual',
          place: 'Remoto',
          points: [
            'Crio e opero sistemas web e mobile para empresas, da concepção à infraestrutura em produção: servidor em nuvem, containers, banco de dados, deploy, domínio e backup.',
            'Sistemas de gestão empresarial, propostas comerciais com IA e aplicativo publicado na App Store com build automatizado.',
          ],
        },
      ],
      earlier:
        'Outras experiências profissionais desde 2020. O histórico completo está no currículo.',
    },
    projects: {
      title: 'Projetos open source',
      intro: 'Ferramentas que eu escrevi para problemas reais de operação. Código aberto no GitHub.',
      open: 'Ver no GitHub',
      items: [
        {
          name: 'vps-tui',
          text: 'Painel no terminal para monitorar vários servidores Linux por SSH, sem instalar nada neles: recursos, containers Docker e logs ao vivo. Publicado no crates.io, com binários para Linux, macOS e Windows gerados no CI.',
          repo: repo('vps-tui'),
        },
        {
          name: 'Cofre de Backups',
          text: 'Cofre auto-hospedado que recebe os backups de vários sistemas, verifica a integridade por sha256, mantém os últimos N de cada um sem deixar que um backup corrompido apague os bons e alerta quando um backup atrasa ou chega corrompido. Upload em partes que retoma de onde parou.',
          repo: repo('cofre-backups-publico'),
        },
        {
          name: 'Hipocampo',
          text: 'Memória de longo prazo compartilhada entre agentes de IA via MCP, com busca híbrida (pgvector) e painel web. Teste de qualidade da busca no CI com 97% de acerto.',
          repo: repo('hipocampo'),
        },
      ],
    },
    skills: {
      title: 'Competências',
      groups: [
        ['Cloud', ['AWS', 'Oracle Cloud (OCI)', 'Google Cloud (GCP)', 'Cloudflare']],
        ['Containers e orquestração', ['Docker', 'Docker Compose', 'Kubernetes', 'Helm']],
        ['IaC e automação', ['Terraform', 'Ansible', 'GitHub Actions (CI/CD)', 'Bash', 'Python']],
        ['Observabilidade e SRE', ['Prometheus', 'Grafana', 'SLI/SLO', 'Resposta a incidentes', 'Pós-mortem']],
        ['Linux e redes', ['Ubuntu', 'systemd', 'TCP/IP', 'DNS', 'TLS', 'Firewall', 'Proxy reverso (Caddy)']],
        ['Segurança e custos', ['Hardening de servidores', 'fail2ban', 'IAM com menor privilégio', 'Gestão de segredos', 'FinOps']],
        ['Dados', ['PostgreSQL', 'Redis', 'Backup e restauração']],
      ],
    },
    education: {
      title: 'Formação',
      degree: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
      school: 'Centro Universitário ETEP · 2024 – 2026',
      certTitle: 'Certificação',
      cert: 'Lógica de Programação',
      certSchool: 'SENAI · 2021',
      langTitle: 'Idiomas',
      langs: ['Português: nativo', 'Inglês: básico'],
    },
    contact: {
      title: 'Vamos conversar.',
      text: 'Para oportunidades, projetos de infraestrutura ou uma troca de ideias, escreva para o meu e-mail ou me chame no LinkedIn.',
      email: 'Enviar e-mail',
    },
    footer: { services: 'Sites, sistemas e apps sob medida', source: 'Código-fonte deste site' },
    ogLines: ['Infraestrutura · SRE', 'Platform Engineering'],
  },

  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    path: '/en',
    title: 'Caio Barbosa | DevOps & Cloud Engineer',
    description:
      'DevOps & Cloud Engineer based in Brazil. Infrastructure, reliability and automation: cloud Linux servers, containers, CI/CD, backups, monitoring, security and cost.',
    nav: {
      experience: 'Experience',
      projects: 'Projects',
      skills: 'Skills',
      education: 'Education',
      contact: 'Contact',
    },
    switchLabel: 'Language',
    hero: {
      place: 'Goiânia, Brazil',
      role: 'DevOps & Cloud Engineer',
      focus: 'Infrastructure · SRE · Platform Engineering',
      summary:
        'Focused on infrastructure, reliability and automation. I run production systems that businesses use every day: cloud Linux servers, containers, CI/CD pipelines, backups, monitoring, security and cost. I also build custom systems for clients and my own operations tools, taking care of everything up to production.',
      resume: 'Download resume',
      resumeFile: '/caio-barbosa-resume.pdf',
    },
    experience: {
      title: 'Experience',
      jobs: [
        {
          role: 'Junior DevOps Engineer',
          company: 'CP Marketing Digital e Podcast',
          period: 'Nov 2025 – present',
          place: 'Goiânia, Brazil',
          points: [
            "Responsible for the infrastructure and production operations of the company's and clients' systems, such as customer service platforms with CRM and online learning platforms.",
            'Cloud Linux server administration, with standardization, security hardening and updates.',
            'Migrated production systems to a simpler, more stable and cost-effective container architecture, with almost no downtime.',
            'CI/CD pipelines with automated tests and validation before every deploy.',
            'Automated backups with integrity checks and restore tests.',
            'Uptime monitoring with alerts, and incident response with root cause analysis.',
            'Infrastructure and application security (firewall, data isolation, secrets management, access control), cloud cost control and operational documentation.',
          ],
        },
        {
          role: 'Infrastructure Engineer',
          company: 'Self-employed',
          period: 'Jan 2023 – present',
          place: 'Remote',
          points: [
            'I build and run web and mobile systems for businesses, from concept to production infrastructure: cloud server, containers, database, deployment, domain and backup.',
            'Business management systems, AI-powered sales proposals and an App Store app with automated builds.',
          ],
        },
      ],
      earlier: 'Earlier professional experience since 2020. Full history in the resume.',
    },
    projects: {
      title: 'Open source projects',
      intro: 'Tools I wrote for real operations problems. Source code on GitHub.',
      open: 'View on GitHub',
      items: [
        {
          name: 'vps-tui',
          text: 'Terminal dashboard to monitor many Linux servers over SSH with nothing installed on them: resources, Docker containers and live logs. Published on crates.io, with Linux, macOS and Windows binaries built in CI.',
          repo: repo('vps-tui'),
        },
        {
          name: 'Cofre de Backups',
          text: 'Self-hosted backup vault that receives backups from many systems, checks integrity with sha256, keeps the last N of each without letting a corrupted backup replace the good ones, and alerts when a backup is late or corrupted. Resumable chunked uploads.',
          repo: repo('cofre-backups-publico'),
        },
        {
          name: 'Hipocampo',
          text: 'Shared long-term memory for AI agents over MCP, with hybrid search (pgvector) and a web dashboard. Search quality test in CI with 97% accuracy.',
          repo: repo('hipocampo'),
        },
      ],
    },
    skills: {
      title: 'Skills',
      groups: [
        ['Cloud', ['AWS', 'Oracle Cloud (OCI)', 'Google Cloud (GCP)', 'Cloudflare']],
        ['Containers and orchestration', ['Docker', 'Docker Compose', 'Kubernetes', 'Helm']],
        ['IaC and automation', ['Terraform', 'Ansible', 'GitHub Actions (CI/CD)', 'Bash', 'Python']],
        ['Observability and SRE', ['Prometheus', 'Grafana', 'SLI/SLO', 'Incident response', 'Postmortems']],
        ['Linux and networking', ['Ubuntu', 'systemd', 'TCP/IP', 'DNS', 'TLS', 'Firewall', 'Reverse proxy (Caddy)']],
        ['Security and cost', ['Server hardening', 'fail2ban', 'Least-privilege IAM', 'Secrets management', 'FinOps']],
        ['Data', ['PostgreSQL', 'Redis', 'Backup and restore']],
      ],
    },
    education: {
      title: 'Education',
      degree: 'Associate Degree in Systems Analysis and Development',
      school: 'Centro Universitário ETEP · 2024 – 2026',
      certTitle: 'Certification',
      cert: 'Programming Logic',
      certSchool: 'SENAI · 2021',
      langTitle: 'Languages',
      langs: ['Portuguese: native', 'English: basic'],
    },
    contact: {
      title: "Let's talk.",
      text: 'For opportunities, infrastructure projects or just to exchange ideas, send me an email or reach out on LinkedIn.',
      email: 'Send email',
    },
    footer: { services: 'Custom websites, systems and apps (in Portuguese)', source: 'Source code of this site' },
    ogLines: ['Infrastructure · SRE', 'Platform Engineering'],
  },
}
