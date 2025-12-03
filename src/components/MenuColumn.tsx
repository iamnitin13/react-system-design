import type { IMenuItem } from "../model";
import "./MenuColumn.scss";

const MenuColumn = ({
  menu,
  level,
  selectedPath,
  handleSelect,
  setModal,
}: any) => {
  const selectedItemId = selectedPath[level];
  const selectedItem = menu.items?.find((i: any) => i.id === selectedItemId);

  const handleOpenModal = () => {
    setModal({ isOpen: true, menuId: menu.id });
  };

  const handleOpenNextPanel = (
    canExpandedNextMenu: boolean,
    item: IMenuItem
  ) => {
    if (!canExpandedNextMenu) return;
    handleSelect(level, item);
  };

  return (
    <>
      <div className="navbar-container">
        <div className="row">
          <h3>{menu.title}</h3>

          <button className="btn" onClick={handleOpenModal}>
            +
          </button>
        </div>
        <div className="list-item">
          {menu.items?.map((item: any) => (
            <div
              className={`item ${
                item.canExpandedNextMenu && selectedItem?.id === item.id
                  ? "selected"
                  : ""
              }`}
              key={item.id}
              onClick={() =>
                handleOpenNextPanel(menu.canExpandedNextMenu, item)
              }
            >
              {item.name}
            </div>
          ))}
        </div>
      </div>

      {selectedItem && selectedItem.canExpandedNextMenu && (
        <MenuColumn
          menu={selectedItem}
          level={level + 1}
          selectedPath={selectedPath}
          handleSelect={handleSelect}
          setModal={setModal}
        />
      )}
    </>
  );
};

export default MenuColumn;
