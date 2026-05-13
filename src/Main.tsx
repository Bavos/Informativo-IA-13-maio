import type {CSSProperties, ReactNode} from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import input from './data/input.json';

type CardData = {
  title: string;
  text: string;
};

type SceneData = {
  id: number;
  headline: string;
  subheadline?: string;
  body?: string;
  alert?: string;
  cta?: string;
  source?: string;
  cards?: CardData[];
};

const sceneRanges = [
  {id: 1, start: 0, duration: 120},
  {id: 2, start: 120, duration: 210},
  {id: 3, start: 330, duration: 210},
  {id: 4, start: 540, duration: 210},
  {id: 5, start: 750, duration: 270},
  {id: 6, start: 1020, duration: 150},
  {id: 7, start: 1170, duration: 180},
];

const colors = {
  cyan: '#4DEBFF',
  blue: '#1B7CFF',
  dark: '#06111C',
  panel: 'rgba(8, 24, 39, 0.82)',
  white: '#F4FBFF',
  muted: 'rgba(218, 238, 255, 0.72)',
  amber: '#F5B84B',
  red: '#FF4D5F',
};

const baseText: CSSProperties = {
  fontFamily:
    'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  color: colors.white,
};

const clampProgress = (frame: number, duration: number) =>
  Math.max(0, Math.min(1, frame / duration));

const SceneWrapper = ({
  children,
  start,
  duration,
}: {
  children: ReactNode;
  start: number;
  duration: number;
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - start;
  const opacity = interpolate(
    localFrame,
    [0, 18, duration - 18, duration],
    [0, 1, 1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );
  const translateY = interpolate(
    localFrame,
    [0, 24, duration - 20, duration],
    [70, 0, 0, -44],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );
  const scale = interpolate(
    localFrame,
    [0, duration],
    [0.985, 1.025],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );
  const blur = interpolate(localFrame, [0, 16, duration - 12, duration], [16, 0, 0, 10], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        filter: `blur(${blur}px)`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

const TechGrid = () => {
  const frame = useCurrentFrame();
  const offset = frame * 0.42;

  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `linear-gradient(rgba(77,235,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(77,235,255,0.07) 1px, transparent 1px)`,
          backgroundSize: '90px 90px',
          backgroundPosition: `${offset}px ${offset * 0.55}px`,
          maskImage:
            'radial-gradient(circle at 50% 45%, rgba(0,0,0,0.9), rgba(0,0,0,0.25) 60%, transparent 88%)',
        }}
      />
      {Array.from({length: 9}).map((_, index) => (
        <div
          key={index}
          style={{
            position: 'absolute',
            width: 1250,
            height: 2,
            left: -120,
            top: 190 + index * 190,
            background:
              'linear-gradient(90deg, transparent, rgba(77,235,255,0.22), transparent)',
            transform: `translateX(${Math.sin((frame + index * 20) / 55) * 75}px) rotate(-18deg)`,
            opacity: 0.36,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

const FloatingParticles = () => {
  const frame = useCurrentFrame();
  const particles = Array.from({length: 34});

  return (
    <AbsoluteFill>
      {particles.map((_, index) => {
        const x = (index * 137) % 980;
        const y = (index * 211) % 1780;
        const drift = Math.sin((frame + index * 17) / 38) * 28;
        const pulse = 0.38 + Math.sin((frame + index * 12) / 24) * 0.22;
        const size = 5 + (index % 5) * 3;

        return (
          <div
            key={index}
            style={{
              position: 'absolute',
              left: x + 45 + drift,
              top: y + 70 + Math.cos((frame + index * 9) / 47) * 22,
              width: size,
              height: size,
              borderRadius: index % 3 === 0 ? 2 : 999,
              border: `1px solid rgba(77, 235, 255, ${pulse})`,
              background: index % 4 === 0 ? 'rgba(245,184,75,0.22)' : 'rgba(77,235,255,0.12)',
              transform: `rotate(${frame * 1.4 + index * 21}deg)`,
              opacity: 0.7,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

const Background = () => {
  const frame = useCurrentFrame();
  const glowX = 50 + Math.sin(frame / 85) * 12;
  const glowY = 33 + Math.cos(frame / 120) * 10;

  return (
    <AbsoluteFill style={{background: colors.dark, overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at ${glowX}% ${glowY}%, rgba(27,124,255,0.34), transparent 33%), radial-gradient(circle at 85% 82%, rgba(245,184,75,0.13), transparent 28%), linear-gradient(145deg, #02060B 0%, #071B2A 48%, #101820 100%)`,
        }}
      />
      <TechGrid />
      <FloatingParticles />
      <div
        style={{
          position: 'absolute',
          left: -260,
          bottom: -220,
          width: 720,
          height: 720,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(77,235,255,0.18), transparent 64%)',
          transform: `scale(${1 + Math.sin(frame / 70) * 0.08})`,
        }}
      />
    </AbsoluteFill>
  );
};

const ProgressBar = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const progress = frame / durationInFrames;

  return (
    <div
      style={{
        position: 'absolute',
        top: 44,
        left: 70,
        width: 940,
        height: 7,
        borderRadius: 999,
        background: 'rgba(255,255,255,0.08)',
        overflow: 'hidden',
        boxShadow: '0 0 28px rgba(77,235,255,0.16)',
      }}
    >
      <div
        style={{
          width: `${progress * 100}%`,
          height: '100%',
          borderRadius: 999,
          background: `linear-gradient(90deg, ${colors.blue}, ${colors.cyan}, ${colors.amber})`,
        }}
      />
    </div>
  );
};

const SourceLabel = ({source}: {source?: string}) => {
  if (!source) {
    return null;
  }

  return (
    <div
      style={{
        ...baseText,
        position: 'absolute',
        left: 70,
        bottom: 64,
        fontSize: 27,
        letterSpacing: 1.4,
        color: 'rgba(224, 242, 255, 0.52)',
        textTransform: 'uppercase',
      }}
    >
      {source}
    </div>
  );
};

const AnimatedHeadline = ({children, localFrame, compact = false}: {children: ReactNode; localFrame: number; compact?: boolean}) => {
  const entrance = spring({frame: localFrame, fps: 30, config: {damping: 18, stiffness: 110}});
  const scan = interpolate(localFrame, [8, 42], [-110, 110], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        ...baseText,
        position: 'relative',
        fontSize: compact ? 62 : 76,
        lineHeight: compact ? 0.98 : 0.94,
        fontWeight: 900,
        letterSpacing: compact ? -2.2 : -3.3,
        textTransform: 'uppercase',
        transform: `translateX(${interpolate(entrance, [0, 1], [-70, 0])}px)`,
        opacity: entrance,
        textShadow: '0 0 34px rgba(77,235,255,0.25)',
      }}
    >
      {children}
      <div
        style={{
          position: 'absolute',
          left: `${scan}%`,
          top: -8,
          width: 125,
          height: '112%',
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.22), transparent)',
          transform: 'skewX(-18deg)',
          opacity: localFrame < 48 ? 1 : 0,
        }}
      />
    </div>
  );
};

const InfoCard = ({
  title,
  text,
  localFrame,
  delay = 0,
  accent = colors.cyan,
}: {
  title: string;
  text: string;
  localFrame: number;
  delay?: number;
  accent?: string;
}) => {
  const appear = spring({frame: localFrame - delay, fps: 30, config: {damping: 16, stiffness: 95}});
  const float = Math.sin((localFrame + delay) / 28) * 8;

  return (
    <div
      style={{
        ...baseText,
        width: '100%',
        padding: '34px 34px 32px',
        borderRadius: 30,
        border: `1px solid ${accent}55`,
        background:
          'linear-gradient(145deg, rgba(10,31,49,0.9), rgba(7,17,28,0.72))',
        boxShadow: `0 22px 70px rgba(0,0,0,0.28), 0 0 38px ${accent}22`,
        transform: `translateY(${interpolate(appear, [0, 1], [55, float])}px) scale(${interpolate(appear, [0, 1], [0.94, 1])})`,
        opacity: appear,
      }}
    >
      <div
        style={{
          width: 72,
          height: 6,
          borderRadius: 999,
          background: accent,
          marginBottom: 24,
          boxShadow: `0 0 20px ${accent}`,
        }}
      />
      <div style={{fontSize: 42, fontWeight: 850, marginBottom: 14}}>{title}</div>
      <div style={{fontSize: 32, lineHeight: 1.22, color: colors.muted}}>{text}</div>
    </div>
  );
};

const TextBlock = ({scene, localFrame}: {scene: SceneData; localFrame: number}) => (
  <div style={{marginTop: 34}}>
    {scene.subheadline ? (
      <div
        style={{
          ...baseText,
          fontSize: 43,
          lineHeight: 1.16,
          fontWeight: 720,
          color: colors.white,
          opacity: interpolate(localFrame, [18, 42], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          transform: `translateY(${interpolate(localFrame, [18, 42], [34, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}px)`,
        }}
      >
        {scene.subheadline}
      </div>
    ) : null}
    {scene.body ? (
      <div
        style={{
          ...baseText,
          marginTop: 24,
          fontSize: 34,
          lineHeight: 1.26,
          color: colors.muted,
          opacity: interpolate(localFrame, [34, 62], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          transform: `translateY(${interpolate(localFrame, [34, 62], [30, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}px)`,
        }}
      >
        {scene.body}
      </div>
    ) : null}
  </div>
);

const OrbitalVisual = ({localFrame}: {localFrame: number}) => {
  const orbit = localFrame * 1.5;
  const link = interpolate(localFrame, [22, 82], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <div style={{position: 'absolute', left: 80, right: 80, bottom: 190, height: 650}}>
      <div
        style={{
          position: 'absolute',
          left: 165,
          top: 230,
          width: 330,
          height: 330,
          borderRadius: '50%',
          background: 'radial-gradient(circle at 35% 30%, #1E82FF, #08284C 55%, #03111F)',
          boxShadow: '0 0 80px rgba(27,124,255,0.38)',
        }}
      />
      {[0, 1, 2].map((item) => (
        <div
          key={item}
          style={{
            position: 'absolute',
            left: 120,
            top: 175 + item * 34,
            width: 610,
            height: 250,
            border: '2px solid rgba(77,235,255,0.34)',
            borderRadius: '50%',
            transform: `rotate(${orbit + item * 34}deg)`,
          }}
        />
      ))}
      {[0, 1, 2].map((item) => {
        const angle = (orbit + item * 120) * (Math.PI / 180);
        return (
          <div
            key={item}
            style={{
              position: 'absolute',
              left: 420 + Math.cos(angle) * 285,
              top: 280 + Math.sin(angle) * 112,
              width: 96,
              height: 54,
              borderRadius: 10,
              border: '1px solid rgba(245,184,75,0.8)',
              background: 'linear-gradient(90deg, rgba(245,184,75,0.22), rgba(77,235,255,0.18))',
              boxShadow: '0 0 30px rgba(245,184,75,0.22)',
            }}
          >
            <div style={{position: 'absolute', left: -44, top: 16, width: 38, height: 20, border: '1px solid rgba(77,235,255,0.65)'}} />
            <div style={{position: 'absolute', right: -44, top: 16, width: 38, height: 20, border: '1px solid rgba(77,235,255,0.65)'}} />
          </div>
        );
      })}
      <div
        style={{
          position: 'absolute',
          left: 500,
          top: 70,
          width: 5,
          height: 450 * link,
          background: 'linear-gradient(180deg, rgba(77,235,255,0.0), rgba(77,235,255,0.8), rgba(245,184,75,0.1))',
          boxShadow: '0 0 22px rgba(77,235,255,0.42)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          right: 30,
          top: 60,
          width: 250,
          height: 160,
          borderRadius: 26,
          border: '1px solid rgba(77,235,255,0.4)',
          background: colors.panel,
          padding: 26,
          transform: `translateY(${Math.sin(localFrame / 24) * 12}px)`,
        }}
      >
        <div style={{...baseText, fontSize: 26, color: colors.muted}}>GPU CLUSTER</div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8, marginTop: 18}}>
          {Array.from({length: 15}).map((_, index) => (
            <div key={index} style={{height: 15, borderRadius: 3, background: index % 3 === 0 ? colors.amber : colors.cyan, opacity: 0.75}} />
          ))}
        </div>
      </div>
    </div>
  );
};

const ImpactVisual = ({localFrame}: {localFrame: number}) => {
  const metrics = ['ENERGIA', 'ÁGUA', 'COMUNIDADE'];

  return (
    <div style={{position: 'absolute', left: 70, right: 70, bottom: 165, height: 640}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 38, border: '1px solid rgba(77,235,255,0.18)', background: 'rgba(4,13,23,0.45)'}} />
      {metrics.map((metric, index) => {
        const value = interpolate(localFrame, [24 + index * 10, 95 + index * 10], [16, 78 + index * 8], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        return (
          <InfoCard
            key={metric}
            title={metric}
            text={index === 0 ? 'Picos de demanda' : index === 1 ? 'Uso intensivo' : 'Pressão local'}
            localFrame={localFrame}
            delay={index * 10}
            accent={index === 0 ? colors.amber : index === 1 ? colors.cyan : colors.red}
          />
        );
      })}
      <div style={{position: 'absolute', right: 48, top: 54, width: 340, height: 480, display: 'flex', gap: 18, alignItems: 'flex-end'}}>
        {[54, 82, 67, 92, 76].map((height, index) => (
          <div key={index} style={{width: 48, height: `${height * clampProgress(localFrame - index * 6, 80)}%`, borderRadius: 12, background: `linear-gradient(180deg, ${colors.cyan}, rgba(27,124,255,0.34))`, boxShadow: '0 0 24px rgba(77,235,255,0.24)'}} />
        ))}
      </div>
      <div style={{position: 'absolute', left: 52, bottom: 54, width: 470, height: 210}}>
        {[0, 1, 2, 3].map((wave) => (
          <div key={wave} style={{position: 'absolute', left: wave * 88, bottom: 35 + Math.sin((localFrame + wave * 18) / 18) * 16, width: 190, height: 90, borderTop: `4px solid ${wave % 2 ? colors.amber : colors.cyan}`, borderRadius: '50%', opacity: 0.55}} />
        ))}
      </div>
    </div>
  );
};

const EnterpriseVisual = ({localFrame}: {localFrame: number}) => {
  const nodes = [
    {x: 410, y: 95, label: 'DADOS'},
    {x: 145, y: 285, label: 'TIMES'},
    {x: 610, y: 300, label: 'SISTEMAS'},
    {x: 390, y: 500, label: 'IA'},
  ];

  return (
    <div style={{position: 'absolute', left: 80, right: 80, bottom: 170, height: 650}}>
      <div style={{position: 'absolute', left: 230, top: 210, width: 380, height: 220, borderRadius: 36, background: colors.panel, border: '1px solid rgba(77,235,255,0.36)', boxShadow: '0 0 55px rgba(77,235,255,0.16)', padding: 30}}>
        <div style={{...baseText, fontSize: 29, color: colors.muted, letterSpacing: 2}}>IMPLANTAÇÃO</div>
        <div style={{marginTop: 28, display: 'grid', gap: 13}}>
          {[72, 91, 58, 84].map((width, index) => (
            <div key={index} style={{height: 18, width: `${width}%`, borderRadius: 999, background: index % 2 ? 'rgba(245,184,75,0.66)' : 'rgba(77,235,255,0.7)', transform: `scaleX(${clampProgress(localFrame - 18 - index * 8, 55)})`, transformOrigin: 'left'}} />
          ))}
        </div>
      </div>
      {nodes.map((node, index) => (
        <div key={node.label} style={{position: 'absolute', left: node.x, top: node.y, width: 170, height: 92, borderRadius: 22, border: '1px solid rgba(77,235,255,0.42)', background: 'rgba(7,22,36,0.88)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translateY(${Math.sin((localFrame + index * 12) / 25) * 10}px)`, opacity: clampProgress(localFrame - index * 9, 38)}}>
          <span style={{...baseText, fontSize: 25, fontWeight: 800, color: index === 3 ? colors.amber : colors.white}}>{node.label}</span>
        </div>
      ))}
      {nodes.map((node, index) => (
        <div key={`${node.label}-line`} style={{position: 'absolute', left: Math.min(node.x + 85, 420), top: Math.min(node.y + 46, 320), width: Math.abs(420 - node.x), height: 3, background: 'linear-gradient(90deg, rgba(77,235,255,0.75), rgba(77,235,255,0.05))', transform: `rotate(${index * 36 - 28}deg) scaleX(${clampProgress(localFrame - 32, 50)})`, transformOrigin: 'left', boxShadow: '0 0 18px rgba(77,235,255,0.28)'}} />
      ))}
    </div>
  );
};

const ClaudeVisual = ({localFrame}: {localFrame: number}) => {
  const ethical = clampProgress(localFrame - 20, 70);
  const risk = clampProgress(localFrame - 50, 72);

  return (
    <div style={{position: 'absolute', left: 70, right: 70, bottom: 142, height: 700}}>
      <div style={{display: 'flex', gap: 28, height: 500}}>
        <div style={{flex: 1, borderRadius: 34, border: '1px solid rgba(77,235,255,0.36)', background: colors.panel, padding: 28, transform: `translateX(${interpolate(ethical, [0, 1], [-80, 0])}px)`, opacity: ethical}}>
          <div style={{...baseText, fontSize: 29, color: colors.cyan, fontWeight: 850}}>CAMINHO SEGURO</div>
          {['limites', 'auditoria', 'aprovação humana'].map((item, index) => (
            <div key={item} style={{...baseText, marginTop: 34, fontSize: 31, color: colors.muted, borderLeft: `5px solid ${colors.cyan}`, paddingLeft: 18, opacity: clampProgress(localFrame - 34 - index * 12, 28)}}>{item}</div>
          ))}
        </div>
        <div style={{flex: 1, borderRadius: 34, border: '1px solid rgba(255,77,95,0.42)', background: 'rgba(36,10,18,0.62)', padding: 28, transform: `translateX(${interpolate(risk, [0, 1], [80, 0])}px)`, opacity: risk, boxShadow: '0 0 42px rgba(255,77,95,0.12)'}}>
          <div style={{...baseText, fontSize: 29, color: colors.red, fontWeight: 850}}>AÇÃO ANTIÉTICA</div>
          {['objetivo mal definido', 'autonomia', 'acesso sensível'].map((item, index) => (
            <div key={item} style={{...baseText, marginTop: 34, fontSize: 31, color: 'rgba(255,225,229,0.78)', borderLeft: `5px solid ${colors.red}`, paddingLeft: 18, opacity: clampProgress(localFrame - 58 - index * 12, 28)}}>{item}</div>
          ))}
        </div>
      </div>
      <div style={{position: 'absolute', left: 70, right: 70, top: 238, height: 4, background: `linear-gradient(90deg, ${colors.cyan}, rgba(255,255,255,0.2), ${colors.red})`, transform: `scaleX(${clampProgress(localFrame - 76, 56)})`, transformOrigin: 'center', boxShadow: '0 0 26px rgba(255,255,255,0.2)'}} />
      <div style={{...baseText, position: 'absolute', left: 0, right: 0, bottom: 34, borderRadius: 28, padding: '27px 30px', border: '1px solid rgba(245,184,75,0.52)', background: 'rgba(35,25,8,0.72)', color: colors.amber, fontSize: 35, fontWeight: 850, textAlign: 'center', opacity: clampProgress(localFrame - 108, 34)}}>
        IA com autonomia + dados + ação exige controles.
      </div>
    </div>
  );
};

const ToolsVisual = ({scene, localFrame}: {scene: SceneData; localFrame: number}) => (
  <div style={{position: 'absolute', left: 70, right: 70, top: 620, display: 'grid', gap: 30}}>
    {(scene.cards ?? []).map((card, index) => (
      <InfoCard
        key={card.title}
        title={card.title}
        text={card.text}
        localFrame={localFrame}
        delay={index * 14}
        accent={index === 0 ? colors.cyan : colors.amber}
      />
    ))}
    <div style={{position: 'absolute', left: 48, right: 48, top: 180, height: 3, background: 'linear-gradient(90deg, transparent, rgba(77,235,255,0.8), transparent)', transform: `translateX(${Math.sin(localFrame / 22) * 95}px)`, boxShadow: '0 0 25px rgba(77,235,255,0.28)'}} />
  </div>
);

const FinalVisual = ({localFrame}: {localFrame: number}) => {
  const labels = ['infraestrutura', 'governança', 'implantação', 'responsabilidade'];

  return (
    <div style={{position: 'absolute', left: 70, right: 70, bottom: 185, height: 560}}>
      {labels.map((label, index) => {
        const angle = (localFrame * 1.8 + index * 90) * (Math.PI / 180);
        const radius = interpolate(localFrame, [20, 130], [330, 160], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        return (
          <div key={label} style={{position: 'absolute', left: 370 + Math.cos(angle) * radius, top: 210 + Math.sin(angle) * radius, padding: '19px 24px', borderRadius: 999, border: '1px solid rgba(77,235,255,0.38)', background: 'rgba(7,22,36,0.78)', opacity: clampProgress(localFrame - index * 8, 35)}}>
            <span style={{...baseText, color: index === 1 ? colors.amber : colors.white, fontSize: 28, fontWeight: 780}}>{label}</span>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 230, top: 130, width: 420, height: 420, borderRadius: '50%', border: '2px solid rgba(77,235,255,0.3)', boxShadow: '0 0 90px rgba(77,235,255,0.18)', transform: `rotate(${localFrame * 1.2}deg)`}} />
      <div style={{position: 'absolute', left: 318, top: 218, width: 245, height: 245, borderRadius: 44, background: 'linear-gradient(145deg, rgba(77,235,255,0.22), rgba(245,184,75,0.16))', border: '1px solid rgba(255,255,255,0.22)', transform: `scale(${interpolate(localFrame, [20, 110], [0.85, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}) rotate(45deg)`}} />
    </div>
  );
};

const SceneContent = ({scene, localFrame}: {scene: SceneData; localFrame: number}) => {
  const compact = scene.headline.length > 32;

  if (scene.id === 1) {
    return (
      <>
        <div style={{position: 'absolute', left: 70, right: 70, top: 540}}>
          <div style={{...baseText, color: colors.cyan, fontSize: 30, letterSpacing: 7, fontWeight: 800, marginBottom: 30, opacity: interpolate(localFrame, [0, 22], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>BOLETIM TECH</div>
          <AnimatedHeadline localFrame={localFrame}>{scene.headline}</AnimatedHeadline>
          <TextBlock scene={scene} localFrame={localFrame} />
        </div>
        <div style={{position: 'absolute', left: 72, right: 72, bottom: 280, height: 260, borderRadius: 34, border: '1px solid rgba(77,235,255,0.28)', background: 'linear-gradient(135deg, rgba(77,235,255,0.13), rgba(245,184,75,0.07))', transform: `translateY(${Math.sin(localFrame / 18) * 16}px)`}}>
          {Array.from({length: 8}).map((_, index) => (
            <div key={index} style={{position: 'absolute', left: 40 + index * 105, bottom: 42, width: 36, height: 60 + Math.sin((localFrame + index * 10) / 13) * 30 + index * 13, borderRadius: 9, background: index % 2 ? colors.amber : colors.cyan, opacity: 0.64}} />
          ))}
        </div>
      </>
    );
  }

  return (
    <>
      <div style={{position: 'absolute', left: 70, right: 70, top: scene.id === 5 ? 150 : 185}}>
        <div style={{...baseText, color: scene.id === 5 ? colors.red : colors.cyan, fontSize: 25, letterSpacing: 6, fontWeight: 850, marginBottom: 24, opacity: 0.84}}>IA UPDATE // 0{scene.id}</div>
        <AnimatedHeadline localFrame={localFrame} compact={compact}>{scene.headline}</AnimatedHeadline>
        {scene.id !== 6 ? <TextBlock scene={scene} localFrame={localFrame} /> : null}
        {scene.alert ? (
          <div style={{...baseText, marginTop: 25, display: 'inline-block', padding: '16px 22px', borderRadius: 999, color: colors.amber, border: '1px solid rgba(245,184,75,0.5)', background: 'rgba(245,184,75,0.1)', fontSize: 30, fontWeight: 850, opacity: clampProgress(localFrame - 78, 30)}}>{scene.alert}</div>
        ) : null}
        {scene.cta ? (
          <div style={{...baseText, marginTop: 38, fontSize: 45, fontWeight: 850, color: colors.cyan, opacity: clampProgress(localFrame - 48, 38)}}>{scene.cta}</div>
        ) : null}
      </div>
      {scene.id === 2 ? <OrbitalVisual localFrame={localFrame} /> : null}
      {scene.id === 3 ? <ImpactVisual localFrame={localFrame} /> : null}
      {scene.id === 4 ? <EnterpriseVisual localFrame={localFrame} /> : null}
      {scene.id === 5 ? <ClaudeVisual localFrame={localFrame} /> : null}
      {scene.id === 6 ? <ToolsVisual scene={scene} localFrame={localFrame} /> : null}
      {scene.id === 7 ? <FinalVisual localFrame={localFrame} /> : null}
    </>
  );
};

export const Main = () => {
  const frame = useCurrentFrame();
  const scenes = input.scenes as SceneData[];

  return (
    <AbsoluteFill style={{...baseText, backgroundColor: colors.dark, overflow: 'hidden'}}>
      <Background />
      {sceneRanges.map((range) => {
        const scene = scenes.find((item) => item.id === range.id);
        if (!scene) {
          return null;
        }

        return (
          <SceneWrapper key={range.id} start={range.start} duration={range.duration}>
            <SceneContent scene={scene} localFrame={frame - range.start} />
            <SourceLabel source={scene.source} />
          </SceneWrapper>
        );
      })}
      <ProgressBar />
    </AbsoluteFill>
  );
};
