/* eslint-disable react-hooks/exhaustive-deps */
'use client';
import type { PaperProps } from '@mantine/core';
import { Box, Button, Group, Paper, Stack, Text, Title } from '@mantine/core';
import { IconMap } from '@tabler/icons-react';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import AmplopDigital from '../component/atm';

const MotionPaper = motion(Paper as React.ComponentType<PaperProps>);

export default function Tanggal() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  const [isVisible, setIsVisible] = useState(false);

  const targetDate = new Date('2025-11-13T10:00:00');

  const handleClick = () => {
    // Ganti URL di bawah dengan link lokasi sebenarnya
    const mapsUrl = 'https://maps.app.goo.gl/fAssCJuEdYWGGqvQ9'; // contoh: Denpasar, Bali
    window.open(mapsUrl, '_blank'); // buka di tab baru
  };

  useEffect(() => {
    // ⏳ Animasi baru aktif setelah halaman selesai render di client
    const visibleTimer = setTimeout(() => setIsVisible(true), 5000);

    const timer = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference <= 0) {
        clearInterval(timer);
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / (1000 * 60)) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => {
      clearTimeout(visibleTimer);
      clearInterval(timer);
    };
  }, []);

  const countdownItems = [
    { label: 'Hari', value: timeLeft.days },
    { label: 'Jam', value: timeLeft.hours },
    { label: 'Menit', value: timeLeft.minutes },
    { label: 'Detik', value: timeLeft.seconds },
  ];

  return (
    <Box
      pt={80}
      style={{
        backgroundColor: '#f9f5f0',
        minHeight: '100vh',
        textAlign: 'center',
      }}
    >
      <Stack align="center" gap="xl">
        {/* Teks pembuka */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <Text fz="xl" fw={500} c="brown" fs="italic">
            Indahnya hari yang dinanti
          </Text>
        </motion.div>

        {/* Countdown */}
        <Group gap="md">
          {countdownItems.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + 0.2 * index, duration: 0.6 }}
            >
              <Box
                bg="brown"
                style={{
                  color: 'white',
                  borderRadius: 12,
                  padding: '10px 20px',
                  width: 60,
                }}
              >
                <Text fw={700}>{item.value}</Text>
                <Text fz="xs">{item.label}</Text>
              </Box>
            </motion.div>
          ))}
        </Group>

        {/* Card Section */}
        <Stack gap="xl" mt={40} w="90%" maw={500}>
          <MotionPaper
            shadow="md"
            radius="lg"
            p="lg"
            style={{
              backgroundColor: '#faefe4',
              color: '#7b4a2d',
              position: 'relative',
            }}
            initial={{ opacity: 0, y: 50 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <Title order={3} fw={500} fs="italic">
              Akad Nikah
            </Title>
            <Text mt="xs">Telah Dilaksanakan</Text>
            <Text mt="xs">Minggu, 28 September 2025</Text>
            <Text mt="xs">Pukul : 14.00 WIT</Text>
            <Text mt="xs">Tempat : Lombok Nusa Tenggara Barat</Text>
            <Box
              style={{
                position: 'absolute',
                right: 0,
                bottom: 0,
                backgroundImage: 'url(/leaf-right.png)',
                backgroundSize: 'contain',
                backgroundRepeat: 'no-repeat',
                width: 80,
                height: 80,
                opacity: 0.3,
              }}
            />
          </MotionPaper>

          <MotionPaper
            shadow="md"
            radius="lg"
            p="lg"
            style={{ backgroundColor: '#faefe4', color: '#7b4a2d' }}
            initial={{ opacity: 0, y: 50 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.1, duration: 0.8 }}
          >
            <Title order={3} fw={500} fs="italic">
              Resepsi
            </Title>
            <Text mt="xs">Rabu, 12 November 2025</Text>
            <Text mt="xs">Pukul : Bebas</Text>
            <Text mt="xs">
              Tempat : Dusun Krajan, Desa Tamansuruh, Kec. Glagah, Kab. Banyuwangi
            </Text>
          </MotionPaper>

          <MotionPaper
            shadow="md"
            radius="lg"
            p="lg"
            style={{ backgroundColor: '#faefe4', color: '#7b4d2d' }}
            initial={{ opacity: 0, y: 50 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.4, duration: 0.8 }}
          >
            <Title order={3} fw={500} fs="italic">
              Resepsi, Jaranan & Arak &quot;An
            </Title>
            <Text mt="xs">Kamis, 13 November 2025</Text>
            <Text mt="xs">Pukul : 10.00 WIB – Selesai</Text>
            <Text mt="xs">
              Tempat : Dusun Krajan, Desa Tamansuruh, Kec. Glagah, Kab. Banyuwangi
            </Text>
          </MotionPaper>

          <motion.div>
            <Box pb={20}>
              <Button bg={"brown"} leftSection={<IconMap size={20} />} onClick={handleClick}>
                Lihat Lokasi
              </Button>
            </Box>
          </motion.div>
          <AmplopDigital />
        </Stack>
      </Stack>
    </Box>
  );
}
