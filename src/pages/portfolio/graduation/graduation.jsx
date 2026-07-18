import PortfolioGallery from "../../../components/portoGallery/portoGallery";

const imHero =
  "https://images.unsplash.com/photo-1647596344186-4f1865b0ea07?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8d2lzdWRhfGVufDB8fDB8fHww";
  
function Graduation() {
  return (
    <PortfolioGallery
      title= "GRADUATION"
      description="Celebrating Achievements and New Beginnings"
      heroImage= {imHero}
    />
  );
}

export default Graduation;