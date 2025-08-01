import { useMediaQuery } from "@mui/material"
import { useTheme } from '@mui/material/styles'
import { Drawer, Navigation } from "../molecules"

export interface SidebarProps {
  menuEndpoint?: string;
}

const Sidebar: React.FC<SidebarProps> = () => {
  const theme = useTheme()  
  const downLG = useMediaQuery(theme.breakpoints.down('lg'))

  return downLG ? <Drawer /> : <Navigation />
}

export default Sidebar