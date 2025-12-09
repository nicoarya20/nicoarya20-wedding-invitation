/* eslint-disable react-hooks/set-state-in-effect */
// src/app/undangan/component/musik.tsx
'use client';

import { ActionIcon } from '@mantine/core';
import { IconMusic, IconMusicOff } from '@tabler/icons-react';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { globalAudio } from '../../../lib/audio';





export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    // Sinkronisasi status awal
    if (globalAudio) {
      setIsPlaying(!globalAudio.paused);
    }
  }, []);

  const togglePlay = () => {
    if (!globalAudio) return;

    if (isPlaying) {
      globalAudio.pause();
      setIsPlaying(false);
    } else {
      globalAudio.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  if (!mounted) return null;

  return createPortal(
    <motion.div
      animate={{ rotate: isPlaying ? 360 : 0 }}
      transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
      style={{
        position: "fixed",
        left: 150,
        bottom: 100,
        transform: "translateX(-50%)",
        zIndex: 100,
        width: "100%",
        display: "flex",
        justifyContent: "center",
        pointerEvents: "auto",
      }}
    >
      <ActionIcon
        onClick={togglePlay}
        radius="xl"
        size="xl"
        variant="filled"
        color="brown"
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
        style={{
          background: isPlaying ? 'brown' : '#b08968',
        }}
      >
        {isPlaying ? <IconMusic size={18} color="white" /> : <IconMusicOff size={24} color="white" />}
      </ActionIcon>
    </motion.div>,
    document.body
  );
}