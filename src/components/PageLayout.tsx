import type { ReactNode } from "react";
import Box from "@mui/material/Box";

export default function PageLayout({
  sidebar,
  children,
}: {
  sidebar: ReactNode;
  children: ReactNode;
}) {
  return (
    <Box sx={{ display: "flex", minHeight: "calc(100vh - 122px)", bgcolor: "#f0eeeb" }}>
      <Box component="aside" sx={{ width: 300, flexShrink: 0 }}>
        <Box sx={{ px: 3, py: 3, position: "sticky", top: 0 }}>
          {sidebar}
        </Box>
      </Box>
      <Box component="main" sx={{ flex: 1, minWidth: 0 }}>
        {children}
      </Box>
    </Box>
  );
}
