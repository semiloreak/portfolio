import { Code2, Lightbulb, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Writing maintainable, scalable code that stands the test of time.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description:
      "Optimizing for speed and delivering lightning-fast user experiences.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working closely with teams to bring ideas to life.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Staying ahead with the latest technologies and best practices.",
  },
];

const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* left */}
          <div className="space-y-8 ">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>
            <h2 className="sm:text-4xl md:text font-bold leading-tight animate-fade-in animation-delay-300 text-secondary-foreground">
              Building the future
              <span className="font-serif italic font-normal text-white">
                {" "}
                one component at a time
              </span>
            </h2>
            <div className="space-y-4 text-muted-foreground animate-fade-in animation-fade-in">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Suspendisse sed ligula nisl. Nunc bibendum velit nibh, sed
                accumsan nulla iaculis sit amet. Praesent sem diam, fermentum
                vel tristique nec, mollis quis nunc. Mauris nec massa at erat
                consequat sollicitudin congue vitae lectus. Proin viverra
                pharetra arcu, 
                </p>
                <p>Donec tempus velit erat. Aenean viverra
                libero eget erat efficitur feugiat. Morbi finibus aliquet ex, eu
                dignissim est semper ac. Pellentesque vel dolor in libero
                suscipit laoreet nec ut libero. Orci varius natoque penatibus et
                magnis dis parturient montes, nascetur ridiculus mus. Fusce
                vitae velit 
                </p>
            </div>
            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg italics text-foreground">my mission is to create wondeful stuff blah t laoreet nec ut libero. Orci varius natoque penatibus et
                magnis dis parturient montes, nascetur ridiculus mus. Fusce
                vitae velit</p>
            </div>
          </div>
          {/* right */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item,idx) => (
              <div key={idx} className="glass p-6 rounded-2xl animate-fade-in" style={{animationDelay: `${(idx+1)*100 }ms`}}>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20"><item.icon className="w-6 h-6 text-primary"/></div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <h3 className="text-sm text-muted-foreground">{item.description}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About