'use client';
import { BackgroundImage, Box, Button, Stack, Text, Title, Container } from '@mantine/core';
import { motion } from 'framer-motion';
import MusicPlayer from '../component/musik';
import Profile from '../profile/page';
import NavbarBottom from '../component/navbar';
import Tanggal from '../tanggal/page';

export default function Home() {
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
              <Button color="brown" radius="xl" style={{ backgroundColor: '#8b4513' }}>
                Save The Date
              </Button>
            </motion.div>
          </Stack>
        </BackgroundImage>
      </Box>

      {/* PROFILE SECTION */}
      <Box id="profile"  style={{ backgroundColor: '#f9f5f0', minHeight: '100vh' }}>
        <Profile />
      </Box>


      {/* DATE SECTION */}
      <Box id="tanggal">
        <Tanggal/>
      </Box>

      {/* GALLERY SECTION */}
      <Box id="gallery" py={80} style={{ backgroundColor: '#f9f5f0' }}>
        <Container>
          <Title order={2} ta="center" mb={40} c="brown">Our Gallery</Title>
          {/* Add your gallery content here */}
        </Container>
      </Box>

      {/* INFO SECTION */}
      <Box id="info" py={80}>
        <Container>
          <Title order={2} ta="center" mb={40} c="brown">Event Information</Title>
          {/* Add your info content here */}
        </Container>
      </Box>

      <NavbarBottom />

      {/* Music Player */}
      <MusicPlayer />
    </Box>
  );
}
