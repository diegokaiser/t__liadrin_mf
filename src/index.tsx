import r2wc from "@r2wc/react-to-web-component";
import { Sidebar } from "./components/organisms";
import { DrawerProvider } from "./providers/DrawerProvider";

const WC = r2wc(
  (props) => (
    <DrawerProvider>
      <Sidebar {...props} />
    </DrawerProvider>
  ),
  { props: { menuEndpoint: 'string' }, shadow: 'open' }
)

customElements.define('t-liadrin-sidebar', WC)
