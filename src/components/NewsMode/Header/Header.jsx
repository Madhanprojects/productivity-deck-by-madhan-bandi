import { MenuHorizontal, Filter, Search } from "neetoicons";
import { Button, Input, Typography } from "neetoui";

const NewsHeader = ({ onFilterClick }) => (
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-2">
      <Typography className="text-2xl font-bold" style="h1">
        News mode
      </Typography>
      <Button icon={MenuHorizontal} size="small" style="text" />
      <Button icon={Filter} size="small" style="text" onClick={onFilterClick} />
    </div>
    <div className="w-72">
      <Input placeholder="Search for articles" suffix={<Search size={16} />} />
    </div>
  </div>
);

export default NewsHeader;
