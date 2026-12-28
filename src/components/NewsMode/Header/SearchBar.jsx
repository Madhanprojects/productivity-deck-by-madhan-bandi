import { useEffect, useRef, useState } from "react";

import { Search } from "neetoicons";
import { Input } from "neetoui";
import { useTranslation } from "react-i18next";

import useDebounce from "../../../hooks/useDebounce";

const SearchBar = ({ keyword = "", onSearch }) => {
  const { t } = useTranslation();

  const [searchValue, setSearchValue] = useState(keyword);
  const isTyping = useRef(false);

  const debouncedSearch = useDebounce(searchValue, 500);

  useEffect(() => {
    setSearchValue(keyword);
  }, [keyword]);

  useEffect(() => {
    if (isTyping.current) {
      isTyping.current = false;
      onSearch?.(debouncedSearch);
    }
  }, [debouncedSearch, onSearch]);

  return (
    <div className="w-full max-w-sm">
      <Input
        placeholder={t("news.searchPlaceholder")}
        suffix={<Search size={16} />}
        value={searchValue}
        onChange={event => {
          isTyping.current = true;
          setSearchValue(event.target.value);
        }}
      />
    </div>
  );
};

export default SearchBar;
