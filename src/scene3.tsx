import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const Scene3 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entrance = spring({ frame, fps, config: { damping: 15 } });
  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const scale = interpolate(entrance, [0, 1], [0.8, 1]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#1a1a1a', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ opacity, transform: `scale(${scale})`, textAlign: 'center', padding: '40px', border: '4px solid #27ae60', borderRadius: '15px' }}>
        <h1 style={{ fontSize: '70px', color: '#27ae60', margin: '0 0 20px 0' }}>הצלחה ומבט לעתיד</h1>
        <p style={{ fontSize: '28px', color: '#fff', margin: 0 }}>דנה מוכנה לשלב הבא בקריירה</p>
      </div>
    </AbsoluteFill>
  );
};