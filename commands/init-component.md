---
description: 'React + TypeScript + Tailwind 기반의 컴포넌트 보일러플레이트를 자동으로 생성합니다'
allowed-tools:
  [
    'Glob(*)',
    'Read(*)',
    'Write(*)',
    'Bash(mkdir:*)',
  ]
---

# Claude 명령어: Init Component

React + TypeScript + Tailwind 기반의 컴포넌트 보일러플레이트를 자동으로 생성합니다.

## 사용법

```
/init-component <컴포넌트명> [옵션]
```

## 매개변수

- `<컴포넌트명>` (필수): PascalCase 형식의 컴포넌트 이름 (예: ButtonGroup, Card, Modal)
- `--client` (선택): Client Component로 생성 ('use client' directive 추가)
- `--with-test` (선택): Jest 테스트 파일 함께 생성
- `--with-story` (선택): Storybook 스토리 파일 함께 생성

## 사용 예시

```bash
/init-component Button
/init-component Modal --client
/init-component Card --client --with-test
/init-component Sidebar --client --with-test --with-story
```

## 프로세스

1. 컴포넌트명 검증 (PascalCase 확인)
2. `components/` 디렉토리 생성 (없을 경우)
3. 컴포넌트 디렉토리 생성: `components/{ComponentName}/`
4. 파일 생성:
   - `{ComponentName}.tsx`: 메인 컴포넌트 파일
   - `{ComponentName}.module.css`: Tailwind 스타일 (옵션)
   - `{ComponentName}.test.tsx`: Jest 테스트 (`--with-test`)
   - `{ComponentName}.stories.tsx`: Storybook 스토리 (`--with-story`)
5. 생성 완료 메시지 및 파일 경로 표시

## 생성되는 파일 구조

### 기본 구조
```
components/
├── {ComponentName}/
│   ├── {ComponentName}.tsx
│   ├── index.ts
│   └── {ComponentName}.module.css
```

### --with-test 옵션
```
components/
├── {ComponentName}/
│   ├── {ComponentName}.tsx
│   ├── {ComponentName}.test.tsx
│   ├── index.ts
│   └── {ComponentName}.module.css
```

### --with-story 옵션
```
components/
├── {ComponentName}/
│   ├── {ComponentName}.tsx
│   ├── {ComponentName}.stories.tsx
│   ├── index.ts
│   └── {ComponentName}.module.css
```

## 컴포넌트 템플릿

### Server Component (기본)
```typescript
interface {ComponentName}Props {
  // Props 정의
}

export default function {ComponentName}({
  // Props 구조분해
}: {ComponentName}Props) {
  return (
    <div className="flex items-center justify-center">
      {/* 컴포넌트 내용 */}
    </div>
  );
}
```

### Client Component (--client)
```typescript
'use client';

interface {ComponentName}Props {
  // Props 정의
}

export default function {ComponentName}({
  // Props 구조분해
}: {ComponentName}Props) {
  return (
    <div className="flex items-center justify-center">
      {/* 컴포넌트 내용 */}
    </div>
  );
}
```

## 테스트 파일 템플릿 (--with-test)
```typescript
import { render, screen } from '@testing-library/react';
import {ComponentName} from './{ComponentName}';

describe('{ComponentName}', () => {
  it('렌더링되어야 함', () => {
    render(<{ComponentName} />);
    // 테스트 작성
  });
});
```

## Storybook 템플릿 (--with-story)
```typescript
import type { Meta, StoryObj } from '@storybook/react';
import {ComponentName} from './{ComponentName}';

const meta = {
  component: {ComponentName},
  title: '{ComponentName}',
} satisfies Meta<typeof {ComponentName}>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
```

## 주의사항

- 컴포넌트명은 반드시 **PascalCase**로 입력
- 이미 존재하는 컴포넌트는 생성하지 않음
- Tailwind CSS 클래스는 필요에 따라 수정
- `index.ts`는 자동으로 생성되어 간단한 import 경로 제공

## import 예시

생성 후 다른 파일에서 다음과 같이 import:

```typescript
import { Button } from '@/components/Button';
import { Modal } from '@/components/Modal';
```
