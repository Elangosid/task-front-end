import Header from "./header";


type HeaderLayoutProps = {
    children: React.ReactNode;
};

const Layout: React.FC<HeaderLayoutProps> = ({ children }) => {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1 container mx-auto p-4">{children}</main>
        </div>
    );
};

export default Layout;
