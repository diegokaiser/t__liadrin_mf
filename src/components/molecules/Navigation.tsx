import Menu from './Menu';
import { constants } from '../../lib/constants';
const menu = constants.sidebarMenu
const mainColor = '#4680FF'
const textColor = '#5B6B79';
const pathname = '/'

export interface SidebarProps {
  menuEndpoint?: string;
}
 
const Navigation: React.FC<SidebarProps> = () => {
  return <Menu menu={menu} mainColor={mainColor} textColor={textColor} pathname={pathname} />
}  
 
export default Navigation