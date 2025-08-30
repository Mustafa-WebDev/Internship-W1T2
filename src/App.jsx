import ServiceCard from "./component/ServiceCard";
import "./App.css"
const App = () => {
  const services = [
    {
      title: "Web Design",
      description:
        "We craft sleek, modern, and user-friendly designs that engage your audience.",
    },
    {
      title: "Web Development",
      description:
        "We build fast, scalable, and responsive websites with clean code practices.",
    },
    {
      title: "Mobile App Development",
      description:
        "Cross-platform mobile apps that deliver smooth performance and stunning UI.",
    },
    {
      title: "E-Commerce Solutions",
      description:
        "From product listings to payment gateways, we create complete online stores.",
    },
    {
      title: "SEO Optimization",
      description:
        "Boost your visibility and rankings with our SEO and content strategies.",
    },
    {
      title: "UI/UX Strategy",
      description:
        "Designing intuitive user journeys that turn visitors into loyal customers.",
    },
  ];

  return (
    <>
    <div><h1 style={{textAlign:"center"}}>Services</h1></div>
      <div style={{display:"flex", flexWrap:"wrap", gap:"20px", justifyContent:"center", padding:"10px"}}>
        {services.map((ser, indx) => {
          return (
            <ServiceCard
              key={indx}
              title={ser.title}
              description={ser.description}
            />
          );
        })}
      </div>
    </>
  );
};

export default App;
