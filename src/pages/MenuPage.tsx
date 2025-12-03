import MenuColumn from "../components/MenuColumn";
import "./MenuPage.scss";
import Modal from "../components/Modal";
import { useMenu } from "../hooks/useMenu";

const MenuPage = () => {
  const {
    menu,
    modal,
    selectedPath,
    setModal,
    handleModalSubmit,
    handleSelect,
  } = useMenu();

  return (
    <div className="header-container">
      <MenuColumn
        level={menu.level}
        menu={menu}
        selectedPath={selectedPath}
        handleSelect={handleSelect}
        setModal={setModal}
      />

      {modal.isOpen && (
        <Modal setModal={setModal} handleModalSubmit={handleModalSubmit} />
      )}
    </div>
  );
};

export default MenuPage;
