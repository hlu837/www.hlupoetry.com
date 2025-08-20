interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header 
        className="relative overflow-hidden"
        style={{ background: 'var(--gradient-header)' }}
      >
        <div className="px-4 sm:px-6 pt-2 pb-0">
          <div className="flex items-start">
            <h1 className="text-2xl sm:text-4xl md:text-[55px] font-bold text-foreground ml-auto mr-auto">
              Welcome to
            </h1>
          </div>
        </div>
      </header>

      {/* Site Title */}
      <div 
        className="relative overflow-hidden pb-4"
        style={{ background: 'var(--gradient-header)' }}
      >
        <h1 className="text-4xl sm:text-6xl md:text-[96px] font-bold text-white text-center px-4">
          HluPoetry
        </h1>
      </div>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer 
        className="relative overflow-hidden"
        style={{ background: 'var(--gradient-header)' }}
      >
        <div className="py-8 sm:py-12 md:py-[74px] text-center px-4">
          <p className="text-2xl sm:text-4xl md:text-[64px] text-white" style={{ fontFamily: 'Island Moments, cursive' }}>
            HILINA YARED
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;