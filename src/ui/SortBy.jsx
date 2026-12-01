import { useSearchParams } from "react-router";
import Select from "./Select"

// ovde smo mogli i useURL hook da koristimo
// sada menjamo URL na odabir filtera(selektovanje filtera)
function SortBy({options}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const sortBy = searchParams.get("sortBy") || options.at(0).value; // Default first option if no sort is applied(sluzi nam da mozemo da posaljemo link nekome i da odmah sortira prema tom URL-u)
  function handleChange(e) { 
    searchParams.set("sortBy", e.target.value);
    setSearchParams(searchParams);
   }

  return <Select options={options} type="white" value={sortBy} onChange={handleChange}/>; 
}

export default SortBy