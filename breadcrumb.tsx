@import url("https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Noto+Sans+KR:wght@300;400;500;600&family=Noto+Serif+KR:wght@300;400;500&display=swap");
@import "tailwindcss";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

/*
==========================================================================
【AI HANDOVER NOTE】
1. DESIGN PHILOSOPHY:
   - Minimal Luxury with Poetic Restraint: 이 디자인은 Aesop과 Le Labo의 절제된 럭셔리를 한국 감성으로 재해석합니다. '향기의 습작'이라는 브랜드명처럼, 완성되지 않은 듯한 여백과 시적인 여운을 시각적으로 구현합니다.
   - Visual Style: Neo-minimalism with tactile warmth. 충분한 여백(whitespace-first), 미세한 텍스처 힌트, 세이지 그린의 자연스러운 채도 변화로 '손으로 만든 듯한' 고급스러움을 표현합니다.
   - Rationale: 향수는 감각적 경험이므로, UI도 '느껴지는' 디자인이어야 합니다. 과도한 장식 대신 타이포그래피의 리듬과 색의 온도로 브랜드 철학을 전달합니다.

2. TYPOGRAPHY:
   - Serif (Cormorant Garamond): 브랜드명, 향수 이름, 철학 텍스트에 사용. 우아하면서도 읽기 편한 Old Style 세리프로, 시적이고 성찰적인 카피의 무게감을 살립니다.
   - Sans (Noto Sans KR): 본문, 버튼, 라벨에 사용. 한글 가독성이 뛰어나며, 세리프와 혼용 시 현대적이면서도 따뜻한 균형을 만듭니다.
   - Noto Serif KR: 긴 철학 텍스트나 인용구에 선택적으로 사용하여 한글 세리프의 품격을 더합니다.

3. COLOR SYSTEM:
   - Brand Primary (Sage Green): Hue 140 기반의 세이지 그린. 자연스럽고 차분하며, 럭셔리 향수 브랜드의 성숙함과 식물성 원료의 이미지를 동시에 전달합니다.
   - --brand는 --primary로 직접 매핑되며, --accent는 더 깊은 톤의 세이지(Hue 145)로 hover/focus 상태에 사용됩니다.
   - Cream White (background): 순백이 아닌 따뜻한 크림 톤(L 0.98, 미세한 노란 기운)으로 종이 질감과 아날로그 감성을 암시합니다.
   - Semantic Colors: success는 세이지와 조화로운 연한 그린, warning은 따뜻한 앰버 톤, destructive는 절제된 테라코타 레드로 설정하여 전체 팔레트의 일관성을 유지합니다.

4. USAGE GUIDE:
   - Layout: Centered container (max-width 1280px) with generous padding. 섹션 간 여백은 최소 120px 이상으로 호흡감을 확보합니다.
   - Card Grid: 향 라인업은 4열 그리드(lg 이상), 2열(md), 1열(sm). 카드 간격 24-32px, 카드 내부 패딩 32-40px로 여유롭게 설정합니다.
   - Typography Rhythm: 제목(Cormorant 48-64px) → 부제(Noto Sans 18-20px) → 본문(Noto Sans 16px) 순으로 명확한 위계를 만듭니다.
   - Effects: 카드에 subtle shadow (0 2px 12px oklch(0 0 0 / 0.04)), hover 시 미세한 scale(1.01) + shadow 증가로 물리적 깊이감을 표현합니다. backdrop-blur는 사용하지 않고, 대신 border에 미세한 opacity로 레이어 구분을 합니다.
   - Color Application: 배경은 대부분 cream white, 강조 섹션(시즌 프로젝트 배너)만 dark sage background + cream foreground로 반전시켜 시각적 리듬을 만듭니다.
   - Buttons: Primary는 sage green fill + cream text, Secondary는 sage border + sage text. Rounded corners (0.5rem)로 부드러운 인상을 유지합니다.
==========================================================================
*/

:root {
  /* Typography */
  --font-sans: 'Noto Sans KR', -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  --font-mono: 'Noto Sans KR', ui-monospace, monospace;

  /* Radius */
  --radius: 0.375rem;

  /* Crystal Blue-White Color System — Editorial Luxury */
  --background: oklch(0.985 0.006 220);        /* 거의 흰색, 아주 연한 블루 기운 */
  --foreground: oklch(0.18 0.025 225);          /* 딥 네이비-블랙 */
  --card: oklch(0.995 0.004 215);               /* 순백에 가까운 카드 */
  --card-foreground: oklch(0.18 0.025 225);
  --popover: oklch(0.995 0.004 215);
  --popover-foreground: oklch(0.18 0.025 225);
  --primary: oklch(0.42 0.055 225);             /* 딥 크리스탈 블루 */
  --primary-foreground: oklch(0.985 0.006 220);
  --secondary: oklch(0.92 0.018 220);           /* 연한 아이스 블루 */
  --secondary-foreground: oklch(0.28 0.03 225);
  --muted: oklch(0.94 0.012 215);               /* 아이스 미스트 */
  --muted-foreground: oklch(0.52 0.022 220);    /* 블루-그레이 */
  --accent: oklch(0.62 0.06 215);               /* 미디엄 크리스탈 블루 */
  --accent-foreground: oklch(0.985 0.006 220);
  --destructive: oklch(0.55 0.15 25);
  --destructive-foreground: oklch(0.985 0.006 220);
  --border: oklch(0.88 0.016 218);              /* 연한 블루-그레이 보더 */
  --input: oklch(0.88 0.016 218);
  --ring: oklch(0.62 0.055 222);

  /* Chart Tokens */
  --chart-1: oklch(0.52 0.07 225);
  --chart-2: oklch(0.65 0.06 210);
  --chart-3: oklch(0.72 0.04 200);
  --chart-4: oklch(0.42 0.055 225);
  --chart-5: oklch(0.78 0.02 215);

  /* Sidebar Tokens */
  --sidebar: oklch(0.97 0.009 218);
  --sidebar-foreground: oklch(0.28 0.03 225);
  --sidebar-primary: oklch(0.42 0.055 225);
  --sidebar-primary-foreground: oklch(0.985 0.006 220);
  --sidebar-accent: oklch(0.92 0.018 220);
  --sidebar-accent-foreground: oklch(0.28 0.03 225);
  --sidebar-border: oklch(0.88 0.016 218);
  --sidebar-ring: oklch(0.62 0.055 222);

  /* Custom: caustic water light shimmer token */
  --caustic: oklch(0.75 0.04 210 / 0.18);
  --glass: oklch(0.99 0.003 215 / 0.7);
  --deep-blue: oklch(0.22 0.04 228);
}

.dark {
  --background: oklch(0.16 0.015 145);
  --foreground: oklch(0.92 0.01 85);
  --card: oklch(0.18 0.018 145);
  --card-foreground: oklch(0.92 0.01 85);
  --popover: oklch(0.18 0.018 145);
  --popover-foreground: oklch(0.92 0.01 85);
  --primary: oklch(0.65 0.1 145);
  --primary-foreground: oklch(0.16 0.015 145);
  --secondary: oklch(0.28 0.025 145);
  --secondary-foreground: oklch(0.88 0.012 85);
  --muted: oklch(0.24 0.02 145);
  --muted-foreground: oklch(0.62 0.02 145);
  --accent: oklch(0.58 0.11 148);
  --accent-foreground: oklch(0.16 0.015 145);
  --destructive: oklch(0.58 0.18 25);
  --destructive-foreground: oklch(0.95 0.008 85);
  --border: oklch(0.32 0.025 145);
  --input: oklch(0.32 0.025 145);
  --ring: oklch(0.65 0.1 145);
  
  /* Chart Tokens */
  --chart-1: oklch(0.65 0.1 145);
  --chart-2: oklch(0.68 0.14 165);
  --chart-3: oklch(0.72 0.08 55);
  --chart-4: oklch(0.58 0.11 148);
  --chart-5: oklch(0.75 0.05 85);
  
  /* Sidebar Tokens */
  --sidebar: oklch(0.14 0.018 145);
  --sidebar-foreground: oklch(0.88 0.012 85);
  --sidebar-primary: oklch(0.65 0.1 145);
  --sidebar-primary-foreground: oklch(0.16 0.015 145);
  --sidebar-accent: oklch(0.28 0.025 145);
  --sidebar-accent-foreground: oklch(0.88 0.012 85);
  --sidebar-border: oklch(0.32 0.025 145);
  --sidebar-ring: oklch(0.65 0.1 145);
}

@theme inline {
  /* Shadcn Core Mapping */
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);

  /* Charts Mapping */
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);

  /* Sidebar Mapping */
  --color-sidebar: var(--sidebar);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);

  /* Typography */
  --font-sans: var(--font-sans);
  --font-mono: var(--font-mono);

  /* Radius */
  --radius-lg: var(--radius);
  --radius-md: calc(var(--radius) - 2px);
  --radius-sm: calc(var(--radius) - 4px);
  --radius-xl: calc(var(--radius) + 4px);

  /* Custom Crystal Blue Tokens */
  --color-caustic: var(--caustic);
  --color-glass: var(--glass);
  --color-deep-blue: var(--deep-blue);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }

  html {
    @apply scroll-smooth antialiased;
  }

  body {
    @apply bg-background text-foreground font-sans min-h-screen;
    font-feature-settings: "cv02", "cv03", "cv04", "cv11";
  }

  h1, h2, h3, h4, h5, h6 {
    @apply font-semibold tracking-tight;
  }

  code, pre {
    @apply font-mono;
  }

  ::selection {
    @apply bg-primary/20 text-primary;
  }

  ::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }
  ::-webkit-scrollbar-track {
    @apply bg-transparent;
  }
  ::-webkit-scrollbar-thumb {
    @apply bg-muted-foreground/20 rounded-full hover:bg-muted-foreground/40;
  }
}
