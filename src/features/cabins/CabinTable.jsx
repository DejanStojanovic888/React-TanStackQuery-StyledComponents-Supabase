import Spinner from "../../ui/Spinner";
import CabinRow from "./CabinRow";
import { useCabins } from "./useCabins";
import Table from "../../ui/Table";
import Menus from "../../ui/Menus";
import { useSearchParams } from "react-router";

function CabinTable() {
  const { cabins, isPending, error } = useCabins();
  const [searchParams] = useSearchParams();
  
  if (isPending) return <Spinner />;
  if (error) return <p>Greška pri učitavanju kabina: {error.message}</p>;
  if (!cabins) return null;
  const filterValue = searchParams.get("discount") || "all"; // Default to "all"
  const filteredCabins = cabins.filter((cabin) => {
    if (filterValue === "has-discount") {
      return cabin.discount > 0;
    } else if (filterValue === "no-discount") {
      return cabin.discount === 0;
    } else {
      return true; // Show all cabins if no filter is applied
    }
  });
  const sortBy = searchParams.get("sortBy") || "startDate-asc"; 
  const [field, direction] = sortBy.split("-");
  const modifier = direction === "asc" ? 1 : -1;
  // const sortedCabins = filteredCabins.sort((a, b) => (a[field] - b[field]) * modifier);
  // ovu liniju iznad sam zamenio sa ovom dole jer kada je u pianju name(string) sort ne radi kako treba, jer sort radi samo za brojeve, a za stringove moramo da koristimo localeCompare
  const sortedCabins = [...filteredCabins].sort((a, b) => {
    const valueA = a[field];
    const valueB = b[field];

    if (typeof valueA === "string" && typeof valueB === "string") {
      return valueA.localeCompare(valueB, "sr", {
        sensitivity: "base",
      }) * modifier;
    }

    return (valueA - valueB) * modifier;
  });



  

  return (
      <Menus>
        <Table columns="0.8fr 1.8fr 2.2fr 1fr 1fr 1fr">
          <Table.Header >
            <div> 
            </div>
            <div>Cabin</div>
            <div>Capacity</div>
            <div>Price</div>
            <div>Discount</div>
            <div></div>
          </Table.Header>

          <Table.Body 
            data={sortedCabins} 
            render={(cabin) => (
              <CabinRow cabin={cabin} key={cabin.id} /> 
            )}
            >
          </Table.Body>  
        </Table>
      </Menus>
  )
}

export default CabinTable
