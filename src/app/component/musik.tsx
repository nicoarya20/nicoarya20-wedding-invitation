'use client';
import { ActionIcon } from '@mantine/core';
import { IconMusic, IconMusicOff } from '@tabler/icons-react';
import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const hasOpened = localStorage.getItem('wedding_opened');
    if (hasOpened === 'true') {
      // auto play setelah user interaksi dari splash
      audioRef.current?.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/bg-music.mp3" loop />
      <motion.div
        animate={{ rotate: isPlaying ? 360 : 0 }}
        transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'fixed',
          bottom: 90,
          right: 20,
          zIndex: 9999,
        }}
      >
        <ActionIcon
          onClick={togglePlay}
          radius="xl"
          size="xl"
          variant="filled"
          color="brown"
          style={{
            background: isPlaying ? '#8b4513' : '#b08968',
          }}
        >
         {isPlaying ? <IconMusic size={18} /> : <IconMusicOff size={24} />}
        </ActionIcon>
      </motion.div>
    </>
  );
}
