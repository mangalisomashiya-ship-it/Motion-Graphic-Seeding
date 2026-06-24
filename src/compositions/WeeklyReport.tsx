import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { framesAt30fps } from "../lib/fps";

const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scale = spring({ frame, fps, config: { damping: 12 } });
  const opacity = interpolate(frame, [0, framesAt30fps(15)], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0f0f23",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          fontSize: 72,
          fontWeight: "bold",
          color: "#fff",
          transform: `scale(${scale})`,
          opacity,
        }}
      >
        Weekly Report
      </div>
    </AbsoluteFill>
  );
};

const StatCard: React.FC<{ label: string; value: string }> = ({
  label,
  value,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14 } });

  return (
    <div
      style={{
        transform: `translateY(${interpolate(enter, [0, 1], [40, 0])}px)`,
        opacity: enter,
        backgroundColor: "#1e1e3a",
        padding: 32,
        borderRadius: 16,
        textAlign: "center",
        minWidth: 200,
      }}
    >
      <div style={{ fontSize: 48, fontWeight: "bold", color: "#6c63ff" }}>
        {value}
      </div>
      <div style={{ fontSize: 20, color: "#aaa", marginTop: 8 }}>{label}</div>
    </div>
  );
};

const MainContent: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0f0f23",
        justifyContent: "center",
        alignItems: "center",
        gap: 40,
        flexDirection: "row",
      }}
    >
      <Sequence from={0}>
        <StatCard label="Users" value="12,847" />
      </Sequence>
      <Sequence from={framesAt30fps(10)}>
        <StatCard label="Revenue" value="$84.2K" />
      </Sequence>
      <Sequence from={framesAt30fps(20)}>
        <StatCard label="Growth" value="+23%" />
      </Sequence>
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, framesAt30fps(20)], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0f0f23",
        justifyContent: "center",
        alignItems: "center",
        opacity,
      }}
    >
      <div style={{ fontSize: 36, color: "#888" }}>acme.com/dashboard</div>
    </AbsoluteFill>
  );
};

export const WeeklyReport: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={framesAt30fps(60)}>
        <Intro />
      </Sequence>
      <Sequence from={framesAt30fps(60)} durationInFrames={framesAt30fps(90)}>
        <MainContent />
      </Sequence>
      <Sequence from={framesAt30fps(150)}>
        <Outro />
      </Sequence>
    </AbsoluteFill>
  );
};