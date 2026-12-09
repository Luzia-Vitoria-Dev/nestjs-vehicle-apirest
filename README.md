# 🚗 Nest.js Vehicle API REST

API REST de veículos desenvolvida em **Nest.js** e **TypeScript**, estruturada para explorar a arquitetura modular do framework e o ciclo de vida das requisições HTTP com **Guards**, **Decorators** customizados e de composição, **Pipes**, **Interceptors**, **RxJS** e **Exception Layer / Exception Filters**.

## ✨ Funcionalidades e Recursos Implementados

- **Gerenciamento de Rotas e Camada de Serviço (`VehicleController` & `VehicleService`):**
  - Endpoints em `/api/v1/vehicle` cobrindo `GET` (listagem, busca por `:id` e múltiplos parâmetros `:brand/:doors/seats/:seats`), `POST` (cadastro com upload de imagem via `multipart/form-data`), `PATCH` (atualização parcial), `PUT` (substituição por `:id`) e `DELETE` (remoção por `:id`).
  - Separação de responsabilidades delegando regras e consultas para o provider injetável `VehicleService`.
- **Autorização e Guards (`AuthGuard` & `UserRole`):**
  - Implementação de `AuthGuard` com `CanActivate` e leitura de metadados via `Reflector` (`context.getHandler()`).
  - Registro global via `app.useGlobalGuards(app.get(AuthGuard))` no contêiner de Injeção de Dependência e proteção explícita contra rotas sem metadados definidos (`typeof roles === 'undefined'`).
- **Decorators Customizados e de Composição:**
  - `@Roles(...)` para definir papéis (`UserRole.PUBLIC`, `UserRole.ADMIN`) nos manipuladores.
  - `@GetId()` criado com `createParamDecorator` e `ExecutionContext` para extrair `id` priorizando `body`, `query` e `params`.
  - `@DeleteDecorator()` criado com `applyDecorators(...)` agrupando `@Delete(':id')`, `@Roles(UserRole.PUBLIC)` e `@HttpCode(HttpStatus.NO_CONTENT)`.
- **Validação e Transformação (`Pipes`):**
  - Uso de `ValidationPipe` global (`transform`, `whitelist`, `forbidNonWhitelisted`), `ParseIntPipe`, além de pipes customizados para formatação de moeda (`CurrencyPipe`), conversão para maiúsculas (`UppercasePipe`) e validação de arquivos (`FileValidationPipe`).
- **Interceptores e RxJS (`Interceptors` & `catchError`):**
  - Interceptores globais e de rota para logging, remoção de cabeçalhos inseguros, filtragem de campos na resposta e controle de tempo limite (`MaxExecutionTimeInterceptor`) utilizando `timeout` e `catchError` do **RxJS**.
- **Camada de Exceções e Filtros (`Exception Layer` & `Exception Filters`):**
  - Uso de exceções HTTP nativas (`BadRequestException`, `NotFoundException`, `InternalServerErrorException`), exceção HTTP customizada (`TooManyRequestsHttpException` com status `429`) e erro de domínio (`RecordNotFoundError` estendendo `Error`).
  - Filtros de exceção em escopo de rota e global (`ServiceErrorToHttpExceptionFilter` e `ErrorDetailFilter` com suporte a `showStack`, `timestamp`, `path` e status HTTP dinâmico).

## 🛠️ Tecnologias Utilizadas

- **Framework & Linguagem:** Nest.js + TypeScript + Node.js
- **Programação Reativa:** RxJS (`timeout`, `catchError`, `Observable`)
- **Validação & Upload:** Class-validator / `ValidationPipe`, `Multer` (`FileInterceptor`)
- **Testes de Endpoints:** Coleção de requisições HTTP em `clientapirest/vehicle.http`
- **Organização e Versionamento:** Git com fluxo por branches temáticas e commits no padrão Gitmoji + Conventional Commits

## 🚀 Como Executar o Projeto

### 1. Pré-requisitos

- **Node.js** (versão 20+ recomendada) e **npm** instalados.
- **Git** instalado para clonar o repositório e acompanhar o histórico de branches.

### 2. Instalação e Execução

```bash
# Clone o repositório
git clone [https://github.com/Luzia-Vitoria-Dev/nestjs-vehicle-apirest.git](https://github.com/Luzia-Vitoria-Dev/nestjs-vehicle-apirest.git)

# Acesse a pasta do projeto
cd nestjs-vehicle-apirest

# Instale as dependências
npm install

# Inicie a aplicação em modo de desenvolvimento (watch)
npm run start:dev
```
