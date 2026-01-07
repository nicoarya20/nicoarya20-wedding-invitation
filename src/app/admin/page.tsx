'use client'
import { Box, Button, Group, Paper, Stack, Text, Title } from '@mantine/core';
import { IconEdit } from '@tabler/icons-react';


function Page() {
  return (
    <Box>
      <Stack gap="lg">
        <Stack gap={5}>
          <Group justify='space-between'>
            <Title order={2}>Dashboard</Title>
            <Button variant='outline' leftSection={<IconEdit size={16}/>}>Edit Data</Button>
          </Group>
          <Text size="sm" c="dimmed" mt={4}>
            Selamat datang di Admin Dashboard
          </Text>
        </Stack>

        <Paper withBorder radius="md" p="lg">
          <Title order={3} mb="md">
            Selamat Datang
          </Title>
          <Text size="sm">
            Ini adalah halaman utama dashboard admin. Anda dapat mengakses berbagai menu melalui sidebar di sebelah
            kiri. Pada tampilan mobile, gunakan tombol burger untuk membuka menu navigasi.
          </Text>
        </Paper>
      </Stack>
    </Box>
  );
}

export default Page;
