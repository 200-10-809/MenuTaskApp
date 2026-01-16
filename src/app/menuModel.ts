export interface IMenu {
    id: number;
    refMenuId: number | null;
    name: string;
    menuPath: string;
    children?: IMenu[];
  }
  