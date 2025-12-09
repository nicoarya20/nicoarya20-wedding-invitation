'use client';
import { BackgroundImage, Box, Button, Stack, Text } from '@mantine/core';
import { IconMail } from '@tabler/icons-react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { globalAudio } from '../../../lib/audio';


export default function Splash() {
  const router = useRouter();

  const handleOpenInvitation = () => {
    localStorage.setItem('wedding_opened', 'true');

    // 🔊 PUTAR MUSIK DI SINI — ini diizinkan karena dalam event handler
    if (globalAudio) {
      globalAudio
        .play()
        .catch(e => console.warn('Autoplay gagal:', e));
    }

    router.push('/undangan/home');
  };

  return (
    <BackgroundImage src="/couple.jpg" radius="xs" h="100vh" style={{ position: 'relative' }}>
      {/* Gradasi bawah */}
      <Box
        style={{
          position: 'absolute',
          background: 'linear-gradient(to top, #f3e2d2 30%, transparent 90%)',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '60%',
          pointerEvents: 'none',
        }}
      />

      <Stack
        gap="xs"
        align="center"
        justify="flex-end"
        h="100vh"
        pb={160}
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
        }}
      >
        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
          <Text fz="sm" c="brown" fw={500}>
            The Wedding of
          </Text>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 1 }}>
          <Text fz="xl" fw={700} c="brown" style={{ textShadow: '0 2px 6px rgba(0,0,0,0.3)' }}>
            John Doe & Jane Doe
          </Text>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 1 }}>
          <Text fz="sm" c="brown">
            Kamis, 13 November 2025
          </Text>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 1 }}>
          <Button
            onClick={handleOpenInvitation}
            leftSection={<IconMail size={20} />}
            radius="xl"
            variant="filled"
            color="brown"
            style={{ backgroundColor: '#8b4513' }}
          >
            Buka Undangan
          </Button>
        </motion.div>
      </Stack>
    </BackgroundImage>
  );
}
