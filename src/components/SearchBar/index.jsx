import "./styles.css";



const SearchBar = (props) => {

  return (
    <form className="form-search" action={props.search}>
      <label className="search-bar">
        <input type="text" placeholder="Digite a cidade" name="city"/>
        <button type="submit">
          <img src="./search.svg" alt="ícone de busca" />
        </button>
      </label>
    </form>
  );
};

export default SearchBar;
