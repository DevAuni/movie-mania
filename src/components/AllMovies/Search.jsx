import React from 'react'
import searchIcon from '/search.svg'
import { useSearchContext } from '../../context/SearchContext';

const Search = () => {
    const { searchItem, setSearchItem } = useSearchContext();
    return (
        <div className='search'>
            <div>
                <img src={searchIcon} alt="Search Icon" />
                <input
                    type="text"
                    placeholder='Search through thousands of movies'
                    value={searchItem}
                    onChange={(e) => setSearchItem(e.target.value)} />
            </div>
        </div>
    )
}

export default Search