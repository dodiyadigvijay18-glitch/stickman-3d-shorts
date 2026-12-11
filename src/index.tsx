import React from 'react';
import {AbsoluteFill, Audio, Composition, registerRoot, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';

const Stickman: React.FC<{position: [number, number, number]; color?: string; wave?: boolean}> = ({position, color = '#ffffff', wave = false}) => {
  const frame = useCurrentFrame();
  const arm = wave ? Math.sin(frame * 0.25) * 0.6 + 0.8 : Math.sin(frame * 0.1) * 0.15;
  return (
    <group position={position}>
      <mesh position={[0, 1.55, 0]}><sphereGeometry args={[0.32, 24, 24]} /><meshStandardMaterial color={color} /></mesh>
      <mesh position={[-0.1, 1.6, 0.28]}><sphereGeometry args={[0.04, 12, 12]} /><meshStandardMaterial color="#111" /></mesh>
      <mesh position={[0.1, 1.6, 0.28]}><sphereGeometry args={[0.04, 12, 12]} /><meshStandardMaterial color="#111" /></mesh>
      <mesh position={[0, 0.85, 0]}><cylinderGeometry args={[0.06, 0.06, 0.8, 12]} /><meshStandardMaterial color={color} /></mesh>
      <mesh position={[-0.28, 1.0, 0]} rotation={[0, 0, -0.4]}><cylinderGeometry args={[0.04, 0.04, 0.6, 10]} /><meshStandardMaterial color={color} /></mesh>
      <mesh position={[0.28, 1.05, 0]} rotation={[0, 0, arm]}><cylinderGeometry args={[0.04, 0.04, 0.6, 10]} /><meshStandardMaterial color={color} /></mesh>
      <mesh position={[-0.14, 0.25, 0]} rotation={[0, 0, -0.1]}><cylinderGeometry args={[0.045, 0.045, 0.6, 10]} /><meshStandardMaterial color={color} /></mesh>
      <mesh position={[0.14, 0.25, 0]} rotation={[0, 0, 0.1]}><cylinderGeometry args={[0.045, 0.045, 0.6, 10]} /><meshStandardMaterial color={color} /></mesh>
    </group>
  );
};

const StickmanShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{backgroundColor: '#1a233a'}}>
      <Audio src={staticFile('voiceover.wav')} />
      <ThreeCanvas width={width} height={height}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[3, 6, 4]} intensity={1.3} />
        <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[20, 20]} /><meshStandardMaterial color="#2d6a4f" /></mesh>
        <Stickman position={[0, 0, 0.5]} color="#ffffff" wave />
        <Stickman position={[-1.4, 0, -1.5]} color="#ffd166" />
      </ThreeCanvas>
      <div style={{position: 'absolute', bottom: 180, width: '100%', textAlign: 'center', fontFamily: 'sans-serif', fontWeight: 900, fontSize: 54, color: frame % 30 < 15 ? '#ffe600' : '#fff', textShadow: '0 4px 12px rgba(0,0,0,0.9)'}}>
        3D STICKMAN READY!
      </div>
    </AbsoluteFill>
  );
};

registerRoot(() => <Composition id="StickmanShort" component={StickmanShort} durationInFrames={150} fps={30} width={720} height={1280} />);
