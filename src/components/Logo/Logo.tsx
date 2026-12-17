type LogoProps = { size?: number };

export function Logo({ size = 38 }: LogoProps) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12, fontWeight: 700, fontSize: 21 }}>
      <svg width={size} height={size * 1.1} viewBox="170 58 460 510" aria-hidden="true">
        <path d="M400 62 626 187V438L400 563 174 438V187Z" fill="var(--logo-fundo, #2f3c9e)" />
        <g fill="none" stroke="var(--logo-traco, #fff)" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round">
          <path d="M300 200H358C425 200 456 250 456 312S425 425 358 425H300Z" />
          <path d="M488 220H574L495 405H580" />
        </g>
      </svg>
      Diogo Zura
    </span>
  );
}
