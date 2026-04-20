interface Props {
    filterDone: boolean;
    setFilterDone: (b: boolean) => void;
}

function FilterBtn({filterDone, setFilterDone}: Props) {
    return (
        <div className='filter'>
        <button
        className={filterDone ? 'filter-on' : 'filter-off'} 
        onClick={() => setFilterDone(!filterDone)}>
          <div className='filter-text'>
            filter done
          </div>
        </button>
      </div>
    )
}

export default FilterBtn