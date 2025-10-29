'use client';
import { useState } from 'react';
import { Box, Button, Card, Group, Image, Stack, Text } from '@mantine/core';
import { motion } from 'framer-motion';
import { IconGift, IconCopy } from '@tabler/icons-react';

export default function AmplopDigital() {
  const [showCard, setShowCard] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText('0403077230');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Box
      pt={80}
      style={{
        backgroundColor: '#f9f5f0',
        minHeight: '70vh',
        textAlign: 'center',
      }}
    >
      <Stack align="center" gap="lg">
        {/* Title */}
        <Box
          bg="brown"
          px="xl"
          py="sm"
          style={{
            borderRadius: '999px',
            boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
          }}
        >
          <Text c="white" fz="lg" fs="italic" fw={500}>
            Amplop Digital
          </Text>
        </Box>

        {/* Deskripsi */}
        <Text c="#7b4a2d" maw={400} fz="sm">
          Doa restu Anda merupakan karunia yang sangat berarti bagi kami,
          dan jika memberi adalah ungkapan tanda kasih,
          Anda dapat memberi kado secara cashless.
        </Text>

        {/* Tombol utama */}
        {!showCard && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Button
              leftSection={<IconGift size={18} />}
              radius="xl"
              color="brown"
              style={{ backgroundColor: 'brown' }}
              onClick={() => setShowCard(true)}
            >
              Kirim Hadiah
            </Button>
          </motion.div>
        )}

        {/* Kartu rekening muncul setelah klik */}
        {showCard && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card
              shadow="md"
              radius="lg"
              p="lg"
              style={{
                background: 'linear-gradient(135deg, #ffffff, #f5f5f5)',
                width: 320,
                position: 'relative',
              }}
            >
              {/* Logo & chip */}
              <Group justify="space-between" mb="md">
                <Box
                  style={{
                    width: 30,
                    height: 25,
                    backgroundColor: '#d4af37',
                    borderRadius: 4,
                  }}
                />
                <Image
                  src="/bca-logo.png"
                  alt="BCA"
                  style={{ width: 50, height: 'auto' }}
                />
              </Group>

              {/* Nomor Rekening */}
              <Text fz="lg" fw={600} c="#333">
                0403077230
              </Text>
              <Text fz="sm" c="#555">
                FERDI SETYAWAN
              </Text>

              {/* Tombol Copy */}
              <Button
                onClick={handleCopy}
                leftSection={<IconCopy size={16} />}
                variant="light"
                radius="md"
                mt="md"
                fullWidth
              >
                {copied ? 'Disalin!' : 'Copy'}
              </Button>
            </Card>
          </motion.div>
        )}
      </Stack>
    </Box>
  );
}
