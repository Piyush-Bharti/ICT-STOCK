import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-image.jpg";

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Watermark */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[8rem] font-black tracking-[20px] whitespace-nowrap select-none pointer-events-none z-0 opacity-[0.03] blur-[3px] text-primary">
        ICT STOCK SYSTEM
      </div>

      {/* Navbar */}
      <nav className="relative z-50 py-6 bg-background/50 backdrop-blur-lg border-b border-primary/10">
        <div className="max-w-[1400px] mx-auto px-12 flex justify-between items-center">
          <div className="text-2xl font-semibold tracking-widest text-primary">ICT STOCK</div>
          <ul className="flex gap-10 list-none">
            <li><Link to="/" className="text-foreground text-sm font-light tracking-wider hover:text-primary transition-colors">Home</Link></li>
            <li><a href="#about" className="text-foreground text-sm font-light tracking-wider hover:text-primary transition-colors">About Us</a></li>
            <li><a href="#products" className="text-foreground text-sm font-light tracking-wider hover:text-primary transition-colors">Products</a></li>
            <li><Link to="/register" className="text-foreground text-sm font-light tracking-wider hover:text-primary transition-colors">Register</Link></li>
            <li><Link to="/login" className="text-foreground text-sm font-light tracking-wider hover:text-primary transition-colors">Login</Link></li>
          </ul>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 px-12 min-h-[calc(100vh-100px)] flex items-center">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center animate-fade-in">
          {/* Left - Image */}
          <div className="relative flex items-center justify-center animate-slide-left">
            <div className="absolute -left-8 top-[30%] w-4 h-4 rounded-full bg-primary shadow-[0_0_20px_hsl(48_100%_50%/0.5)] hover:scale-130 transition-transform" />
            <div className="absolute -left-8 bottom-[30%] w-4 h-4 rounded-full bg-primary shadow-[0_0_20px_hsl(48_100%_50%/0.5)] hover:scale-130 transition-transform" />
            <div className="rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(255,215,0,0.2)] max-w-[500px] w-full group">
              <img src={heroImage} alt="ICT Equipment" className="w-full h-auto block transition-transform duration-500 group-hover:scale-105" />
            </div>
          </div>

          {/* Right - Content */}
          <div className="animate-slide-right">
            <h1 className="font-display text-5xl lg:text-6xl font-bold text-primary mb-8 leading-tight tracking-wide">
              ICT STOCK MANAGEMENT SYSTEM
            </h1>
            <p className="text-lg text-secondary-foreground leading-relaxed mb-12 font-light">
              Experience seamless inventory management with our cutting-edge ICT Stock Management System.
              Efficiently track, manage, and optimize your technology assets with precision and ease.
              Our comprehensive solution ensures real-time visibility, automated workflows, and
              intelligent reporting for your organization's success.
            </p>
            <Link to="/login" className="btn-outline-gold inline-block no-underline">
              View Details
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
