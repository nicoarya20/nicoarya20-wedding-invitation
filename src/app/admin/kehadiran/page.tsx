'use client'
import { Box, Paper, Stack, Table, TableTbody, TableTd, TableTh, TableThead, TableTr, Text, Title } from '@mantine/core';


function Page() {
  return (
    <Box>
      <Stack gap="lg">
        <Stack gap={5}>
          <Title order={2}>Kehadiran</Title>
          <Text size="sm" c="dimmed">
            Ini adalah halaman dashboard admin edit kehadiran tamu undangan.
          </Text>
        </Stack>

        <Paper withBorder radius="md" p="md">
          <Table>
            <TableThead>
              <TableTr>
                <TableTh>Nama</TableTh>
                <TableTh>Kehadiran</TableTh>
                <TableTh>Pesan</TableTh>
              </TableTr>
            </TableThead>

            <TableTbody>
              <TableTr>
                <TableTd></TableTd>
                <TableTd></TableTd>
                <TableTd></TableTd>
              </TableTr>
            </TableTbody>
          </Table>
        </Paper>

      </Stack>
    </Box>
  );
}

export default Page;
