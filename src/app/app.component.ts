import { Component, OnInit } from '@angular/core';
import { IMenu } from './menuModel';
import { MenuService } from './Services/menu.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {

  rootMenus: IMenu[] = []; // To store root menus 
  childrenMenu: IMenu[] = []; // To store child menus
  isShowPopup: boolean = false; // flag to show hide popup

  constructor(private menuService: MenuService) { }

  ngOnInit(): void {
    this.menuService.getMenusList().subscribe((data: any) => {
      this.rootMenus = this.buildMenuTree(data.data);
    })
  }


  /**
   * Method  to build the tree structure 
   * @param menus flat menu list
   * @returns 
   */
  public buildMenuTree(menus: IMenu[]): IMenu[] {
    const map = new Map<number, IMenu>();
    const roots: IMenu[] = [];

    menus.forEach(menu => {
      menu.children = [];
      map.set(menu.id, menu);
    });

    menus.forEach(menu => {
      if (menu.refMenuId) {
        map.get(menu.refMenuId)?.children?.push(menu);
      } else {
        roots.push(menu);
      }
    });

    return roots;
  }


  /**
   * On click open the popup
   * @param menu 
   */
  public onClickOpenPopup(menu: IMenu) {
    this.childrenMenu = menu.children || [];
    this.isShowPopup = true;
  }

  /**
   * On click close the popup 
   */
  public onCliclClosePopup() {
    this.isShowPopup = false;
  }

}
