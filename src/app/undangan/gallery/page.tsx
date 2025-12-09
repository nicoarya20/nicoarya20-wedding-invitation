'use client';
import { Box, Text } from '@mantine/core';

export default function Gallery() {
  return (
    <Box
      style={{
        position: 'relative',
        textAlign: 'center',
        color: '#5c2c0c',
        backgroundColor: '#faece2',
        overflow: 'hidden',
        minHeight: '100vh',
      }}
    >
      {/* Background image */}
      <Box
        style={{
          position: 'relative',
          height: '70vh',
          backgroundImage: 'url("/couple.jpg")', // ganti ke path gambar kamu
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          alignItems: 'center',
        }}
      >
        {/* Gradient overlay */}
        <Box
          style={{
            position: 'absolute',
            bottom: 0,
            width: '100%',
            height: '35%',
            background: 'linear-gradient(to top, #faece2 45%, rgba(250,236,226,0.7) 80%, transparent)',
          }}
        />
      </Box>
       {/* Gradient overlay */}
        <Box
          style={{
            position: 'absolute',
            top: 0,
            width: '100%',
            height: '55%',
            background: 'linear-gradient(to bottom, #FBF4F0 10%, rgba(250,236,226,0.7) 20%, transparent)',
          }}
        />


      {/* Text section */}
      <Box
        style={{
          position: 'relative',
          padding: '2rem 1.5rem',
          maxWidth: 700,
          margin: '0 auto',
        }}
      >
        <Text
          size="md"
          style={{
            lineHeight: 1.8,
            color: '#704b33',
          }}
        >
          Merupakan suatu kehormatan dan kebahagiaan bagi kami, apabila Bapak/Ibu/Saudara/i
          berkenan hadir dan memberikan doa restu. Atas kehadiran dan doa restunya, kami
          mengucapkan terima kasih.
        </Text>

        <Text
          mt="md"
          size="md"
          style={{
            color: '#704b33',
            fontStyle: 'italic',
          }}
        >
          Wassalamu’alaikum Wr. Wb.
        </Text>

        <Text
          mt="lg"
          size="xl"
          fw={700}
          style={{
            fontFamily: "'Dancing Script', cursive",
            color: '#5c2c0c',
          }}
          pb={100}
        >
          Ferdi & Milna
        </Text>
      </Box>
    </Box>
  );
}
