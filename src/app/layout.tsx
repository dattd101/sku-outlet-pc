import type {Metadata} from 'next';
import './globals.css';
export const metadata:Metadata={title:'SKU OUTLET PC | Danh mục linh kiện PC',description:'Tra cứu model, thông số và giá linh kiện PC.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="vi"><body>{children}</body></html>}
