'use client'
import { Box, Button, Group, Image, Paper, SimpleGrid, Stack, Text, Title } from '@mantine/core';
import { IconEdit } from '@tabler/icons-react';


function Page() {
  return (
    <Box>
      <Stack gap="lg">
        <Stack gap={5}>
          <Group justify='space-between'>
            <Title order={2}>Profile</Title>
            <Button c={"black"} style={{borderColor: "black"}} variant='outline' leftSection={<IconEdit size={16} />}>Edit Data</Button>
          </Group>
          <Text size="sm" c="dimmed">
            Ini adalah halaman dashboard admin edit profile pengantin.
          </Text>
        </Stack>

        <SimpleGrid visibleFrom='md' cols={2}>
          <Paper withBorder radius="md" p="md">
            <Group justify="space-between">
              <div>
                <Text size="sm" c="dimmed" fw={500}>
                  Pengantin Pria
                </Text>
                <Image w={{ base: 200, md: 300 }} h={{ base: 200, md: 300 }} src={"/dummycowok.jpg"} alt="dummycowok" />
                <Text size="xl" fw={700} mt={4}>
                  Roni Syahrul Gunawan
                </Text>
                <Text size="sm" c="dimmed" fw={500}>
                  Putra Pertama dari Bapak Abdul Hamid
                </Text>
              </div>
            </Group>
          </Paper>
          <Paper withBorder radius="md" p="md">
            <Group justify="space-between">
              <div>
                <Text size="sm" c="dimmed" fw={500}>
                  Pengantin Wanita
                </Text>
                <Image w={{ base: 200, md: 300 }} h={{ base: 200, md: 300 }} src={"/dummycewek.jpg"} alt="dummycowok" />
                <Text size="xl" fw={700} mt={4}>
                  Sari Cantika Putri
                </Text>
                <Text size="sm" c="dimmed" fw={500}>
                  Putri Pertama dari Bapak Sugiono
                </Text>
              </div>
            </Group>
          </Paper>
        </SimpleGrid>

         <SimpleGrid hiddenFrom='md' cols={1}>
          <Paper withBorder radius="md" p="md">
            <Group justify="space-between">
              <div>
                <Text size="sm" c="dimmed" fw={500}>
                  Pengantin Pria
                </Text>
                <Image w={{ base: 200, md: 300 }} h={{ base: 200, md: 300 }} src={"/dummycowok.jpg"} alt="dummycowok" />
                <Text size="xl" fw={700} mt={4}>
                  Roni Syahrul Gunawan
                </Text>
                <Text size="sm" c="dimmed" fw={500}>
                  Putra Pertama dari Bapak Abdul Hamid
                </Text>
              </div>
            </Group>
          </Paper>
          <Paper withBorder radius="md" p="md">
            <Group justify="space-between">
              <div>
                <Text size="sm" c="dimmed" fw={500}>
                  Pengantin Wanita
                </Text>
                <Image w={{ base: 200, md: 300 }} h={{ base: 200, md: 300 }} src={"/dummycewek.jpg"} alt="dummycowok" />
                <Text size="xl" fw={700} mt={4}>
                  Sari Cantika Putri
                </Text>
                <Text size="sm" c="dimmed" fw={500}>
                  Putri Pertama dari Bapak Sugiono
                </Text>
              </div>
            </Group>
          </Paper>
        </SimpleGrid>
        <Paper withBorder radius="md" p="md">
          <Stack gap={"xs"}>
            <Text size="sm" c="dimmed" fw={500}>
              Perjalanan Cerita Kami
            </Text>
            <Image w={{ base: 200, md: 300 }} h={{ base: 200, md: 300 }} src={"/testcouple1.png"} alt="dummycowok" />
            <Text ta={"justify"} size="sm" fw={500}>
              Bertemu 23 Februari 2020 LDR Indonesia-Arab Saudy 5 tahun Akad 28 September 2025 Resepsi 12-13 November 2025
            </Text>
          </Stack>
        </Paper>

      </Stack>
    </Box>
  );
}

export default Page;
