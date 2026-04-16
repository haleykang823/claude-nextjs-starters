# 커스텀 커맨드 가이드

이 프로젝트에서 사용할 수 있는 커스텀 Claude Code 커맨드들입니다.

## 📦 `/init-component` - 컴포넌트 생성

React + TypeScript + Tailwind 기반의 컴포넌트 보일러플레이트를 자동으로 생성합니다.

### 사용법

```bash
/init-component <컴포넌트명> [옵션]
```

### 옵션

- `--client`: Client Component로 생성 ('use client' directive 추가)
- `--with-test`: Jest 테스트 파일 함께 생성
- `--with-story`: Storybook 스토리 파일 함께 생성

### 예시

```bash
# 기본 Server Component 생성
/init-component Button

# Client Component with 테스트 파일
/init-component Modal --client --with-test

# 전체 옵션 포함
/init-component Sidebar --client --with-test --with-story
```

### 생성 파일 구조

```
components/
├── {ComponentName}/
│   ├── {ComponentName}.tsx         # 메인 컴포넌트
│   ├── index.ts                    # export 파일
│   ├── {ComponentName}.test.tsx    # 테스트 (--with-test)
│   └── {ComponentName}.stories.tsx # Storybook (--with-story)
```

### Import 방법

생성 후 다른 파일에서 import:

```typescript
import { Button } from '@/components/Button';
```

---

## 📝 `/commit` - 커밋 생성

이모지와 컨벤셔널 커밋 메시지로 잘 포맷된 커밋을 생성합니다.

### 사용법

```bash
/commit
```

자세한 내용은 `commands/git/commit.md` 참고

---

## 추가 예정 커맨드

- `/check-bundle` - 번들 크기 분석
- `/lint-and-format` - 린팅 + 포맷팅
