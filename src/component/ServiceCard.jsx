const ServiceCard = ({title,description}) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        maxWidth: "300px",
        padding: "5px",
        borderRadius: "10px",
        boxShadow: "2px 2px 10px grey",
      }}
    >
      <h2>{title}</h2>
      <p style={{ margin: "2px auto", textAlign: "center" }}>
        {description}
      </p>
    </div>
  );
};

export default ServiceCard;
