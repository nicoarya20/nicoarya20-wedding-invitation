import { Box } from "@mantine/core";

export default function UndanganLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Box
      style={{
        minHeight: "100vh",
        backgroundColor: "#000", // background desktop
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Box
        style={{
          width: "100%",
          maxWidth: 400,
          minHeight: "100vh",
          backgroundColor: "#111",
          overflowY: "auto",
          boxShadow: "0 0 30px rgba(0,0,0,0.4)",
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
