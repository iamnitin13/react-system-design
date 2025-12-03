import { useEffect, useMemo, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import type { IMenuItem } from "../model";

const initialMenu: IMenuItem = {
  id: uuidv4(),
  title: "Menu Sections",
  canExpandedNextMenu: true,
  level: 0,
  items: [
    {
      id: uuidv4(),
      title: "Section Items",
      name: "Lunch Specials",
      canExpandedNextMenu: true,
      level: 1,
      items: [
        {
          id: uuidv4(),
          title: "Item Option",
          name: "Chicken Over Rice",
          canExpandedNextMenu: true,
          level: 2,
          items: [
            {
              id: uuidv4(),
              title: "Option Choice",
              name: "Add Rice",

              canExpandedNextMenu: true,
              level: 3,
              items: [
                {
                  id: uuidv4(),
                  title: "Item",
                  name: "Coke",
                  canExpandedNextMenu: false,
                  level: 4,
                },
                {
                  id: uuidv4(),
                  title: "Item",
                  name: "Orange",
                  canExpandedNextMenu: false,
                  level: 4,
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};

export const useMenu = () => {
  const [modal, setModal] = useState({ isOpen: false, menuId: "" });
  const [menu, setMenu] = useState(initialMenu);
  const [selectedPath, setSelectedPath] = useState<string[]>([]);

  const handleSelect = (level: number, item: IMenuItem) => {
    const newPath = [...selectedPath];
    newPath[level] = item.id;
    newPath.length = level + 1;
    setSelectedPath(newPath);
  };

  const addItemToMenu = (
    menuData: IMenuItem,
    targetId: string,
    newItem: IMenuItem
  ): IMenuItem => {
    if (menuData.id === targetId) {
      return {
        ...menuData,
        items: [...(menuData.items ?? []), newItem],
      };
    }
    return {
      ...menuData,
      items: menuData.items?.map((item) =>
        addItemToMenu(item, targetId, newItem)
      ),
    };
  };

  const getNextTitle = (currentTitle: string): string => {
    switch (currentTitle) {
      case "Menu Sections":
        return "Section Items";
      case "Section Items":
        return "Item Option";
      case "Item Option":
        return "Option Choice";
      default:
        return "Item";
    }
  };

  const handleModalSubmit = (menuName: string) => {
    const parentMenu = findMenuItemById(menu, modal.menuId);
    if (!parentMenu) return;

    const nextTitle = getNextTitle(parentMenu.title);

    const newItem: IMenuItem = {
      id: uuidv4(),
      title: nextTitle,
      name: menuName,
      level: parentMenu.level + 1,
      canExpandedNextMenu: parentMenu.title !== "Option Choice",
      items: [],
    };

    setMenu((prevMenu) => addItemToMenu(prevMenu, modal.menuId, newItem));

    setSelectedPath((prevIds) => {
      const parentLevel = prevIds.indexOf(parentMenu.id);
      return prevIds.slice(0, parentLevel + 1);
    });

    setModal({ isOpen: false, menuId: "" });
  };

  const findMenuItemById = (
    menuData: IMenuItem,
    id: string
  ): IMenuItem | null => {
    if (menuData.id === id) return menuData;
    if (!menuData.items) return null;

    for (const item of menuData.items) {
      const found = findMenuItemById(item, id);
      if (found) return found;
    }
    return null;
  };

  const memorisedValues = useMemo(
    () => ({
      menu,
      modal,
      setModal,
      handleModalSubmit,
      selectedPath,
      handleSelect,
    }),
    [modal, menu, selectedPath]
  );

  return memorisedValues;
};
