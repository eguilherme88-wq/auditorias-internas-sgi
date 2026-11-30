# Auditorias Internas SGI

Sistema web, em um único arquivo HTML, para planejar, executar e acompanhar auditorias internas de sistemas de gestão integrados:

- **ISO 9001** – Qualidade
- **ISO 14001** – Meio ambiente
- **ISO 45001** – Saúde e segurança ocupacional
- **ISO 37001** – Antissuborno

© 2026 Partner Sistemas Modulares. Todos os direitos reservados.

## Como usar

1. Baixe o arquivo `index.html`.
2. Abra no navegador (Chrome, Edge ou Firefox).
3. No primeiro acesso, cadastre o usuário **administrador**.

Não precisa de servidor nem de instalação. Os dados ficam salvos no navegador do computador onde o sistema foi aberto. Use **Configurações → Backup** para guardar uma cópia ou levar os dados para outro computador.

## Funcionalidades

| Módulo | O que faz |
|---|---|
| **Painel** | Próxima auditoria, auditorias do ano, NCs abertas, conformidade da última auditoria, NCs recorrentes |
| **Planejamento** | Programa anual; normas, requisitos a auditar, processos, auditor líder, equipe, auditados e roteiro com horários, auditor líder e acompanhantes por item |
| **Calendário** | Visão mensal com os horários e áreas do roteiro; clique para ver o que será auditado e a equipe |
| **Executar auditoria** | Checklist por requisito com C / NC / OBS / N/A, evidências e histórico do mesmo requisito em auditorias anteriores |
| **Histórico e NCs** | Constatações de todas as auditorias, ação corretiva, situação aberta/encerrada e matriz por requisito |
| **Checklist** | Catálogo de cláusulas das quatro normas (normas, tema e contexto preenchidos ao escolher a cláusula) |
| **Cadastros** | Processos (responsável, área, normas) e auditores (cargo, processo de origem, qualificação, formação) |
| **Plano de auditoria** | Visualização em A4, impressão e PDF com logomarca da empresa |
| **Configurações** | Usuários, matriz de acesso, logomarca, backup e restauração |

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
index.html   Sistema completo (HTML, CSS e JavaScript em um único arquivo)
README.md    Este documento
LICENSE      Termos de uso
```
