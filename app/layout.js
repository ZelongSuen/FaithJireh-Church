import "./globals.css";

export const metadata = {
  title: "Faith Jireh Christian Church | 数字圣殿",
  description: "Faith Jireh Christian Church 数字圣殿"
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
