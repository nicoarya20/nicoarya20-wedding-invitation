'use client';
import {
  Box,
  Button,
  Group,
  Paper,
  Select,
  Stack,
  Text,
  Textarea,
  TextInput,
  Title,
} from '@mantine/core';
import { IconSend, IconUser } from '@tabler/icons-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface Comment {
  name: string;
  message: string;
  attend: string;
  date: string;
}

export default function Kehadiran() {
  const [comments, setComments] = useState<Comment[]>([
    {
      name: 'Anton',
      message:
        'Happy Wedding mas Ferdy & mba Milna ❤️ Semoga langgeng dan menua bersama 🙏',
      attend: 'Hadir',
      date: '2 minggu, 1 hari lalu',
    },
  ]);

  const [form, setForm] = useState({
    name: '',
    message: '',
    attend: '',
  });

  const [counts, setCounts] = useState({ hadir: 0, tidakHadir: 0 });

  const handleSubmit = () => {
    if (!form.name || !form.message || !form.attend) return;

    setComments((prev) => [
      ...prev,
      {
        ...form,
        date: 'Baru saja',
      },
    ]);

    if (form.attend === 'Hadir')
      setCounts((c) => ({ ...c, hadir: c.hadir + 1 }));
    else setCounts((c) => ({ ...c, tidakHadir: c.tidakHadir + 1 }));

    setForm({ name: '', message: '', attend: '' });
  };

  return (
    <Box
      pt={20}
      style={{
        backgroundColor: '#f9f5f0',
        minHeight: '100vh',
        textAlign: 'center',
      }}
    >
      <Stack align="center" gap="md">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <Paper
            radius="xl"
            px="xl"
            py="xs"
            style={{
              backgroundColor: 'brown',
              color: 'white',
              boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
            }}
          >
            <Title order={3} fs="italic" fw={500}>
              Ucapkan Sesuatu
            </Title>
          </Paper>
        </motion.div>

        {/* Deskripsi */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: 'easeOut' }}
        >
          <Text c="#7b4a2d" maw={400} fz="sm">
            Doa restu Anda merupakan karunia yang sangat berarti bagi kami.
          </Text>
        </motion.div>

        {/* Counter */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: 'easeOut' }}
        >
          <Group mt="md">
            <Box
              bg="#e7fbe7"
              px="md"
              py="sm"
              style={{
                borderRadius: 12,
                width: 100,
              }}
            >
              <Text fz="lg" fw={700} c="green">
                {counts.hadir}
              </Text>
              <Text fz="xs">Hadir</Text>
            </Box>

            <Box
              bg="#fdeaea"
              px="md"
              py="sm"
              style={{
                borderRadius: 12,
                width: 100,
              }}
            >
              <Text fz="lg" fw={700} c="red">
                {counts.tidakHadir}
              </Text>
              <Text fz="xs">Tidak Hadir</Text>
            </Box>
          </Group>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8, ease: 'easeOut' }}
        >
          <Stack w="90%" maw={400} mt="lg">
            <TextInput
              placeholder="Nama"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              leftSection={<IconUser size={16} />}
            />

            <Textarea
              placeholder="Ucapan"
              minRows={3}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />

            <Select
              placeholder="Konfirmasi Kehadiran"
              data={['Hadir', 'Tidak Hadir']}
              value={form.attend}
              onChange={(v) => setForm({ ...form, attend: v || '' })}
            />

            <Button
              leftSection={<IconSend size={16} />}
              color="brown"
              radius="xl"
              style={{ backgroundColor: 'brown' }}
              onClick={handleSubmit}
            >
              KIRIM
            </Button>
          </Stack>
        </motion.div>

        {/* List Comment */}
        <Stack mt="xl" w="90%" maw={500} align="flex-start">
          {comments.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.1, duration: 0.6 }}
              style={{
                textAlign: 'left',
                width: '100%',
                backgroundColor: 'rgba(255,255,255,0.8)',
                borderRadius: 12,
                padding: '10px 15px',
                boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
              }}
            >
              <Text fw={700} c="#7b4a2d">
                {c.name}
              </Text>
              <Text fz="sm" c="#333" mt={2}>
                {c.message}
              </Text>
              <Text fz="xs" c="#8b5e3c" mt={4}>
                {c.date}{' '}
                <Text span fw={600} c="#7b4a2d">
                  Reply
                </Text>
              </Text>
            </motion.div>
          ))}
        </Stack>
      </Stack>
    </Box>
  );
}
