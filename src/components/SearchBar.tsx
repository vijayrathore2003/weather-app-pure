

interface IProps{
    setCity: React.Dispatch<React.SetStateAction<string>>
    handleSearch: ()=> void
    searchBox: React.RefObject<HTMLInputElement | null>
}

function SearchBar({ handleSearch, searchBox }: IProps) {
    return (
        <div className="w-[50%] flex gap-2">
            <input type="text" className="border-2 bg-white p-2 rounded-lg w-full " placeholder="Enter City" ref={searchBox} />
            <button className="bg-blue-500 text-white px-2 py-2 rounded-2xl hover:cursor-pointer" onClick={handleSearch}>Search</button>
        </div>
    )
}

export default SearchBar