import { createContext,useContext,useState } from "react";

const SearchContext = createContext();

export const SearchProvider=({children})=>{
    const [searchItem,setSearchItem]=useState("");
    return(
        <SearchContext.Provider value={{ searchItem, setSearchItem }}>
            {children}
        </SearchContext.Provider>
    )

}

export const useSearchContext=()=>{
    return useContext(SearchContext);
}