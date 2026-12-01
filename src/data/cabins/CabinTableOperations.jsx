import Filter from "../../ui/Filter"
import SortBy from "../../ui/SortBy"
import TableOperations from "../../ui/TableOperations"

function CabinTableOperations() {
    return (
            <TableOperations>
                <Filter
                    filterField='discount'
                    options={[
                        { value: "all", label: "All" },
                        { value: "no-discount", label: "No discount" },
                        { value: "has-discount", label: "Has discount" }
                    ]}
            />
            <SortBy
                options={[
                    { value: "name-asc", label: "Sort by name (A to Z)" },
                    { value: "name-desc", label: "Sort by name (Z to A)" },
                    { value: "regularPrice-asc", label: "Sort by price (Low to High)" },
                    { value: "regularPrice-desc", label: "Sort by price (High to Low)" },
                    { value: "maxCapacity-asc", label: "Sort by capacity (Low to High)" },
                    { value: "maxCapacity-desc", label: "Sort by capacity (High to Low)" }
                ]}
            />
            </TableOperations>
    )
}

export default CabinTableOperations