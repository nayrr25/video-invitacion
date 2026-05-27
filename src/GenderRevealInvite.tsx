import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {Audio} from '@remotion/media';
import './style.css';

const VOICEOVER =
  'Les invitamos a nuestra celebración de revelación de género, el día sábado 6 de junio a partir de las 2:30, Sé parte de esta dinámica donde si crees que es niña traes unos pañales Huggies y si crees que es niño traes un paquete de toallas húmedas';

const ease = Easing.bezier(0.45, 0, 0.55, 1);

const fade = (frame: number, start: number, holdUntil: number, end: number) => {
  const fadeIn = interpolate(frame, [start, start + 60], [0, 1], {
    easing: ease,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [holdUntil, end], [1, 0], {
    easing: ease,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return Math.min(fadeIn, fadeOut);
};

const Scene: React.FC<{
  start: number;
  holdUntil: number;
  end: number;
  children: React.ReactNode;
  tone: 'champagne' | 'rose' | 'blue' | 'finale';
}> = ({start, holdUntil, end, children, tone}) => {
  const frame = useCurrentFrame();
  const opacity = fade(frame, start, holdUntil, end);
  const local = frame - start;
  const drift = interpolate(local, [0, end - start], [1, 1.08], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill className={`scene ${tone}`} style={{opacity}}>
      <div className="cinema-layer" style={{transform: `scale(${drift}) translateY(${-local * 0.018}px)`}} />
      <div className="soft-focus one" />
      <div className="soft-focus two" />
      <div className="soft-focus three" />
      {children}
    </AbsoluteFill>
  );
};

const Particles: React.FC = () => {
  const frame = useCurrentFrame();
  const particles = Array.from({length: 54}, (_, i) => {
    const left = (i * 37) % 100;
    const top = (i * 61) % 100;
    const size = 3 + (i % 6);
    const delay = i * 8;
    const y = interpolate((frame + delay) % 420, [0, 420], [30, -150], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const opacity = interpolate(Math.sin((frame + i * 17) / 55), [-1, 1], [0.12, 0.72]);

    return (
      <span
        key={i}
        className="particle"
        style={{
          left: `${left}%`,
          top: `${top}%`,
          width: size,
          height: size,
          opacity,
          transform: `translate3d(${Math.sin((frame + i) / 80) * 26}px, ${y}px, 0)`,
        }}
      />
    );
  });

  return <div className="particles">{particles}</div>;
};

const CopyBlock: React.FC<{eyebrow: string; title: string; body?: string}> = ({eyebrow, title, body}) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [20, 110], [0, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div className="copy" style={{opacity: enter, transform: `translateY(${(1 - enter) * 34}px)`}}>
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {body ? <p className="body">{body}</p> : null}
    </div>
  );
};

const FinalCard: React.FC = () => {
  const frame = useCurrentFrame();
  const appear = interpolate(frame, [1200, 1280], [0, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill className="final-wrap" style={{opacity: appear}}>
      <div className="final-card">
        <p className="final-kicker">Con amor les invitamos a nuestra</p>
        <h2>Revelación de Género</h2>
        <p className="names">Priscilla, Sebastian y Benjamín</p>
        <div className="divider" />
        <p className="date">Sábado 6 de junio - 2:30 p.m.</p>
        <p className="place">Condominio Bali Guachipelín</p>
        <div className="dynamic">
          <span>Niña = Pañales Huggies</span>
          <span>Niño = Toallas húmedas</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const GenderRevealInvite: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const hasVoiceover = true;
  const hasMusic = true;
  const grainOpacity = interpolate(frame, [0, 150, 1350, 1500], [0, 0.18, 0.16, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill className="video">
      {hasMusic ? (
        <Audio
          src={staticFile('audio/original-acoustic-bed.wav')}
          volume={(f) =>
            interpolate(f, [0, fps * 3, fps * 43, fps * 50], [0, 0.28, 0.24, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      ) : null}
      {hasVoiceover ? (
        <Sequence from={fps * 14}>
          <Audio
            src={staticFile('audio/voiceover-es-mx.wav')}
            volume={(f) =>
              interpolate(f, [0, fps, fps * 24, fps * 28], [0, 1, 1, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })
            }
          />
        </Sequence>
      ) : null}

      <Scene start={0} holdUntil={270} end={360} tone="champagne">
        <Particles />
        <CopyBlock eyebrow="Una dulce espera" title="Un instante para recordar" body="Acompáñanos en una tarde llena de amor, ilusión y familia." />
      </Scene>

      <Scene start={300} holdUntil={620} end={750} tone="rose">
        <Particles />
        <CopyBlock eyebrow="Rosa pastel" title="Si crees que es niña" body="Tu detalle para la dinámica será pañales Huggies." />
      </Scene>

      <Scene start={650} holdUntil={980} end={1110} tone="blue">
        <Particles />
        <CopyBlock eyebrow="Azul claro" title="Si crees que es niño" body="Tu detalle para la dinámica será un paquete de toallas húmedas." />
      </Scene>

      <Scene start={1000} holdUntil={1260} end={1350} tone="finale">
        <Particles />
        <CopyBlock eyebrow="Sábado 6 de junio" title="2:30 p.m." body="Condominio Bali Guachipelín" />
      </Scene>

      <FinalCard />
      <div className="grain" style={{opacity: grainOpacity}} />
      <div className="vignette" />
      <div className="hidden-script">{VOICEOVER}</div>
    </AbsoluteFill>
  );
};
