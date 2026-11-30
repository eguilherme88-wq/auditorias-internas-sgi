# Auditorias Internas SGI

Sistema web, em um único arquivo HTML, para planejar, executar e acompanhar auditorias internas de sistemas de gestão integrados:

- **ISO 9001** – Qualidade
- **ISO 14001** – Meio ambiente
- **ISO 45001** – Saúde e segurança ocupacional
- **ISO 37001** – Antissuborno

© 2026 Partner Sistemas Modulares. Todos os direitos reservados.

## Como usar

**Endereço do aplicativo:** https://eguilherme88-wq.github.io/auditorias-internas-sgi/

No primeiro acesso, cadastre o usuário **administrador**.

### Instalar como aplicativo

Clique em **Instalar app** no canto superior direito do sistema.

| Dispositivo | Como instalar |
|---|---|
| Windows e Linux | Chrome ou Edge: botão **Instalar app** (ou ícone de instalar na barra de endereço) |
| Android | Chrome: botão **Instalar app** (ou menu ⋮ → Instalar app) |
| iPhone e iPad | Safari: Compartilhar → **Adicionar à Tela de Início** |

O app instalado se chama **Auditorias SGI**, abre em janela própria e funciona sem internet (exceto o botão *Baixar PDF*).
Ele tem identidade, escopo (`/auditorias-internas-sgi/`), cache (`partner-audsgi-*`) e dados (`partner-audsgi:*`) próprios, então não conflita com outros sistemas publicados no mesmo domínio.

Também é possível baixar o `index.html` e abrir direto no navegador, sem instalação. Os dados ficam salvos no navegador do computador onde o sistema foi aberto. Use **Configurações → Backup** para guardar uma cópia ou levar os dados para outro computador.

## Funcionalidades

| Módulo | O que faz |
|---|---|
| **Painel** | Aprovações pendentes do usuário, próxima auditoria, NCs abertas, desempenho por processo (C/NC/OBS, % de conformidade, tendência, NCs abertas), NCs recorrentes |
| **Planejamento** | Programa anual; normas, requisitos a auditar, processos, auditor líder, equipe, auditados e roteiro com horários, auditor líder e acompanhantes por item |
| **Calendário** | Visão mensal com os horários e áreas do roteiro; clique para ver o que será auditado e a equipe |
| **Executar auditoria** | Por processo do roteiro: o auditor escolhe o processo e registra C / NC / OBS / N/A com evidências; a visão geral consolida os processos (o pior resultado prevalece); histórico do requisito em auditorias anteriores |
| **Notificar auditores** | E-mail pronto (Gmail ou programa de e-mail) com os processos, horários, auditado e link direto para o processo, e convite de agenda (.ics) com aviso 1 hora antes |
| **Histórico e NCs** | Constatações de todas as auditorias, ação corretiva, situação aberta/encerrada e matriz por requisito |
| **Checklist** | Catálogo de cláusulas das quatro normas (normas, tema e contexto preenchidos ao escolher a cláusula) |
| **Cadastros** | Processos (responsável, área, normas) e auditores (cargo, processo de origem, qualificação, formação) |
| **Plano de auditoria** | Visualização em A4, impressão e PDF com logomarca da empresa |
| **Configurações** | Usuários, matriz de acesso, logomarca, backup e restauração |

## Reunião de abertura e assinatura digital

No planejamento (etapa **Reunião de abertura**), o auditor líder define os participantes (sugeridos a partir do auditor líder, auditores e auditados do roteiro, com possibilidade de incluir outros).
Cada participante entra com o **próprio usuário**, revisa o plano e confirma a aprovação (aceite eletrônico com usuário, data e hora). O aviso de aprovação pendente aparece no **Painel**.
A **execução da auditoria só é liberada após todas as aprovações**, que aparecem no plano de auditoria (visualização, impressão e PDF) como evidência da reunião de abertura.
Se o plano for alterado depois da aprovação, isso fica indicado. O administrador pode liberar a execução sem todas as aprovações, com justificativa registrada.

## Notificação dos auditores

Em **Executar auditoria → Notificar auditores**, o sistema prepara para cada auditor (líder e acompanhantes do roteiro):

- **E-mail** com data, horário, processo, auditado, função e o link `…#exec-<auditoria>-<processo>`, que abre o portal direto no processo;
- **Convite de agenda (.ics)** com alarme 1 hora antes, para o auditor ser avisado no dia.

O envio é feito pelo e-mail de quem planeja (o sistema não tem servidor de e-mail). O endereço do portal usado nos links é definido em **Configurações → Portal dos auditores**.

## Níveis de acesso

| Funcionalidade | Administrador | Master (padrão) | Usuário (padrão) |
|---|:-:|:-:|:-:|
| Consultar painel, calendário e histórico | ✓ | ✓ | ✓ |
| Planejar auditorias | ✓ | ✓ | |
| Executar auditorias | ✓ | ✓ | ✓ |
| Tratar não conformidades | ✓ | ✓ | |
| Editar checklist | ✓ | ✓ | |
| Cadastros | ✓ | ✓ | |
| Relatórios e PDF | ✓ | ✓ | ✓ |
| Logomarca dos relatórios | ✓ | ✓ | |
| Backup e dados | ✓ | ✓ | |
| Usuários e matriz de acesso | ✓ | | |

O administrador ajusta as permissões de Master e Usuário em **Configurações → Matriz de acesso**.

## Observações importantes

- **Segurança:** o login controla o uso pela interface. Os dados e as senhas (guardadas como hash SHA-256 com salt) ficam no próprio navegador ou arquivo, então quem tiver acesso ao arquivo ou a um backup consegue ler os dados. Não use para informações sigilosas sem uma camada de servidor.
- **PDF:** o botão *Baixar PDF* carrega a biblioteca jsPDF de uma CDN, por isso precisa de internet. A visualização e o botão *Imprimir* funcionam sem internet.
- **Normas:** os textos de contexto e de "o que verificar" são resumos de apoio ao auditor e não substituem o texto oficial das normas. Confira a numeração das cláusulas com as edições vigentes (por exemplo, ISO 9001:2026).

## Estrutura

```
index.html             Sistema completo (HTML, CSS e JavaScript em um único arquivo)
manifest.webmanifest   Dados do aplicativo instalável (nome, ícones, escopo)
sw.js                  Service worker: funcionamento offline, restrito ao escopo do app
icons/                 Ícones do aplicativo
README.md              Este documento
LICENSE                Termos de uso
```
