'use client'
import { AppShell, AppShellHeader, AppShellNavbar, Burger, Group, Image, NavLink, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import _ from "lodash";
import { useSelectedLayoutSegments } from 'next/navigation';
import colors from './lib/colors';
import navBar from './lib/list_PageAdmin';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [opened, { toggle }] = useDisclosure();
  const segments = useSelectedLayoutSegments().map((s) => _.lowerCase(s));

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{ width: 300, breakpoint: 'sm', collapsed: { mobile: !opened } }}
      padding="md"
      bg={colors['Cream White']}

    >
      <AppShellHeader
        bg={colors['Cream White']}
        style={{
          padding: '0 16px'
        }}
        px={{ base: 'sm', sm: 'md' }}
        py={{ base: 'xs', sm: 'sm' }}
      >
        <Group h="100%" px="md">
          <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
          <Group>
            <Image src={"/logo.png"} alt='' w={50} h={50} />
            <Title order={4} c={colors['Deep Brown']}>Admin Web Wedding</Title>
          </Group>
        </Group>
      </AppShellHeader>
      <AppShellNavbar p={{ base: 'xs', sm: 'sm' }} bg={colors['Cream White']}>
        {navBar.map((item) => {
          const isParentActive = segments.includes(_.lowerCase(item.label));
          return (
            <NavLink c={isParentActive ? colors['Deep Brown'] : colors['Deep Brown']} key={item.id} leftSection={item.icon} href={item.href} label={item.label} bg={isParentActive ? colors['Soft Beige'] :  colors['Cream White']} variant="light" />
          )
        })}
      </AppShellNavbar>
      <AppShell.Main bg={colors['Cream White']}>
        {children}
      </AppShell.Main>
    </AppShell>
  );
}