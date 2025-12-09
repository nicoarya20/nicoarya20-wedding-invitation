'use client';
import { Box, Card, Image, Paper, Stack, Text } from '@mantine/core';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Profile() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Aktifkan animasi setelah komponen mount
    const timer = setTimeout(() => setIsVisible(true), 2000); // bisa atur delay
    return () => clearTimeout(timer);
  }, []);

  return (
    <Box bg={'#f3e2d2'}>
      <Stack gap={"xs"} align="center" justify="flex-start" pb={40}>
        {/* Bismillah */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <Text pt={20} ta={"center"} fw={700} c="brown" style={{ textShadow: '0 2px 6px rgba(0,0,0,0.3)' }}>
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </Text>
        </motion.div>

        {/* Salam */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.8, ease: 'easeOut' }}
        >
          <Text ta={"center"} fz={"xs"} fw={"bold"} c="brown">
            Assalamualaikum Wr. Wb.
          </Text>
        </motion.div>

        {/* Undangan */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8, ease: 'easeOut' }}
        >
          <Text ta={"center"} fz={"xs"} c="brown">
            Tanpa mengurangi rasa hormat, kami mengundang Bapak/Ibu/Saudara/i serta kerabat sekalian untuk menghadiri acara pernikahan kami:
          </Text>
        </motion.div>

        {/* Foto Cowok */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.9, duration: 0.8, ease: 'easeOut' }}
        >
          <Box pt={30} px={30}>
            <Paper radius="md" bg="white" withBorder style={{ borderColor: "#8b4513", borderWidth: 2 }}>
              <Image w={250} radius="md" src={"/dummycowok.jpg"} alt="dummycowok" />
            </Paper>
          </Box>
        </motion.div>

        {/* Nama Cowok */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <Text style={{ fontFamily: "fantasy" }} fw={700} ta={"center"} fz={"h3"} c="brown">
            John Doe
          </Text>
          <Text ta={"center"} fz={"xs"} c="brown">
            Putra Pertama dari Bapak Robert & Ibu Sarah
          </Text>
        </motion.div>

        {/* & Symbol */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <Text py={20} style={{ fontFamily: "fantasy" }} fw={700} ta={"center"} fz={"h3"} c="brown">
            &
          </Text>
        </motion.div>

        {/* Foto Cewek */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 1.8, duration: 0.8 }}
        >
          <Box px={30}>
            <Paper radius="md" bg="white" withBorder style={{ borderColor: "#8b4513", borderWidth: 2 }}>
              <Image w={250} radius="md" src={"/dummycewek.jpg"} alt="dummycewek" />
            </Paper>
          </Box>
        </motion.div>

        {/* Nama Cewek */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 2.1, duration: 0.8 }}
        >
          <Text style={{ fontFamily: "fantasy" }} fw={700} ta={"center"} fz={"h3"} c="brown">
            Aulia Rahman
          </Text>
          <Text ta={"center"} fz={"xs"} c="brown" pb={20}>
            Putri Pertama dari Bapak Robert & Ibu Sarah
          </Text>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 2.1, duration: 0.8 }}
        >
          <Box px={25} pb={120}> <Stack gap={"xs"}>
            <Card withBorder style={{ borderColor: "#8b4513", borderWidth: 2 }} bg={"brown"} radius={"lg"}>
              <Stack gap={"xs"}>
                <Text fw={"bold"} ta={"center"} fz={"sm"} c="white">
                  Perjalanan Cerita Kami
                </Text>
              </Stack>
            </Card>
            <Paper radius="md" bg="white" withBorder style={{ borderColor: "#8b4513", borderWidth: 2 }}>
              <Image h={"auto"} radius={"lg"} src={"testcouple1.png"} alt="testcouple" />
            </Paper>
            <Text ta={"center"} fz={"xs"} c="brown">
              Bertemu 23 Februari 2020
              LDR Indonesia-Arab Saudy 5 tahun
              Akad 28 September 2025
              Resepsi 12-13 November 2025
            </Text>
          </Stack>
          </Box>
        </motion.div>
      </Stack>
    </Box>
  );
}
