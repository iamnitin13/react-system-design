export interface IMenuItem {
  id: string;
  title: string;
  name?: string;
  canExpandedNextMenu: boolean;
  level: number;
  items?: IMenuItem[];
}
