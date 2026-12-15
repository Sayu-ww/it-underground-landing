# Project General Coding Guidelines for GitHub Copilot

## Architecture Overview

This project follows a layered architecture with strict import rules and clear separation of concerns.

## Core Concepts

### Layers (Vertical Segmentation)

- **Hierarchy**: `app ← widgets ← units ← shared`
- **Rule**: Code can only import from same layer or lower layers
- **shared**: Foundation - UI kit, types, utilities, constants
- **units**: Business domains (user, order, product, etc.)
- **widgets**: Reusable page sections with complex logic
- **app**: Application-level code and routing

### Contexts (Horizontal Segmentation)

Isolated parts within a layer, grouped by functional/business domain:

- `units/user/`, `units/order/`, `units/product/`
- `app/` and `shared/` are themselves contexts

### Segments (Functional Segmentation)

- **Hierarchy**: `ui ← service ← api ← lib ← types`
- **types**: Reusable TypeScript types
- **lib**: Infrastructure code (constants, utilities, enums)
- **api**: HTTP requests and API methods
- **service**: Business logic (hooks, stores, providers)
- **ui**: React components

## Naming Conventions

### Files & Folders

- **kebab-case** for all files and folders
- Pattern: `[context-]name.extension`
- Omit layer name from file names

### Code Elements

- **PascalCase**: Components, types, exported entities
- **camelCase**: Functions (non-components), local variables
- **Function names**: Start with verb in Present Simple (`fetchData`, `validateForm`)
- **Boolean flags**: Form as questions (`isLoading`, `hasError`, `shouldRender`)

## Import Rules

### Public API Only

Always import through `index.ts` public API:

```typescript
// ✅ GOOD: Import through Public API
import { UserUi, UserApi } from '@units/user'
import { SharedLib } from '@shared'

// ❌ BAD: Direct file imports
import { UserCard } from '@units/user/ui/card/user-card.component'
import { formatDate } from '@units/user/lib/utils/format-date.util'
```

### Cross-Context Rules

```typescript
// ✅ GOOD: Import context Public API
import { BLib, BService } from '@units/B'

// ❌ BAD: Import segments from another context
import { Constants } from '@units/B/lib'
```

### Same Context Rules

```typescript
// ✅ GOOD: Import segments within same context
import { Constants } from '@units/A/lib'
import { Servitors } from '@units/A/service'
```

## File Structure Patterns

### UI Components

```
ui/
  component-name/
    component-name.component.tsx
    index.ts
```

**Component example:**

```typescript
// ui/card/card.component.tsx
import clsx from 'clsx'

type Props = React.PropsWithChildren<{
  className?: string
}>

export const Card = (props: Props) => {
  const { className, ...restProps } = props
  return <div className={clsx('p-5', className)} {...restProps} />
}
```

**Public API:**

```typescript
// ui/card/index.ts
export { Card } from './card.component.tsx'
```

### Nested Components

```
ui/
  parent-component/
    child-component/
      parent-child-component.component.tsx
      index.ts  // exports: ChildComponent as Child
    parent-component.component.tsx
    index.ts
```

### Types

- One file → one type
- Extension: `.type.ts`
- Location: `types/context-example.type.ts`

### API Structure

```
api/
  interceptors/  // request/response lifecycle (.interceptor.ts)
  clients/       // low-level operations (.client.ts)
  methods/       // context methods - one file per function
```

### Service Structure

```
service/
  hooks/         // general purpose hooks (.hook.ts)
  servitors/     // non-hook functions (.servitor.ts)
  stores/        // global state (.store.ts)
  queries/       // data fetching state (.query.ts)
  mutations/     // data modification (.mutation.ts)
```

## Namespace Usage

Group exports using named exports to avoid naming collisions:

```typescript
// Context-level namespaces
export * as SharedUi from './ui'
export * as SharedService from './service'

// Segment-level namespaces
export * as Constants from './constants'
export * as Utils from './utils'
```

## Implementation Guidelines for Copilot

### When creating components:

1. Place in dedicated folder with `component.tsx` + `index.ts`
2. Use PascalCase for component names
3. Export through Public API only
4. Use TypeScript with proper Props typing

### When creating functions:

1. Prefer inline arrow functions
2. Decompose args only inside function body

### When importing:

1. Check layer hierarchy first
2. Always use Public API imports
3. Use namespaces for cross-context imports
4. Never import directly from segment files

### When naming:

1. Files/folders: kebab-case
2. Components/types: PascalCase
3. Functions/variables: camelCase
4. Booleans: question format

### Code organization:

1. Follow segment hierarchy within contexts
2. Keep one logical unit per file
3. Use index.ts files for controlled exports
4. Maintain strict layer boundaries

**Remember**: The architecture is designed to scale. Always prioritize maintainability over convenience.
