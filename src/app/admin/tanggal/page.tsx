/* eslint-disable react-hooks/exhaustive-deps */
'use client'
import { Box, Button, Group, Paper, Stack, Text, Title } from '@mantine/core';
import { IconEdit } from '@tabler/icons-react';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';


function Page() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  const [isVisible, setIsVisible] = useState(false);

  const targetDate = new Date('2025-11-13T10:00:00');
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
    <Box>
      <Stack gap="lg">
        <Group justify='space-between'>
         <Stack gap={5}>
          <Title order={2}>Tanggal</Title>
          <Text size="sm" c="dimmed">
            Ini adalah halaman dashboard admin edit tanggal acara.
          </Text>
        </Stack>
        <Button c={"black"} style={{borderColor: "black"}} variant='outline' leftSection={<IconEdit color='black' size={16} />}>Edit Data</Button>
        </Group>
        <Paper withBorder radius="md" p="md">
          <Stack gap={"xs"}>
            <Text size="sm" c="dimmed" fw={500}>
              Indahnya Hari Yang Dinanti
            </Text>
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
                    bg="gray"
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

          </Stack>
        </Paper>

      </Stack>
    </Box>
  );
}

export default Page;
