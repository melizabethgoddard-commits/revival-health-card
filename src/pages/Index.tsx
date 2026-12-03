import { Instagram, Facebook, Mail, Phone, Globe, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";

const Index = () => {
  const profileImage = "https://vibe.filesafe.space/1784604539164870439/attachments/ee78a8d6-5201-4adc-b2be-d1689b1ed35b.png";

  const links = [
    {
      title: "Visit Our Website",
      icon: <Globe className="w-5 h-5" />,
      url: "https://revivalhealthco.com",
      variant: "default" as const,
    },
    {
      title: "Email Us",
      icon: <Mail className="w-5 h-5" />,
      url: "mailto:hello@revivalhealthco.com",
      variant: "default" as const,
    },
    {
      title: "Call Us",
      icon: <Phone className="w-5 h-5" />,
      url: "tel:737-370-9384",
      variant: "default" as const,
    },
    {
      title: "Follow on Instagram",
      icon: <Instagram className="w-5 h-5" />,
      url: "https://www.instagram.com/beth_g9/",
      variant: "default" as const,
    },
    {
      title: "Like on Facebook",
      icon: <Facebook className="w-5 h-5" />,
      url: "https://www.facebook.com/profile.php?id=61585533811305",
      variant: "default" as const,
    },
  ];

  return (
    <div className="min-h-screen bg-muted/30 flex items-center justify-center p-4 sm:p-8 font-sans">
      <div className="w-full max-w-md bg-background rounded-[2rem] shadow-2xl overflow-hidden relative border border-border/50">
        {/* Header Shape */}
        <div className="h-40 bg-primary/10 relative">
          <div className="absolute -bottom-10 left-0 right-0 h-20 bg-background rounded-t-[3rem]"></div>
          <div className="absolute top-2 left-0 right-0 flex justify-center items-center">
            <img 
              src="https://vibe.filesafe.space/1784604539164870439/attachments/944e9796-4a67-4ef1-b5b3-61e4b5bb9e0f.png" 
              alt="Revival Health Collective Logo" 
              className="h-28 object-contain mix-blend-multiply opacity-80" 
            />
          </div>
        </div>

        {/* Profile Section */}
        <div className="relative px-8 pb-10 flex flex-col items-center -mt-16">
          <div className="w-32 h-32 rounded-full border-4 border-background overflow-hidden shadow-lg mb-4 bg-secondary">
            <img 
              src={profileImage} 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
          </div>
          
          <h1 className="text-2xl font-bold text-foreground mb-1 text-center">Beth Goddard, FNP-C, FMCP-M</h1>
          <p className="text-primary font-medium text-center mb-6">Revival Health Collective</p>
          
          <p className="text-center text-muted-foreground mb-8 text-sm leading-relaxed px-4">
            Functional medicine coaching for discovering root causes and restoring health.
          </p>

          {/* Links */}
          <div className="w-full flex flex-col gap-3">
            {links.map((link, index) => (
              <Button 
                key={index}
                variant={link.variant}
                className={`w-full rounded-2xl h-14 flex items-center justify-between px-6 transition-all duration-300 hover:scale-[1.02] ${
                  link.variant === 'default' 
                    ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
                    : link.variant === 'secondary'
                    ? 'bg-secondary/50 text-foreground hover:bg-secondary'
                    : 'border-2 border-primary/20 text-foreground hover:border-primary/50 hover:bg-transparent'
                }`}
                asChild
              >
                <a href={link.url} target="_blank" rel="noopener noreferrer">
                  <span className="flex items-center gap-3 font-medium">
                    {link.icon}
                    {link.title}
                  </span>
                </a>
              </Button>
            ))}
            <Button 
              className="w-full rounded-2xl h-14 flex items-center justify-between px-6 bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 hover:scale-[1.02] font-medium"
              asChild
            >
              <a href="https://cgzlovkydpjhknmnbaw7.app.clientclub.net/courses/offers/20738e41-d3ba-40b9-b0f3-8effcf1cb195" target="_blank" rel="noopener noreferrer">
                <span className="flex items-center gap-3 font-medium">
                  <Leaf className="w-5 h-5" />
                  Free Course — The Functional Athlete
                </span>
              </a>
            </Button>
          </div>

          <div className="mt-8 flex justify-center">
             <div className="w-12 h-1 bg-accent/30 rounded-full"></div>
          </div>
         </div>
       </div>
    </div>
  );
};

export default Index;
