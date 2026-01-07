'use client'
import { Box, Button, Group, Paper, SimpleGrid, Stack, Text, Title } from '@mantine/core';
import { IconEdit } from '@tabler/icons-react';


function Page() {
  return (
    <Box>
      <Stack gap="lg">
        <Stack gap={5}>
          <Group justify='space-between'>
            <Title order={2}>Home</Title>
            <Button variant='outline' c={"black"} style={{borderColor: "black"}} leftSection={<IconEdit size={16}/>}>Edit Data</Button>
          </Group>
          <Text size="sm" c="dimmed">
            Ini adalah halaman dashboard admin edit home nama pengantin.
          </Text>
        </Stack>

        <SimpleGrid visibleFrom='md' cols={2}>
          <Paper withBorder radius="md" p="md">
            <Group justify="space-between">
              <div>
                <Text size="sm" c="dimmed" fw={500}>
                  The Wedding Of
                </Text>
                <Text size="xl" fw={700} mt={4}>
                  Roni & Sari
                </Text>
              </div>
            </Group>
          </Paper>
          <Paper withBorder radius="md" p="md">
            <Group justify="space-between">
              <div>
                <Text size="sm" c="dimmed" fw={500}>
                  Date
                </Text>
                <Text size="xl" fw={700} mt={4}>
                  Kamis, 13 November 2025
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
                  The Wedding Of
                </Text>
                <Text size="xl" fw={700} mt={4}>
                  Roni & Sari
                </Text>
              </div>
            </Group>
          </Paper>
          <Paper withBorder radius="md" p="md">
            <Group justify="space-between">
              <div>
                <Text size="sm" c="dimmed" fw={500}>
                  Date
                </Text>
                <Text size="xl" fw={700} mt={4}>
                  Kamis, 13 November 2025
                </Text>
              </div>
            </Group>
          </Paper>
        </SimpleGrid>
      </Stack>
    </Box>
  );
}

export default Page;
