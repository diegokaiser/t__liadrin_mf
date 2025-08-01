import Box from '@mui/material/Box'
import Drawer from '@mui/material/Drawer'
import { useDrawer } from './../../hooks/useDrawer'
import { constants } from '../../lib/constants';
import Menu from './Menu'
const menu = constants.sidebarMenu
const mainColor = '#4680FF'
const textColor = '#5B6B79';
const pathname = '/'

export interface SidebarProps {
  menuEndpoint?: string;
}

const MainDrawer: React.FC<SidebarProps> = () => {
  const { drawerOpen, toggleDrawer } = useDrawer()

  return (
    <Box component="nav">
      <Drawer
        open={drawerOpen}
        onClose={() => toggleDrawer(!drawerOpen)}
      >
        <Menu menu={menu} mainColor={mainColor} textColor={textColor} pathname={pathname} />
      </Drawer>
    </Box>
  )
}

export default MainDrawer