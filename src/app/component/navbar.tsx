'use client'
import { ActionIcon, Group, Paper } from "@mantine/core";
import { IconCalendar, IconHeart, IconHome, IconInfoCircle, IconPhoto } from "@tabler/icons-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function NavbarBottom() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = ['home', 'profile', 'tanggal', 'gallery', 'info'];

    const observer = new IntersectionObserver(
      (entries) => {
        // Sort entries by intersection ratio (yang paling visible)
        const sortedEntries = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => {
            const ratioA = a.intersectionRatio ?? 0;
            const ratioB = b.intersectionRatio ?? 0;
            return ratioB - ratioA;
          });
        
        // Safe check dengan optional chaining
        const topEntry = sortedEntries[0];
        if (topEntry?.target.id) {
          setActiveSection(topEntry.target.id);
        }
      },
      {
        threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5], // Multiple checkpoints
        rootMargin: '-100px 0px -50% 0px' // Fokus area detection di tengah-atas
      }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavigate = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(id);
    }
  };

  const menu = [
    { icon: <IconHome size={20} />, label: "Home", href: "home" },
    { icon: <IconHeart size={20} />, label: "Love", href: "profile" },
    { icon: <IconCalendar size={20} />, label: "Tanggal", href: "tanggal" },
    { icon: <IconInfoCircle size={20} />, label: "Info", href: "info" },
    { icon: <IconPhoto size={20} />, label: "Gallery", href: "gallery" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      style={{
        position: "fixed",
        left: "0",
        bottom: 20,
        transform: "translateX(-50%)",
        zIndex: 100,
        width: "100%",
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <Paper
        shadow="md"
        radius="xl"
        p="xs"
        style={{
          pointerEvents: "auto",
          backgroundColor: "brown",
          width: "90%",
          maxWidth: 360,
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          border: "2px solid #d6bca6",
          boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
        }}
      >
        <Group justify="space-between" style={{ width: "100%" }}>
          {menu.map((item, index) => {
            const active = activeSection === item.href;
            return (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.3 + index * 0.1,
                  duration: 0.5,
                  ease: "easeOut",
                }}
              >
                <ActionIcon
                  variant="transparent"
                  onClick={() => handleNavigate(item.href)}
                  radius="xl"
                  style={{
                    color: active ? "#fff" : "#f3e2d2",
                    backgroundColor: active ? "#d5a377" : "transparent",
                    transform: active ? "scale(1.2)" : "scale(1)",
                    boxShadow: active ? "0 0 10px rgba(255,255,255,0.5)" : "none",
                    transition: "all 0.25s ease",
                  }}
                >
                  {item.icon}
                </ActionIcon>
              </motion.div>
            );
          })}
        </Group>
      </Paper>
    </motion.div>
  );
  
}