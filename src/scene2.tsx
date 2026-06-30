import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const Scene2 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entrance = spring({ frame, fps, config: { damping: 15 } });
  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const scale = interpolate(entrance, [0, 1], [0.8, 1]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#2c3e50', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ opacity, transform: `scale(${scale})`, textAlign: 'center', padding: '40px', border: '4px solid #3498db', borderRadius: '15px' }}>
        <h1 style={{ fontSize: '70px', color: '#3498db', margin: '0 0 20px 0' }}>למידה ועבודה קשה</h1>
        <p style={{ fontSize: '28px', color: '#fff', margin: 0 }}>מתמודדים עם אתגרים וכותבים קוד</p>
      </div>
    </AbsoluteFill>
  );
};