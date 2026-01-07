'use client'
import { Box, Button, Group, Paper, SimpleGrid, Stack, Text, Title } from '@mantine/core';
import { IconImageInPicture, IconPlus } from '@tabler/icons-react';


function Page() {
  return (
    <Box>
      <Stack gap="lg">
       <Stack gap={5}>
          <Group justify='space-between'>
            <Title order={2}>Gallery</Title>
            <Button c={"black"} style={{borderColor: "black"}} variant='outline' leftSection={<IconPlus size={16} />}>Tambah Data</Button>
          </Group>
          <Text size="sm" c="dimmed">
            Ini adalah halaman dashboard admin edit gallery pengantin.
          </Text>
        </Stack>

        <Paper withBorder radius="md" p="md">
          <SimpleGrid cols={{ base: 1, sm: 2 }}>
            <IconImageInPicture size={90}/>
            <IconImageInPicture size={90}/>
            <IconImageInPicture size={90}/>
          </SimpleGrid>
        </Paper>

      </Stack>
    </Box>
  );
}

export default Page;
