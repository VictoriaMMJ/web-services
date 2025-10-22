import { useLocation } from "react-router";

export default function NotFound() {
  const {path} = useLocation();
  return (
    <div>
      <h1 className="">Pagina niet gevonden</h1>
      <p>Er is geen pagina met url {path}, hoe ben je hier geraakt?</p>
    </div>
  );
};

