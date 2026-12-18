import { useNavigate } from "react-router-dom";
import { PortfolioPage as GeneratedPortfolioPage } from "../features/portfolio";

export const PortfolioPage = () => {
  const navigate = useNavigate();

  return (
    <GeneratedPortfolioPage
      stickyOffset={64}
      contactHref="/contact"
      onContactClick={({ subject }) => {
        const query = subject ? `?subject=${encodeURIComponent(subject)}` : "";
        navigate(`/contact${query}`);
      }}
    />
  );
};
