import { IconCalendar, IconClipboardCheck, IconHome, IconMail, IconPhoto, IconUser } from "@tabler/icons-react"

const navBar = [
    {
        id: "Home",
        href: "/admin/home",
        label: "Home",
        icon: <IconHome size={20}/>
            
    },
    {
        id: "Profile",
        href: "/admin/profile",
        label: "Profile",
        icon: <IconUser size={20}/>
    },
    {
        id: "Tanggal",
        href: "/admin/tanggal",
        label: "Tanggal",
        icon: <IconCalendar size={20}/>
    },
    {
        id: "Amplop",
        href: "/admin/amplop",
        label: "Amplop",
        icon: <IconMail size={20}/>
    },
    {
        id: "Kehadiran",
        href: "/admin/kehadiran",
        label: "Kehadiran",
        icon: <IconClipboardCheck size={20}/>
    },
    {
        id: "Gallery",
        href: "/admin/gallery",
        label: "Gallery",
        icon: <IconPhoto size={20}/>
    }
]
export default navBar