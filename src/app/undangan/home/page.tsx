'use client';
import { BackgroundImage, Box, Button, Stack, Text, Title } from '@mantine/core';
import { motion } from 'framer-motion';
import MusicPlayer from '../component/musik';
import NavbarBottom from '../component/navbar';
import Gallery from '../gallery/page';
import Kehadiran from '../kehadiran/page';
import Profile from '../profile/page';
import Tanggal from '../tanggal/page';

export default function Home() {
  const handleNavigate = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };
  return (
    <Box>
      {/* HOME SECTION */}
      <Box id="home" style={{ minHeight: '100vh', position: 'relative' }}>
        <BackgroundImage src="/couple.jpg" radius="xs" h="100vh" style={{ position: 'relative' }}>
          <Box
            style={{
              zIndex: 1,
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
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
            >
              <Text fz="sm" c="brown" fw={500}>
                The Wedding of
              </Text>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 1, ease: 'easeOut' }}
            >
              <Title order={1} fw={700} c="brown" style={{ textShadow: '0 2px 6px rgba(0,0,0,0.3)' }}>
                John & Jane
              </Title>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 1, ease: 'easeOut' }}
            >
              <Text fz="sm" c="brown">
                Kamis, 13 November 2025
              </Text>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 1, ease: 'easeOut' }}
            >
              <Button onClick={() => handleNavigate('tanggal')} color="brown" radius="xl" style={{ backgroundColor: 'brown' }}>
                Save The Date
              </Button>
            </motion.div>
          </Stack>
        </BackgroundImage>
      </Box>

      {/* PROFILE SECTION */}
      <Box id="profile" style={{ backgroundColor: '#f9f5f0', minHeight: '100vh' }}>
        <Profile />
      </Box>


      {/* DATE SECTION */}
      <Box id="tanggal">
        <Tanggal />
      </Box>


      {/* INFO SECTION */}
      <Box id="info">
        <Kehadiran />
      </Box>

      {/* GALLERY SECTION */}
      <Box id="gallery" style={{ backgroundColor: '#faece2' }}>
        <Gallery />
      </Box>

      <NavbarBottom />

      {/* Music Player */}
      <Box>
        <MusicPlayer />
      </Box>
    </Box>
  );
}