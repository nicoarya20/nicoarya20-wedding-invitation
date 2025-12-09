// src/app/layout.tsx ✅ (tanpa 'use client')
import {
  Box,
  ColorSchemeScript,
  mantineHtmlProps,
  MantineProvider,
} from '@mantine/core';
import '@mantine/core/styles.css';

export const metadata = {
  title: 'Undangan Pernikahan',
  description: 'Undangan digital John & Jane',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript defaultColorScheme="light" />
        <link rel="shortcut icon" href="/favicon.svg" />
        <meta
          name="viewport"
          content="minimum-scale=1, initial-scale=1, width=device-width, user-scalable=no"
        />
      </head>
      <body
        style={{
          margin: 0,
          backgroundColor: '#000',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
        }}
      >
        <MantineProvider defaultColorScheme="light">
          <Box
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: 'min(100%, 400px)',
              height: '100vh',
              backgroundColor: '#111',
              boxShadow: '0 0 30px rgba(0,0,0,0.4)',
              borderRadius: 12,
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {children}
          </Box>
        </MantineProvider>
      </body>
    </html>
  );
}