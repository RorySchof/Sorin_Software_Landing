import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#efe8db",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 3,
            top: 3,
            width: 16,
            height: 16,
            border: "1.5px solid #3f4d3c",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 13,
            top: 13,
            width: 16,
            height: 16,
            background: "#3f4d3c",
          }}
        />
      </div>
    ),
    size,
  );
}
