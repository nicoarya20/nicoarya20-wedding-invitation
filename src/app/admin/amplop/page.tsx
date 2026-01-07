'use client'
import { Box, Button, Card, Group, Image, Paper, Stack, Text, Title } from '@mantine/core';
import { IconCopy, IconEdit, IconGift } from '@tabler/icons-react';
import { useState } from 'react';
import { motion } from 'framer-motion';


function Page() {
  const [showCard, setShowCard] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText('0403077230');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <Box>
      <Stack gap="lg">
        <Stack gap={5}>
          <Group justify='space-between'>
            <Title order={2}>Amplop</Title>
            <Button c={"black"} style={{ borderColor: "black" }} variant='outline' leftSection={<IconEdit size={16} />}>Edit Data</Button>
          </Group>
          <Text size="sm" c="dimmed">
            Ini adalah halaman dashboard admin edit amplop.
          </Text>
        </Stack>

        <Paper withBorder radius="md" p="md">
          <Stack align="center" gap="lg">
            <Text fz="sm">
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
        </Paper>

      </Stack>
    </Box>
  );
}

export default Page;
