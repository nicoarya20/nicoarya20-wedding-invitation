'use client'
import { AppShell, AppShellHeader, AppShellNavbar, Burger, Group, Image, NavLink, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import _ from "lodash";
import { useSelectedLayoutSegments } from 'next/navigation';
import navBar from './lib/list_PageAdmin';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [opened, { toggle }] = useDisclosure();
  const segments = useSelectedLayoutSegments().map((s) => _.lowerCase(s));

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{ width: 250, breakpoint: 'sm', collapsed: { mobile: !opened } }}
      padding="md"
    >
      <AppShellHeader>
        <Group h="100%" px="md" gap={10}>
          <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
          <Group gap={3}>
            <Image src={"/logo.png"} alt='' w={50} h={50} />
            <Title order={4}>Admin Web Wedding</Title>
          </Group>
        </Group>
      </AppShellHeader>
      <AppShellNavbar p="md">
        {navBar.map((item) => {
          const isParentActive = segments.includes(_.lowerCase(item.label));
          return (
            <NavLink 
            key={item.id} 
            leftSection={item.icon} 
            href={item.href} 
            label={item.label} 
            c={isParentActive ? "black" : "#838383FF"}
            bg={isParentActive ? "#D7DEE9FF" :  "white"} 
            style={{cursor: "pointer"}}
            />
          )
        })}
      </AppShellNavbar>
      <AppShell.Main>
        {children}
      </AppShell.Main>
    </AppShell>
  );
}